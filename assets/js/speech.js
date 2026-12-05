/* speech.js — تشغيل الصوت (ملفات mp3 جاهزة) + التعرف على الكلام + التسجيل */
(function (global) {
  'use strict';

  var current = null;          // عنصر الصوت الحالي
  var currentEl = null;        // زر التشغيل لعرض الأنيميشن
  var AUDIO = global.AUDIO || {};
  var synthVoice = null;

  function normKey(t) {
    return String(t || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function hasFile(text) {
    return !!AUDIO[normKey(text)];
  }

  function fileFor(text) {
    return AUDIO[normKey(text)] || null;
  }

  function secure() {
    return global.location.protocol === 'https:' || global.location.hostname === 'localhost' ||
      global.location.hostname === '127.0.0.1' || global.location.protocol === 'file:';
  }

  function micPossible() {
    return !!(global.navigator && global.navigator.mediaDevices && global.navigator.mediaDevices.getUserMedia);
  }

  function hasRecognition() {
    return !!(global.SpeechRecognition || global.webkitSpeechRecognition);
  }

  function pickVoice() {
    if (!global.speechSynthesis) return null;
    var vs = global.speechSynthesis.getVoices() || [];
    var en = vs.filter(function (v) { return /^en(-|_)?/i.test(v.lang); });
    if (!en.length) return null;
    var pref = (global.Store && global.Store.state.settings.voice) === 'male'
      ? /(guy|david|mark|daniel|male|george)/i : /(aria|jenny|zira|samantha|female|hazel|susan)/i;
    return en.find(function (v) { return pref.test(v.name); }) || en[0];
  }

  if (global.speechSynthesis) {
    pickVoice();
    global.speechSynthesis.onvoiceschanged = function () { synthVoice = pickVoice(); };
  }

  function stop() {
    if (current) {
      try { current.pause(); current.currentTime = 0; } catch (e) {}
      current = null;
    }
    if (currentEl) { currentEl.classList.remove('playing'); currentEl = null; }
    if (global.speechSynthesis) { try { global.speechSynthesis.cancel(); } catch (e) {} }
  }

  function markPlaying(el) {
    if (currentEl && currentEl !== el) currentEl.classList.remove('playing');
    currentEl = el || null;
    if (el) el.classList.add('playing');
  }

  /* تشغيل جملة. opts: {slow, el, rate} */
  function speak(text, opts) {
    opts = opts || {};
    stop();
    var el = opts.el || null;
    var rate = opts.rate || (opts.slow ? 0.62 : (global.Store ? global.Store.state.settings.rate || 1 : 1));
    var src = fileFor(text);
    markPlaying(el);

    return new Promise(function (resolve, reject) {
      if (src) {
        var a = new Audio(src);
        current = a;
        a.playbackRate = Math.max(0.5, Math.min(1.5, rate));
        a.preservesPitch = true;
        a.onended = function () { markPlaying(null); resolve({ via: 'file' }); };
        a.onerror = function () { markPlaying(null); synthFallback(text, rate, el).then(resolve).catch(reject); };
        var p = a.play();
        if (p && p.catch) p.catch(function () { markPlaying(null); synthFallback(text, rate, el).then(resolve).catch(reject); });
        return;
      }
      synthFallback(text, rate, el).then(resolve).catch(reject);
    });
  }

  function synthFallback(text, rate, el) {
    return new Promise(function (resolve, reject) {
      if (!global.speechSynthesis) { reject({ code: 'no-tts' }); return; }
      if (!synthVoice) synthVoice = pickVoice();
      if (!synthVoice) { reject({ code: 'no-voices' }); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.voice = synthVoice;
      u.lang = synthVoice.lang || 'en-US';
      u.rate = Math.max(0.5, Math.min(1.4, rate));
      u.onend = function () { markPlaying(null); resolve({ via: 'synth' }); };
      u.onerror = function (e) { markPlaying(null); reject({ code: 'synth-error', detail: e && e.error }); };
      try { global.speechSynthesis.speak(u); } catch (e) { reject({ code: 'synth-error' }); }
    });
  }

  /* ---------- التعرف على الكلام ---------- */
  var recognition = null;

  function listen(handlers) {
    handlers = handlers || {};
    var Rec = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!Rec) { handlers.onUnsupported && handlers.onUnsupported(); return null; }
    try {
      recognition = new Rec();
      recognition.lang = 'en-US';
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 3;
      var finalText = '';
      recognition.onresult = function (ev) {
        var interim = '';
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          var r = ev.results[i];
          if (r.isFinal) finalText += r[0].transcript + ' ';
          else interim += r[0].transcript + ' ';
        }
        handlers.onPartial && handlers.onPartial((finalText + ' ' + interim).trim(), !!(finalText && !interim));
      };
      recognition.onerror = function (e) {
        handlers.onError && handlers.onError(e && e.error || 'unknown');
      };
      recognition.onend = function () {
        handlers.onEnd && handlers.onEnd(finalText.trim());
      };
      recognition.start();
      return {
        stop: function () { try { recognition.stop(); } catch (e) {} },
        abort: function () { try { recognition.abort(); } catch (e) {} }
      };
    } catch (e) {
      handlers.onError && handlers.onError('start-failed');
      return null;
    }
  }

  /* تسجيل صوتي للمقارنة بالسمع (بديل لما التعرف مش متاح) */
  function record(handlers) {
    handlers = handlers || {};
    if (!micPossible()) { handlers.onError && handlers.onError('no-mic'); return null; }
    var media = null, chunks = [], rec = null;
    global.navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      media = stream;
      rec = new MediaRecorder(stream);
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        var blob = new Blob(chunks, { type: 'audio/webm' });
        media.getTracks().forEach(function (t) { t.stop(); });
        handlers.onStop && handlers.onStop(URL.createObjectURL(blob));
      };
      rec.start();
      handlers.onStart && handlers.onStart();
    }).catch(function (err) {
      handlers.onError && handlers.onError(err && err.name === 'NotAllowedError' ? 'denied' : 'mic-failed');
    });
    return {
      stop: function () { if (rec && rec.state === 'recording') rec.stop(); },
      abort: function () {
        if (rec && rec.state === 'recording') { try { rec.stop(); } catch (e) {} }
        if (media) media.getTracks().forEach(function (t) { t.stop(); });
      }
    };
  }

  function support() {
    return {
      files: Object.keys(AUDIO).length,
      synth: !!(global.speechSynthesis && (synthVoice || pickVoice())),
      recognition: hasRecognition(),
      mic: micPossible(),
      secure: secure(),
      voices: global.speechSynthesis ? (global.speechSynthesis.getVoices() || []).length : 0
    };
  }

  global.Speech = {
    speak: speak, stop: stop, listen: listen, record: record, support: support,
    hasFile: hasFile, normKey: normKey, hasRecognition: hasRecognition, micPossible: micPossible
  };
})(window);

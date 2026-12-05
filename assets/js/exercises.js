/* exercises.js — محرك التمارين: بناء خطوات الدرس وتشغيلها */
(function (global) {
  'use strict';

  var T = global.Txt;
  var Store = global.Store;
  var Speech = global.Speech;

  function esc(s) { return T.esc(s); }
  var SVG_SPK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-inline-end:5px"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
  var SVG_MIC = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-inline-end:6px"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3"/></svg>';
  function q(sel, root) { return (root || document).querySelector(sel); }
  function qa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function audioBtns(text, opts) {
    opts = opts || {};
    var label = opts.label || 'اسمع';
    var html = '<button class="play" type="button" data-say="' + esc(text) + '">' + SVG_SPK + label + '</button>';
    html += '<button class="play slow" type="button" data-say="' + esc(text) + '" data-slow="1">بطيء</button>';
    return '<div class="audio-row">' + html + '</div>';
  }

  /* ---------- بناء خطوات الدرس ---------- */
  function hasVideo(lesson) {
    // فيديوهات الدروس متاحة لكل الدروس الـ 66: a1-01 لحد c1-66 (ملفات video/<id>.mp4)
    return /^(a1|a2|b1|b2|c1)-\d+$/.test(lesson.id);
  }

  function buildSteps(lesson) {
    var steps = [];
    steps.push({ type: 'intro', key: 'intro', data: lesson });
    if (hasVideo(lesson)) steps.push({ type: 'watch', key: 'watch', data: lesson });
    steps.push({ type: 'vocab', key: 'vocab', data: lesson });
    (lesson.listen || []).forEach(function (it, i) {
      steps.push({ type: 'listen', key: 'listen' + i, data: it, i: i, total: lesson.listen.length });
    });
    steps.push({ type: 'read', key: 'read', data: lesson.read });
    (lesson.speak || []).forEach(function (s, i) {
      steps.push({ type: 'speak', key: 'speak' + i, data: s, i: i, total: lesson.speak.length });
    });
    (lesson.write || []).forEach(function (w, i) {
      steps.push({ type: 'write', key: 'write' + i, data: w, i: i, total: lesson.write.length });
    });
    (lesson.dictate || []).forEach(function (s, i) {
      steps.push({ type: 'dictate', key: 'dictate' + i, data: s, i: i, total: lesson.dictate.length });
    });
    (lesson.recall || []).forEach(function (r, i) {
      steps.push({ type: 'recall', key: 'recall' + i, data: r, i: i, total: lesson.recall.length });
    });
    steps.push({ type: 'summary', key: 'summary', data: lesson });
    return steps;
  }

  var KIND_LABEL = {
    intro: 'المقدمة', watch: 'فيديو', vocab: 'المفردات', listen: 'استماع', read: 'قراءة',
    speak: 'نطق', write: 'كتابة', dictate: 'إملاء', recall: 'تسميع', summary: 'الخلاصة'
  };

  /* ---------- مساعدات واجهة ---------- */
  function head(kind, extra) {
    return '<div class="step-kicker">' + (KIND_LABEL[kind] || kind) + (extra ? ' · ' + extra : '') + '</div>';
  }

  function fbNode(html, tone) {
    var d = document.createElement('div');
    d.className = 'fb ' + (tone || 'ok');
    d.innerHTML = html;
    return d;
  }

  function optButtons(opts, onPick) {
    var wrap = document.createElement('div');
    opts.forEach(function (o, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      b.setAttribute('data-i', i);
      b.innerHTML = '<span class="k">' + String.fromCharCode(65 + i) + '</span><span class="t">' + esc(o) + '</span>';
      b.addEventListener('click', function () { onPick(i, b, wrap); });
      wrap.appendChild(b);
    });
    return wrap;
  }

  /* ---------- الخطوات ---------- */
  var R = {};

  R.intro = function (step, api) {
    var l = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    var html = head('intro', 'الهدف') +
      '<h1>' + esc(l.title) + '</h1>' +
      '<div class="muted en" style="margin-bottom:10px">' + esc(l.titleAr) + '</div>' +
      '<div class="grammar"><b>الهدف:</b> ' + T.isolate(esc(l.goalAr)) + '</div>' +
      '<div class="explain">' + l.explain.map(function (p) { return '<p>' + T.isolate(p) + '</p>'; }).join('') + '</div>';
    if (l.grammar) {
      html += '<div class="grammar">' + l.grammar.map(function (g) {
        return '<div><b>' + T.isolate(esc(g.p)) + '</b><div class="f">' + esc(g.f) + '</div><ul>' +
          (g.ex || []).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul></div>';
      }).join('<hr style="border:none;border-top:1px solid var(--line);margin:10px 0">') + '</div>';
    }
    html += '<div class="row" style="margin-top:16px"><button class="btn primary" type="button" id="go">يلا نبدأ</button>' +
      '<span class="muted small">' + (step.data.min || '') + '</span></div>';
    node.innerHTML = html;
    q('#go', node).addEventListener('click', function () { api.next(1, true); });
    return node;
  };

  R.watch = function (step, api) {
    var l = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    var html = head('watch', 'فيديو الدرس') +
      '<h2>اتفرج على فيديو الدرس الأول</h2>' +
      '<p class="muted">الفيديو بيشرح محتوى الدرس بالصوت والصورة. اتفرج عليه كله بالراحة، وبعدها هنطبق على نفس المحتوى بالتمارين.</p>' +
      '<div class="watch"><video controls playsinline preload="metadata" dir="ltr" src="video/' + esc(l.id) + '.mp4"></video></div>' +
      '<div class="row" style="margin-top:16px"><button class="btn primary" type="button" id="go">خلصت الفيديو، كمل للتمارين</button>' +
      '<span class="muted small" id="wstat"></span></div>';
    node.innerHTML = html;
    var v = node.querySelector('video');
    var stat = q('#wstat', node);
    v.addEventListener('ended', function () {
      stat.textContent = 'شوفت الفيديو كله ✓';
      api.record('watch', true, {});
    });
    v.addEventListener('error', function () {
      // الفيديو مش موجود في النسخة دي — عدّي الخطوة من غير ما المستخدم يحس
      // (بس لو لسه واقفين على الخطوة دي فعلاً)
      if (node.isConnected) api.next(1, true, true);
    });
    q('#go', node).addEventListener('click', function () { api.next(1, true); });
    return node;
  };

  R.vocab = function (step, api) {
    var l = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    var html = head('vocab', 'كلمات الدرس') +
      '<h2>كلمات هتحتاجها في الدرس</h2>' +
      '<p class="muted">اسمع كل كلمة، وبص على المثال. الكلمات دي هتدخل المراجعة عشان تتثبت.</p>' +
      '<div class="vocab-grid">' + l.vocab.map(function (v) {
        return '<div class="voc">' +
          '<div class="w">' + esc(v.w) + '</div>' +
          '<div class="pos">' + esc(v.pos || '') + '</div>' +
          '<div class="ar">' + esc(v.ar) + '</div>' +
          (v.ex ? '<div class="ex">' + esc(v.ex) + '</div>' : '') +
          '<div class="vfoot"><button class="play sm" type="button" data-say="' + esc(v.w) + '">' + SVG_SPK + 'الكلمة</button>' +
          (v.ex ? '<button class="play sm slow" type="button" data-say="' + esc(v.ex) + '">المثال</button>' : '') +
          '</div></div>';
      }).join('') + '</div>' +
      '<div class="row" style="margin-top:16px"><button class="btn primary" type="button" id="go">حفظت الكلمات، كمل</button></div>';
    node.innerHTML = html;
    q('#go', node).addEventListener('click', function () {
      l.vocab.forEach(function (v, i) {
        Store.addCard({
          key: Store.cardKey('v', l.id, v.w), type: 'v', lesson: l.id,
          front: v.w, back: v.ar, extra: v.ex || ''
        });
      });
      api.next(1, true);
    });
    return node;
  };

  R.listen = function (step, api) {
    var it = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    node.innerHTML = head('listen', (step.i + 1) + ' من ' + step.total) +
      '<h2>اسمع واختار الإجابة الصح</h2>' +
      audioBtns(it.t) +
      '<div class="hintline">ممكن تسمع أكتر من مرة، وبطيء لو محتاج.</div>' +
      '<p class="prompt-en" style="font-size:1.05rem">' + esc(it.q || '') + '</p>';
    var answered = false;
    var opts = optButtons(it.o, function (i, btn, wrap) {
      if (answered) return;
      answered = true;
      var ok = i === it.a;
      qa('.opt', wrap).forEach(function (b, bi) {
        b.disabled = true;
        if (bi === it.a) b.classList.add('ok');
        else if (bi === i) b.classList.add('bad');
      });
      var fb = fbNode((ok ? '✓ صح. ' : '✗ الصح: <b>' + esc(it.o[it.a]) + '</b>. ') +
        '<div class="muted small" style="margin-top:4px">الجملة: <span class="en">' + esc(it.t) + '</span></div>', ok ? 'ok' : 'bad');
      node.appendChild(fb);
      if (!ok) {
        Store.addCard({
          key: Store.cardKey('i', api.lesson.id, step.key), type: 'i', lesson: api.lesson.id,
          front: it.q || it.t, back: it.o[it.a], extra: it.t
        });
      }
      api.record(step.key, ok, { score: ok ? 1 : 0 });
      node.appendChild(nextBtn(function () { api.next(ok ? 1 : 0, ok); }));
    });
    node.appendChild(opts);
    return node;
  };

  R.read = function (step, api) {
    var r = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    var html = head('read', 'قراءة') + '<h2>' + esc(r.title) + '</h2>' +
      audioBtns(r.text, { label: 'اسمع النص' }) +
      '<div class="passage" lang="en">' + esc(r.text) + '</div>' +
      '<h3>أسئلة الفهم</h3><div id="qs"></div>';
    node.innerHTML = html;
    var qsWrap = q('#qs', node);
    var results = [];
    r.qs.forEach(function (qq, qi) {
      var box = document.createElement('div');
      box.style.marginBottom = '14px';
      box.innerHTML = '<div class="muted small">سؤال ' + (qi + 1) + '</div><p style="margin:2px 0 8px"><b>' + esc(qq.q) + '</b></p>';
      var answered = false;
      box.appendChild(optButtons(qq.o, function (i, btn, wrap) {
        if (answered) return;
        answered = true;
        var ok = i === qq.a;
        qa('.opt', wrap).forEach(function (b, bi) {
          b.disabled = true;
          if (bi === qq.a) b.classList.add('ok');
          else if (bi === i) b.classList.add('bad');
        });
        box.appendChild(fbNode((ok ? '✓ صح. ' : '✗ الصح: <b>' + esc(qq.o[qq.a]) + '</b>. ') +
          (qq.why ? '<div class="muted small">' + esc(qq.why) + '</div>' : ''), ok ? 'ok' : 'bad'));
        results.push(ok ? 1 : 0);
        api.record('read' + qi, ok, { score: ok ? 1 : 0 });
        if (!ok) {
          Store.addCard({
            key: Store.cardKey('i', api.lesson.id, 'read' + qi), type: 'i', lesson: api.lesson.id,
            front: qq.q, back: qq.o[qq.a], extra: qq.why || ''
          });
        }
        if (results.length === r.qs.length) {
          var score = results.reduce(function (a, b) { return a + b; }, 0) / r.qs.length;
          node.appendChild(nextBtn(function () { api.next(score, score >= 0.5); }));
        }
      }));
      qsWrap.appendChild(box);
    });
    return node;
  };

  R.speak = function (step, api) {
    var target = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    var sup = Speech.support();
    var html = head('speak', (step.i + 1) + ' من ' + step.total) +
      '<h2>اسمع الجملة وقولها</h2>' +
      audioBtns(target, { label: 'اسمع الموديل' }) +
      '<p class="prompt-en">' + esc(target) + '</p>' +
      '<div class="row"><button class="mic" type="button" id="mic">' + SVG_MIC + 'اضغط واتكلم</button>' +
      '<button class="btn sm ghost" type="button" id="skipSpk">تخطّي التمرين</button>' +
      '<span class="muted small" id="hint"></span></div>' +
      '<div class="heard" id="heard">هنا هيظهر اللي اتسمع منك…</div>' +
      '<div id="res"></div>';
    if (!sup.recognition) {
      html += '<div class="fb warn" style="margin-top:12px">المتصفح ده مش بيدعم التعرف على الكلام (Speech Recognition). ' +
        'التعرف بيشتغل في Chrome أو Edge. تقدر تسجل صوتك وتقارن بأذنك:</div>' +
        '<div class="row" style="margin-top:8px"><button class="btn sm" type="button" id="rec">● سجّل وقارن</button>' +
        '<audio id="playback" controls style="display:none;max-width:100%"></audio></div>' +
        '<div class="row" id="self" style="margin-top:10px;display:none">' +
        '<button class="btn sm" type="button" data-self="1">طلعت قريبة</button>' +
        '<button class="btn sm" type="button" data-self="0">محتاج أعيدها</button></div>';
    }
    node.innerHTML = html;

    var heard = q('#heard', node), res = q('#res', node), hint = q('#hint', node);
    q('#skipSpk', node).addEventListener('click', function () { api.next(0, false, true); });
    var ctl = null, listening = false;

    var micBtn = q('#mic', node);
    if (sup.recognition) {
      micBtn.addEventListener('click', function () {
        if (listening) { if (ctl) ctl.stop(); return; }
        listening = true;
        micBtn.classList.add('rec');
        micBtn.innerHTML = SVG_MIC + 'بيتسمع… اتكلم';
        hint.textContent = 'قول الجملة كاملة وبعدين اسكت.';
        ctl = Speech.listen({
          onPartial: function (txt, isFinal) { heard.textContent = txt || '…'; },
          onEnd: function (finalText) {
            listening = false;
            micBtn.classList.remove('rec');
            micBtn.innerHTML = SVG_MIC + 'تاني';
            hint.textContent = '';
            var txt = (finalText || heard.textContent || '').trim();
            heard.textContent = txt || '(مفيش صوت اتسمع)';
            var r = T.speechScore(target, txt);
            var ok = r.score >= 0.7;
            var missHtml = '';
            if (r.d.miss.length) missHtml += '<div class="small">كلمات ناقصة: <b>' + r.d.miss.map(esc).join('، ') + '</b></div>';
            if (r.d.extra.length) missHtml += '<div class="small">كلمات زيادة: <b>' + r.d.extra.map(esc).join('، ') + '</b></div>';
            if (r.d.near.length) missHtml += '<div class="small">قريبة بس مش مظبوطة: <b>' + r.d.near.map(function (n) { return esc(n.got) + ' → ' + esc(n.w); }).join('، ') + '</b></div>';
            res.innerHTML = '';
            res.appendChild(fbNode((ok ? '✓ نطقك واضح (' + Math.round(r.score * 100) + '%)' : '↻ حاول تاني (' + Math.round(r.score * 100) + '%)') +
              missHtml + '<div style="margin-top:8px">' + T.diffHtml(r.d) + '</div>', ok ? 'ok' : 'warn'));
            api.record(step.key, ok, { score: r.score });
            if (!ok) {
              Store.addCard({
                key: Store.cardKey('i', api.lesson.id, step.key), type: 'i', lesson: api.lesson.id,
                front: 'انطق: ' + target, back: target, extra: 'كلمات: ' + (r.d.miss.join(', ') || 'النطق')
              });
            }
            var nb = nextBtn(function () { api.next(r.score, ok); });
            res.appendChild(nb);
          },
          onError: function (e) {
            listening = false;
            micBtn.classList.remove('rec');
            micBtn.innerHTML = SVG_MIC + 'حاول تاني';
            var msg = e === 'not-allowed' ? 'المايك مرفوض من المتصفح. اسمح بالوصول للمايك من إعدادات الموقع.'
              : e === 'no-speech' ? 'مسمعتش حاجة. اتكلم أقرب للمايك.'
              : e === 'network' ? 'التعرف على الكلام محتاج إنترنت في Chrome. جرب تقرأ بصوت عالي وتقارن بنفسك.'
              : 'مشكلة في المايك (' + e + ').';
            hint.textContent = msg;
            res.innerHTML = '';
            res.appendChild(fbNode(msg + '<div style="margin-top:8px"><button class="btn sm" type="button" id="skip">كمل من غير التمرين ده</button></div>', 'warn'));
            q('#skip', res).addEventListener('click', function () { api.next(0, false, true); });
          }
        });
      });
    } else {
      micBtn.style.display = 'none';
      var recBtn = q('#rec', node);
      if (recBtn) recBtn.addEventListener('click', function () {
        var pb = q('#playback', node);
        if (recBtn.dataset.on === '1') return;
        recBtn.dataset.on = '1';
        recBtn.textContent = '■ وقف';
        var r = Speech.record({
          onStop: function (url) {
            recBtn.dataset.on = '0';
            recBtn.textContent = '● سجّل تاني';
            pb.src = url; pb.style.display = 'inline-block'; pb.play();
            q('#self', node).style.display = 'flex';
          },
          onError: function (e) {
            recBtn.dataset.on = '0';
            recBtn.textContent = '● سجّل وقارن';
            hint.textContent = e === 'denied' ? 'المايك مرفوض.' : 'مشكلة في المايك. لو فتحت الملف بالدبل كليك، شغّل serve.sh الأول.';
          }
        });
        if (r) { var origStop = r.stop; r.stop = function () { origStop(); }; window.__recCtl = r; }
      });
      qa('[data-self]', node).forEach(function (b) {
        b.addEventListener('click', function () {
          var ok = b.dataset.self === '1';
          api.record(step.key, ok, { score: ok ? 1 : 0.5 });
          if (!ok) {
            Store.addCard({ key: Store.cardKey('i', api.lesson.id, step.key), type: 'i', lesson: api.lesson.id, front: 'انطق: ' + target, back: target, extra: '' });
          }
          api.next(ok ? 1 : 0.5, ok);
        });
      });
    }
    return node;
  };

  R.write = function (step, api) {
    var w = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    node.innerHTML = head('write', (step.i + 1) + ' من ' + step.total) +
      '<h2>اكتب</h2><p>' + T.isolate(esc(w.task)) + '</p>' +
      '<textarea id="ta" placeholder="Write here in English..." spellcheck="false"></textarea>' +
      '<div class="row" style="margin-top:10px"><button class="btn primary" type="button" id="chk">صحّح</button>' +
      '<span class="muted small" id="wc">0 كلمة</span></div><div id="out"></div>';
    node.innerHTML = node.innerHTML.replace(/placeholder="Write here in English..."/, 'placeholder="Write here in English..."');
    var ta = q('#ta', node), out = q('#out', node), wc = q('#wc', node);
    ta.addEventListener('input', function () {
      wc.textContent = (ta.value.trim().split(/\s+/).filter(Boolean).length) + ' كلمة';
    });
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) q('#chk', node).click();
    });
    q('#chk', node).addEventListener('click', function () {
      var text = ta.value;
      var r = T.checkWriting(text, { must: w.must, minWords: w.minWords || 6, sample: w.sample });
      out.innerHTML = '';
      var tone = r.score >= 0.8 ? 'ok' : r.score >= 0.55 ? 'warn' : 'bad';
      var html = '<div><b>التقييم: ' + Math.round(r.score * 100) + '%</b> · ' + r.words + ' كلمة</div>';
      if (!r.findings.length) html += '<div>مفيش أخطاء في الفحص الأساسي. 👏</div>';
      else html += '<ul>' + r.findings.map(function (f) {
        return '<li>' + (f.level === 'error' ? '✗ ' : '! ') + T.isolate(esc(f.msg)) + '</li>';
      }).join('') + '</ul>';
      if (w.sample) {
        html += '<details><summary>مثال إجابة</summary><div class="en" style="margin-top:6px">' + esc(w.sample) + '</div></details>';
      }
      html += '<div class="hintline">الفحص ده قواعد أساسية + تهجئة + الكلمات المطلوبة. مش مصحح بشري، فمتستغربش لو فاتت جملة سليمة.</div>';
      out.appendChild(fbNode(html, tone));
      var ok = r.score >= 0.7;
      api.record(step.key, ok, { score: r.score });
      if (!ok) {
        Store.addCard({ key: Store.cardKey('i', api.lesson.id, step.key), type: 'i', lesson: api.lesson.id, front: w.task, back: w.sample || '', extra: '' });
      }
      var again = document.createElement('div');
      again.className = 'row';
      again.style.marginTop = '10px';
      again.innerHTML = '<button class="btn" type="button" id="again">عدّل وحاول تاني</button>';
      out.appendChild(again);
      q('#again', again).addEventListener('click', function () { ta.focus(); });
      out.appendChild(nextBtn(function () { api.next(r.score, ok); }));
    });
    return node;
  };

  R.dictate = function (step, api) {
    var target = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    node.innerHTML = head('dictate', (step.i + 1) + ' من ' + step.total) +
      '<h2>إملاء: اسمع واكتب</h2>' +
      audioBtns(target, { label: 'اسمع الجملة' }) +
      '<p class="muted small">اسمع، وبعدين اكتب اللي سمعته بالإنجليزي. الجملة مش مكتوبة هنا.</p>' +
      '<input type="text" id="in" placeholder="Type what you hear..." autocomplete="off" spellcheck="false">' +
      '<div class="row" style="margin-top:10px"><button class="btn primary" type="button" id="chk">تحقق</button>' +
      '<button class="btn ghost sm" type="button" id="reveal">وريني الحل</button></div><div id="out"></div>';
    var input = q('#in', node), out = q('#out', node);
    function check(revealed) {
      var val = input.value;
      var d = T.diffWords(target, val);
      var ok = d.score >= 0.85 && d.extra.length === 0;
      out.innerHTML = '';
      out.appendChild(fbNode((ok ? '✓ مظبوطة!' : 'النتيجة: ' + Math.round(d.score * 100) + '%') +
        T.diffHtml(d) +
        '<div class="muted small" style="margin-top:6px">الجملة الصح: <span class="en">' + esc(target) + '</span></div>' +
        (d.miss.length ? '<div class="small" style="margin-top:4px">ناقص: ' + d.miss.map(esc).join('، ') + '</div>' : '') +
        (d.extra.length ? '<div class="small">زيادة: ' + d.extra.map(esc).join('، ') + '</div>' : ''), ok ? 'ok' : (revealed ? 'warn' : 'bad')));
      api.record(step.key, ok, { score: d.score });
      if (!ok) {
        Store.addCard({ key: Store.cardKey('i', api.lesson.id, step.key), type: 'i', lesson: api.lesson.id, front: 'إملاء', back: target, extra: '' });
      }
      if (!q('#nx', out)) out.appendChild(nextBtn(function () { api.next(d.score, ok); }));
    }
    q('#chk', node).addEventListener('click', function () { check(false); });
    q('#reveal', node).addEventListener('click', function () { check(true); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(false); });
    return node;
  };

  R.recall = function (step, api) {
    var r = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    node.innerHTML = head('recall', (step.i + 1) + ' من ' + step.total) +
      '<h2>تسميع: من العربي للإنجليزي</h2>' +
      '<p style="font-size:1.15rem;font-weight:600">' + esc(r.ar) + '</p>' +
      '<input type="text" id="in" placeholder="Say it in English..." autocomplete="off" spellcheck="false">' +
      '<div class="row" style="margin-top:10px"><button class="btn primary" type="button" id="chk">تحقق</button>' +
      '<button class="btn ghost sm" type="button" id="hint">تلميح</button>' +
      '<button class="btn ghost sm" type="button" id="reveal">الحل</button></div><div id="out"></div>';
    var input = q('#in', node), out = q('#out', node);
    q('#hint', node).addEventListener('click', function () {
      var words = r.en.split(/\s+/);
      out.innerHTML = '';
      out.appendChild(fbNode('أول كلمة: <b class="en">' + esc(words[0]) + '</b> · عدد الكلمات: ' + words.length, 'warn'));
    });
    function check(revealed) {
      var d = T.diffWords(r.en, input.value);
      var ok = d.score >= 0.85 && d.extra.length === 0;
      out.innerHTML = '';
      out.appendChild(fbNode((ok ? '✓ ممتاز!' : 'النتيجة: ' + Math.round(d.score * 100) + '%') + T.diffHtml(d) +
        '<div class="muted small">الصح: <span class="en">' + esc(r.en) + '</span></div>', ok ? 'ok' : (revealed ? 'warn' : 'bad')));
      api.record(step.key, ok, { score: d.score });
      if (!ok) {
        Store.addCard({ key: Store.cardKey('i', api.lesson.id, step.key), type: 'i', lesson: api.lesson.id, front: r.ar, back: r.en, extra: '' });
      }
      if (!q('#nx', out)) out.appendChild(nextBtn(function () { api.next(d.score, ok); }));
    }
    q('#chk', node).addEventListener('click', function () { check(false); });
    q('#reveal', node).addEventListener('click', function () { check(true); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(false); });
    return node;
  };

  R.summary = function (step, api) {
    var l = step.data;
    var node = document.createElement('div');
    node.className = 'step-card';
    var score = api.lessonScore();
    var pct = Math.round(score * 100);
    var st = Store.lessonState(l.id) || { steps: {} };
    var weak = Object.keys(st.steps || {}).filter(function (k) { return st.steps[k].tries > st.steps[k].ok; });
    var next = api.nextLesson();
    node.innerHTML = '<div class="done-hero"><div class="big" dir="ltr">' + pct + '%</div>' +
      '<h1>خلصت: ' + esc(l.title) + '</h1>' +
      '<p class="muted">نتيجتك في الدرس ' + pct + '% · ' + (weak.length ? weak.length + ' نقط محتاجة مراجعة' : 'مفيش نقاط ضعف واضحة') + '</p></div>' +
      '<div class="row" style="justify-content:center;margin:14px 0">' +
      '<a class="btn primary" href="#/lesson/' + (next ? next.id : '') + '">' + (next ? 'الدرس اللي بعده: ' + esc(next.titleAr || next.title) : 'الكورس كله خلص!') + '</a>' +
      '<a class="btn" href="#/course">الكورس</a>' +
      '<a class="btn ghost" href="#/review">مراجعة (' + Store.dueCards().length + ')</a></div>' +
      (weak.length ? '<div class="card"><b>نقط محتاجة مراجعة</b><ul class="small">' + weak.slice(0, 6).map(function (k) {
        return '<li>' + esc(KIND_LABEL[k.replace(/[0-9]+$/, '')] || k) + '</li>';
      }).join('') + '</ul><div class="muted small">اتضافت للمراجعة، وهتلاقيها في شاشة مراجعة.</div></div>' : '');
    Store.completeLesson(l.id, score);
    return node;
  };

  function nextBtn(fn) {
    var d = document.createElement('div');
    d.className = 'row';
    d.style.marginTop = '14px';
    d.innerHTML = '<button class="btn primary" type="button" id="nx">كمل ←</button>';
    q('#nx', d).addEventListener('click', fn);
    return d;
  }

  global.Ex = { buildSteps: buildSteps, render: R, KIND_LABEL: KIND_LABEL, audioBtns: audioBtns, esc: esc };
})(window);

/* app.js — الراوتر والإقلاع */
(function (global) {
  'use strict';

  var Store = global.Store, Speech = global.Speech;
  var App = {};

  function route() {
    var hash = global.location.hash.replace(/^#\/?/, '');
    if (!hash) hash = 'home';
    var parts = hash.split('/');
    var view = parts[0] || 'home';
    var arg = parts.slice(1).join('/');

    Speech.stop();
    setNav(view);
    try {
      if (view === 'lesson' && arg) global.Views.lesson(arg);
      else if (view === 'course') global.Views.course();
      else if (view === 'review') global.Views.review();
      else if (view === 'progress') global.Views.progress();
      else if (view === 'placement') global.Views.placement();
      else if (view === 'settings') global.Views.settings();
      else global.Views.home();
    } catch (e) {
      console.error(e);
      document.getElementById('main').innerHTML = '<div class="card"><h2>حصل خطأ في الشاشة دي</h2><pre class="small en" style="white-space:pre-wrap">' + (e && e.message ? e.message : e) + '</pre><a class="btn" href="#/home">الرئيسية</a></div>';
    }
    updateDue();
    global.scrollTo(0, 0);
  }

  function setNav(view) {
    var map = { lesson: 'course', home: 'home', course: 'course', review: 'review', progress: 'progress', placement: 'course', settings: '' };
    var active = map[view] || '';
    Array.prototype.forEach.call(document.querySelectorAll('#nav a'), function (a) {
      a.classList.toggle('on', a.dataset.nav === active);
    });
  }

  function updateDue() {
    var n = Store.dueCards().length;
    var pill = document.getElementById('duePill');
    pill.textContent = n;
    pill.hidden = !n;
    var s = document.getElementById('streakNum');
    if (s) s.textContent = Store.state.streak.count || 0;
  }

  var toastTimer = null;
  App.toast = function (msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  };

  function applyTheme() {
    var dark = !!Store.state.settings.dark;
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = dark ? '☀' : '◐';
  }

  App.toggleTheme = function () {
    Store.setSetting('dark', !Store.state.settings.dark);
    applyTheme();
  };

  function banner() {
    var el = document.getElementById('audioBanner');
    var msgs = [];
    if (!global.AUDIO || !Object.keys(global.AUDIO).length) {
      msgs.push('ملفات الصوت مش موجودة. التطبيق هيحاول يستخدم صوت المتصفح، ولو مش موجود مش هتسمع حاجة.');
    }
    if (global.location.protocol === 'file:' && !Store.state.settings.hideFileWarning) {
      msgs.push('إنت فاتح الملف مباشرة. الاستماع والقراءة شغالين، لكن <b>المايك والتعرف على الكلام محتاجين سيرفر محلي</b>: شغّل <span class="en">./serve.sh</span> وافتح <span class="en">http://localhost:8000</span>.');
    }
    if (!msgs.length) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = msgs.join('<br>') +
      (global.location.protocol === 'file:' ? ' <button class="btn sm ghost" type="button" id="dismissB">تمام</button>' : '');
    var d = document.getElementById('dismissB');
    if (d) d.addEventListener('click', function () {
      Store.setSetting('hideFileWarning', true);
      el.hidden = true;
    });
  }

  function bindAudio() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-say]');
      if (!b) return;
      e.preventDefault();
      var txt = b.getAttribute('data-say');
      var slow = b.getAttribute('data-slow') === '1';
      Speech.speak(txt, { slow: slow, el: b }).catch(function (err) {
        var code = err && err.code;
        if (code === 'no-voices' || code === 'no-tts') App.toast('الصوت مش متاح في المتصفح ده');
      });
    });
  }

  function boot() {
    applyTheme();
    bindAudio();
    global.addEventListener('hashchange', route);
    document.getElementById('themeBtn').addEventListener('click', App.toggleTheme);
    route();
    banner();
    Store.subscribe(updateDue);
    // عدّاد دقايق بسيط للجلسة
    var t0 = Date.now();
    global.addEventListener('beforeunload', function () {
      var m = Math.round((Date.now() - t0) / 60000);
      if (m > 0) Store.addMinutes(m);
    });
  }

  App.route = route;
  global.App = App;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);

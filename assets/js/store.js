/* store.js — الحالة والتقدم على الجهاز (localStorage) + التكرار المتباعد */
(function (global) {
  'use strict';

  var KEY = 'englishFromZero.v1';
  var DAY = 86400000;

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function defaults() {
    return {
      v: 1,
      created: Date.now(),
      settings: { dark: false, rate: 1, autoplay: true, voice: 'female', showTrans: true },
      placement: null,            // {score, level, at}
      lessons: {},                // id -> {done, score, at, steps:{}, seen}
      srs: {},                    // key -> card
      days: {},                   // 'YYYY-MM-DD' -> {answers, correct, minutes, lessons}
      stats: { answers: 0, correct: 0, lessonsDone: 0 },
      streak: { last: null, count: 0 },
      session: null               // آخر درس مفتوح
    };
  }

  var state = load();
  var listeners = [];

  function load() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return defaults();
      var s = JSON.parse(raw);
      var d = defaults();
      s.settings = Object.assign(d.settings, s.settings || {});
      s.stats = Object.assign(d.stats, s.stats || {});
      s.streak = Object.assign(d.streak, s.streak || {});
      s.lessons = s.lessons || {};
      s.srs = s.srs || {};
      s.days = s.days || {};
      return s;
    } catch (e) {
      console.warn('storage load failed', e);
      return defaults();
    }
  }

  var saveTimer = null;
  function save() {
    if (saveTimer) return;
    saveTimer = setTimeout(function () {
      saveTimer = null;
      try {
        global.localStorage.setItem(KEY, JSON.stringify(state));
      } catch (e) {
        console.warn('storage save failed', e);
      }
    }, 120);
  }
  function saveNow() {
    try { global.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function emit() {
    listeners.forEach(function (fn) { try { fn(state); } catch (e) { console.warn(e); } });
  }

  function touchDay(answers, correct, minutes) {
    var k = today();
    var d = state.days[k] || { answers: 0, correct: 0, minutes: 0, lessons: 0 };
    d.answers += answers || 0;
    d.correct += correct || 0;
    d.minutes += minutes || 0;
    state.days[k] = d;
    if (state.streak.last !== k) {
      var y = new Date(Date.now() - DAY);
      var yk = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      state.streak.count = state.streak.last === yk ? (state.streak.count + 1) : 1;
      state.streak.last = k;
    }
  }

  /* ---------- SRS ---------- */
  function cardKey(type, lessonId, ref) {
    return type + '|' + lessonId + '|' + ref;
  }

  function addCard(card) {
    var key = card.key;
    var existing = state.srs[key];
    if (existing) {
      existing.front = card.front || existing.front;
      existing.back = card.back || existing.back;
      existing.extra = card.extra || existing.extra;
    } else {
      state.srs[key] = {
        key: key, type: card.type, lesson: card.lesson, front: card.front, back: card.back,
        extra: card.extra || '', ef: 2.5, interval: 0, reps: 0, lapses: 0,
        due: Date.now(), created: Date.now(), seen: 0
      };
    }
    save(); emit();
    return state.srs[key];
  }

  function gradeCard(key, q) {
    var c = state.srs[key];
    if (!c) return null;
    c.seen = (c.seen || 0) + 1;
    if (q === 0) {
      c.reps = 0;
      c.lapses++;
      c.ef = Math.max(1.3, c.ef - 0.25);
      c.interval = 10 / 1440;           // 10 دقايق
    } else {
      c.reps++;
      if (q === 1) { c.ef = Math.max(1.3, c.ef - 0.1); c.interval = c.interval < 1 ? 1 : c.interval * 1.25; }
      else if (q === 2) { c.interval = c.interval < 1 ? 1 : c.interval * c.ef; }
      else { c.ef = Math.min(3.0, c.ef + 0.1); c.interval = c.interval < 1 ? 2 : c.interval * c.ef * 1.3; }
    }
    c.due = Date.now() + Math.max(0.007, c.interval) * DAY;
    save(); emit();
    return c;
  }

  function dueCards(now) {
    now = now || Date.now();
    return Object.keys(state.srs).map(function (k) { return state.srs[k]; })
      .filter(function (c) { return c.due <= now; })
      .sort(function (a, b) { return a.due - b.due; });
  }

  function allCards() { return Object.keys(state.srs).map(function (k) { return state.srs[k]; }); }

  /* ---------- الدروس ---------- */
  function recordStep(lessonId, stepKey, ok, meta) {
    var l = state.lessons[lessonId] || { steps: {} };
    var s = l.steps[stepKey] || { tries: 0, ok: 0, best: 0 };
    s.tries++;
    if (ok) s.ok++;
    s.best = Math.max(s.best || 0, meta && meta.score != null ? meta.score : (ok ? 1 : 0));
    s.at = Date.now();
    l.steps[stepKey] = s;
    l.seen = (l.seen || 0) + 1;
    state.lessons[lessonId] = l;
    state.stats.answers++;
    if (ok) state.stats.correct++;
    touchDay(1, ok ? 1 : 0, 0);
    save();
    return s;
  }

  function completeLesson(lessonId, score) {
    var l = state.lessons[lessonId] || { steps: {} };
    if (!l.done) state.stats.lessonsDone++;
    l.done = true;
    l.score = Math.max(l.score || 0, score);
    l.at = Date.now();
    state.lessons[lessonId] = l;
    touchDay(0, 0, 0);
    var k = today();
    if (state.days[k]) state.days[k].lessons = (state.days[k].lessons || 0) + 1;
    save(); emit();
  }

  function lessonState(id) { return state.lessons[id] || null; }

  function addMinutes(m) {
    touchDay(0, 0, m || 0);
    save();
  }

  function setSetting(k, v) { state.settings[k] = v; saveNow(); emit(); }

  function setPlacement(p) { state.placement = p; saveNow(); emit(); }

  function resetProgress() {
    var settings = state.settings;
    state = defaults();
    state.settings = settings;
    saveNow(); emit();
  }

  function exportJSON() { return JSON.stringify(state, null, 2); }

  function importJSON(txt) {
    var s = JSON.parse(txt);
    if (!s || typeof s !== 'object' || !s.lessons) throw new Error('ملف مش صحيح');
    var d = defaults();
    s.settings = Object.assign(d.settings, s.settings || {});
    s.stats = Object.assign(d.stats, s.stats || {});
    s.streak = Object.assign(d.streak, s.streak || {});
    state = s;
    saveNow(); emit();
  }

  global.Store = {
    get state() { return state; },
    save: save, saveNow: saveNow, subscribe: function (fn) { listeners.push(fn); },
    cardKey: cardKey, addCard: addCard, gradeCard: gradeCard, dueCards: dueCards, allCards: allCards,
    recordStep: recordStep, completeLesson: completeLesson, lessonState: lessonState,
    addMinutes: addMinutes, setSetting: setSetting, setPlacement: setPlacement,
    resetProgress: resetProgress, exportJSON: exportJSON, importJSON: importJSON,
    today: today, DAY: DAY
  };
})(window);

/* views.js — شاشات التطبيق */
(function (global) {
  'use strict';

  var Store = global.Store, T = global.Txt, Speech = global.Speech, Ex = global.Ex;
  var esc = T.esc;
  var main = function () { return document.getElementById('main'); };

  var LESSONS = global.LESSONS || [];
  var byId = {};
  LESSONS.forEach(function (l) { byId[l.id] = l; });
  global.CURRICULUM.order = LESSONS.map(function (l) { return l.id; });

  function lessonIdx(id) {
    for (var i = 0; i < LESSONS.length; i++) if (LESSONS[i].id === id) return i;
    return -1;
  }
  function nextLessonAfter(id) {
    var i = lessonIdx(id);
    return i >= 0 && i + 1 < LESSONS.length ? LESSONS[i + 1] : null;
  }
  function firstUnfinished() {
    var p = Store.state.placement;
    var start = p && p.startUnit ? LESSONS.findIndex(function (l) { return l.unit === p.startUnit; }) : 0;
    if (start < 0) start = 0;
    for (var i = start; i < LESSONS.length; i++) if (!(Store.state.lessons[LESSONS[i].id] || {}).done) return LESSONS[i];
    for (var j = 0; j < LESSONS.length; j++) if (!(Store.state.lessons[LESSONS[j].id] || {}).done) return LESSONS[j];
    return null;
  }

  function levelStats() {
    var out = {};
    global.CURRICULUM.levels.forEach(function (lv) { out[lv.id] = { done: 0, total: 0, scoreSum: 0, scored: 0 }; });
    LESSONS.forEach(function (l) {
      var s = out[l.level];
      if (!s) return;
      s.total++;
      var st = Store.state.lessons[l.id];
      if (st && st.done) { s.done++; s.scoreSum += (st.score || 0); s.scored++; }
    });
    return out;
  }

  function pct(n) { return Math.round(n * 100); }

  /* ---------------- الرئيسية ---------------- */
  function viewHome() {
    var st = Store.state;
    var next = firstUnfinished();
    var ls = levelStats();
    var done = LESSONS.filter(function (l) { return (st.lessons[l.id] || {}).done; }).length;
    var overall = done / LESSONS.length;
    var due = Store.dueCards().length;
    var today = st.days[Store.today()] || { answers: 0, correct: 0 };
    var totalAnswers = st.stats.answers;
    var acc = totalAnswers ? st.stats.correct / totalAnswers : 0;

    var html = '<section class="card hero">' +
      '<div><div class="eyebrow">English من الصفر للاحتراف</div>' +
      '<h1>أهلاً' + (st.profile && st.profile.name ? ' يا ' + esc(st.profile.name) : '') + '</h1>' +
      '<p class="muted">' + LESSONS.length + ' درس كامل من A1 لـ C1، بشرح مصري وتمارين استماع ونطق وكتابة وإملاء وتسميع.</p>' +
      '<div class="row" style="margin-top:14px">' +
      (next ? '<a class="btn primary" href="#/lesson/' + next.id + '">' + (done ? 'كمل من: ' : 'ابدأ بـ: ') + esc(next.titleAr) + '</a>' : '<a class="btn primary" href="#/course">الكورس</a>') +
      (due ? '<a class="btn" href="#/review">راجع ' + due + ' كارت</a>' : '') +
      (!st.placement ? '<a class="btn ghost" href="#/placement">اختبار تحديد المستوى</a>' : '') +
      '</div></div>' +
      '<div class="ring" style="--p:' + pct(overall) + '"><span>' + pct(overall) + '%</span></div>' +
      '</section>';

    html += '<div class="grid g4" style="margin-top:14px">' +
      stat(done + ' / ' + LESSONS.length, 'دروس خلصتها') +
      stat(st.streak.count || 0, 'أيام متتالية') +
      stat(pct(acc) + '%', 'دقة الإجابات') +
      stat(Store.allCards().length, 'كروت في المراجعة') +
      '</div>';

    // مسار المستويات
    html += '<div class="card" style="margin-top:14px"><div class="between"><h2>مسارك</h2><a class="small" href="#/course">كل الدروس</a></div>';
    global.CURRICULUM.levels.forEach(function (lv) {
      var s = ls[lv.id] || { done: 0, total: 0 };
      if (!lv.units.length) {
        html += '<div class="row" style="margin:10px 0;opacity:.6"><span class="tag">' + esc(lv.id) + '</span><div style="flex:1"><b>' + esc(lv.name) + '</b><div class="muted small">' + esc(lv.ar) + '</div></div></div>';
        return;
      }
      html += '<div style="margin:12px 0"><div class="between"><div><b>' + esc(lv.name) + '</b></div>' +
        '<span class="muted small">' + s.done + '/' + s.total + '</span></div>' +
        '<div class="bar" style="margin-top:6px"><i style="width:' + (s.total ? pct(s.done / s.total) : 0) + '%"></i></div></div>';
    });
    html += '</div>';

    // نصيحة اليوم
    html += '<div class="card" style="margin-top:14px"><h2>إزاي تستخدم التطبيق صح</h2><ul class="small" style="margin:0;padding-inline-start:20px">' +
      '<li>درس واحد في اليوم (15-20 دقيقة) أحسن من 5 دروس يوم الجمعة.</li>' +
      '<li>الاستماع والإملاء هما اللي بيبنوا الودن. متخطيهومش.</li>' +
      '<li>النطق محتاج مايك: شغّل <span class="en">serve.sh</span> بدل ما تفتح الملف بالدبل كليك، عشان المتصفح يسمح بالمايك.</li>' +
      '<li>راجع الكروت المستحقة كل يوم، التطبيق بيختار اللي إنت بتغلط فيه.</li>' +
      '</ul></div>';

    main().innerHTML = html;
  }

  function stat(v, l) {
    return '<div class="stat"><div class="v" dir="ltr">' + esc(String(v)) + '</div><div class="l">' + esc(l) + '</div></div>';
  }

  /* ---------------- الكورس ---------------- */
  function viewCourse() {
    var html = '<div class="between"><div><h1>الكورس</h1><p class="muted">' + LESSONS.length + ' درس · A1 → C1 · اضغط أي درس تبدأه.</p></div>' +
      '<div class="row"><a class="btn sm" href="#/placement">اختبار المستوى</a></div></div>';
    var units = Object.keys(global.CURRICULUM.units);
    units.forEach(function (uid) {
      var u = global.CURRICULUM.units[uid];
      var ls = LESSONS.filter(function (l) { return l.unit === uid; });
      if (!ls.length) return;
      html += '<div class="unit"><div class="unit-head"><span class="lvl">' + esc(u.level) + '</span><h2 style="margin:0">' + esc(u.n + '. ' + u.title) + '</h2>' +
        '<span class="muted small">' + esc(u.ar) + '</span></div><div class="lesson-list">';
      ls.forEach(function (l, i) {
        var st = Store.state.lessons[l.id] || {};
        html += '<a class="lesson-item' + (st.done ? ' done' : '') + '" href="#/lesson/' + l.id + '">' +
          '<span class="num">' + (st.done ? '✓' : (i + 1)) + '</span>' +
          '<span class="li-main"><span class="li-t">' + esc(l.title) + '</span>' +
          '<span class="li-s">' + esc(l.titleAr) + ' · ' + T.isolate(esc(l.goalAr.slice(0, 62))) + '…</span></span>' +
          '<span class="li-score" dir="ltr">' + (st.done ? pct(st.score || 0) + '%' : '') + '</span></a>';
      });
      html += '</div></div>';
    });
    main().innerHTML = html;
  }

  /* ---------------- الدرس ---------------- */
  function viewLesson(id) {
    var lesson = byId[id];
    if (!lesson) { main().innerHTML = '<div class="card"><h2>الدرس مش موجود</h2><a href="#/course">ارجع للكورس</a></div>'; return; }
    var steps = Ex.buildSteps(lesson);
    var idx = 0;
    var started = Date.now();
    var scores = [];

    function api() {
      return {
        lesson: lesson,
        next: function (score, ok, skipped) {
          scores.push({ k: steps[idx].key, s: score || 0, ok: !!ok });
          idx++;
          if (idx >= steps.length) { idx = steps.length - 1; }
          render();
        },
        record: function (key, ok, meta) { Store.recordStep(lesson.id, key, ok, meta || {}); },
        lessonScore: function () {
          var st = Store.lessonState(lesson.id);
          var keys = Object.keys((st && st.steps) || {});
          if (!keys.length) return 0;
          var sum = keys.reduce(function (a, k) { return a + (st.steps[k].best || 0); }, 0);
          return sum / keys.length;
        },
        nextLesson: function () { return nextLessonAfter(lesson.id); }
      };
    }

    function render() {
      var step = steps[idx];
      var dots = steps.map(function (s, i) {
        return '<i class="' + (i < idx ? 'done' : i === idx ? 'cur' : '') + '"></i>';
      }).join('');
      var head = '<div class="player-top">' +
        '<a class="btn sm ghost" href="#/course">← الكورس</a>' +
        '<div class="dots">' + dots + '</div>' +
        '<span class="muted small" dir="ltr">' + (idx + 1) + ' / ' + steps.length + '</span>' +
        '</div>';
      var holder = document.createElement('div');
      holder.innerHTML = head;
      var node = Ex.render[step.type](step, api());
      holder.appendChild(node);
      main().innerHTML = '';
      main().appendChild(holder);

      // تشغيل تلقائي للصوت في خطوات الاستماع/الإملاء
      if (Store.state.settings.autoplay) {
        var t = null;
        if (step.type === 'listen') t = step.data.t;
        if (step.type === 'dictate') t = step.data;
        if (step.type === 'speak') t = step.data;
        if (t) {
          setTimeout(function () {
            Speech.speak(t, {}).catch(function () {});
          }, 350);
        }
      }
      var inp = node.querySelector('input[type=text], textarea');
      if (inp) setTimeout(function () { inp.focus(); }, 120);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    render();
    // حفظ الوقت
    window.addEventListener('hashchange', function once() {
      var mins = Math.round((Date.now() - started) / 60000);
      if (mins > 0) Store.addMinutes(mins);
      window.removeEventListener('hashchange', once);
    });
  }

  /* ---------------- المراجعة ---------------- */
  function viewReview() {
    var due = Store.dueCards();
    var wrap = main();
    if (!due.length) {
      var all = Store.allCards().length;
      wrap.innerHTML = '<div class="card center"><h1>مفيش كروت مستحقة دلوقتي</h1>' +
        '<p class="muted">' + (all ? 'عندك ' + all + ' كارت، وهيرجعوا في معادهم.' : 'لسه مفيش كروت. الكروت بتتولد من كلمات الدروس والتمارين اللي بتغلط فيها.') + '</p>' +
        '<div class="row" style="justify-content:center"><a class="btn primary" href="#/course">افتح درس</a></div></div>';
      return;
    }
    var queue = due.slice(0, 30);
    var pos = 0, doneCount = 0, again = 0;

    function card() {
      var c = queue[pos];
      if (!c) {
        wrap.innerHTML = '<div class="card center"><h1>خلصت المراجعة</h1><p class="muted">راجعت ' + doneCount + ' كارت' + (again ? ' · ' + again + ' محتاجين تثبيت' : '') + '.</p>' +
          '<div class="row" style="justify-content:center"><a class="btn primary" href="#/home">الرئيسية</a><a class="btn" href="#/course">الكورس</a></div></div>';
        return;
      }
      var html = '<div class="player-top"><a class="btn sm ghost" href="#/home">← خروج</a>' +
        '<div class="bar" style="flex:1"><i style="width:' + pct(pos / queue.length) + '%"></i></div>' +
        '<span class="muted small" dir="ltr">' + (pos + 1) + ' / ' + queue.length + '</span></div>' +
        '<div class="card"><div class="step-kicker">' + (c.type === 'v' ? 'مفردة' : 'تمرين غلطت فيه') + ' · ' + esc(c.lesson) + '</div>' +
        '<div class="flash" id="flash"><div><div class="front">' + esc(c.front) + '</div>' +
        (c.extra ? '<div class="muted small" style="margin-top:8px" id="extra">' + esc(c.extra) + '</div>' : '') +
        '<div class="tap">اضغط عشان تشوف الإجابة</div></div></div>' +
        '<div id="back" style="display:none">' +
        '<div class="center" style="padding:10px 0"><div class="back" style="font-size:1.3rem;font-weight:700;color:var(--brand-ink)">' + esc(c.back) + '</div></div>' +
        (c.extra ? '<div class="center muted small">' + esc(c.extra) + '</div>' : '') +
        '<div class="grade"><button class="g0" data-g="0">مش فاكر</button><button class="g1" data-g="1">صعب</button>' +
        '<button class="g2" data-g="2">تمام</button><button class="g3" data-g="3">سهل</button></div></div></div>';
      wrap.innerHTML = html;
      var flash = document.getElementById('flash');
      var back = document.getElementById('back');
      function reveal() {
        flash.style.display = 'none';
        back.style.display = 'block';
        Speech.speak(c.back, {}).catch(function () {});
      }
      flash.addEventListener('click', reveal);
      flash.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') reveal(); });
      Array.prototype.forEach.call(back.querySelectorAll('[data-g]'), function (b) {
        b.addEventListener('click', function () {
          var g = parseInt(b.dataset.g, 10);
          Store.gradeCard(c.key, g);
          if (g === 0) { again++; queue.push(c); }
          doneCount++;
          pos++;
          card();
        });
      });
    }
    card();
  }

  /* ---------------- التقدم ---------------- */
  function viewProgress() {
    var st = Store.state;
    var ls = levelStats();
    var done = LESSONS.filter(function (l) { return (st.lessons[l.id] || {}).done; }).length;
    var acc = st.stats.answers ? st.stats.correct / st.stats.answers : 0;

    // آخر 28 يوم
    var days = [];
    for (var i = 27; i >= 0; i--) {
      var d = new Date(Date.now() - i * 86400000);
      var k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      var rec = st.days[k];
      var lvl = !rec ? 0 : rec.answers >= 20 ? 4 : rec.answers >= 12 ? 3 : rec.answers >= 6 ? 2 : 1;
      days.push('<i class="' + (lvl ? 'l' + lvl : '') + '" title="' + k + (rec ? ' · ' + rec.answers + ' إجابة' : '') + '"></i>');
    }

    var weak = LESSONS.map(function (l) {
      var s = st.lessons[l.id];
      return s && s.done && (s.score || 0) < 0.7 ? { l: l, s: s.score } : null;
    }).filter(Boolean).sort(function (a, b) { return a.s - b.s; }).slice(0, 6);

    var cards = Store.allCards();
    var mature = cards.filter(function (c) { return c.interval >= 7; }).length;

    var html = '<h1>تقدمي</h1>' +
      '<div class="grid g4">' +
      stat(done + '/' + LESSONS.length, 'دروس مكتملة') +
      stat(pct(acc) + '%', 'دقة الإجابات (' + st.stats.answers + ' إجابة)') +
      stat(cards.length, 'كروت مراجعة (' + mature + ' مثبتة)') +
      stat(st.streak.count || 0, 'أيام متتالية') +
      '</div>';

    html += '<div class="card" style="margin-top:14px"><h2>المستويات</h2>';
    global.CURRICULUM.levels.forEach(function (lv) {
      var s = ls[lv.id] || { done: 0, total: 0, scoreSum: 0, scored: 0 };
      if (!lv.units.length) {
        html += '<div class="between" style="margin:10px 0;opacity:.65"><b>' + esc(lv.name) + '</b><span class="muted small">' + esc(lv.ar) + '</span></div>';
        return;
      }
      html += '<div style="margin:12px 0"><div class="between"><b>' + esc(lv.name) + '</b>' +
        '<span class="muted small">' + s.done + '/' + s.total + (s.scored ? ' · متوسط ' + pct(s.scoreSum / s.scored) + '%' : '') + '</span></div>' +
        '<div class="bar" style="margin-top:6px"><i style="width:' + pct(s.done / s.total) + '%"></i></div></div>';
    });
    html += '</div>';

    html += '<div class="card" style="margin-top:14px"><h2>آخر 28 يوم</h2><div class="heat">' + days.join('') + '</div>' +
      '<div class="muted small" style="margin-top:8px">كل مربع يوم. اللون بيغمق مع عدد الإجابات.</div></div>';

    if (weak.length) {
      html += '<div class="card" style="margin-top:14px"><h2>دروس محتاجة إعادة</h2><div class="lesson-list">' +
        weak.map(function (w) {
          return '<a class="lesson-item" href="#/lesson/' + w.l.id + '"><span class="num">↻</span>' +
            '<span class="li-main"><span class="li-t">' + esc(w.l.title) + '</span><span class="li-s">' + esc(w.l.titleAr) + '</span></span>' +
            '<span class="li-score">' + pct(w.s) + '%</span></a>';
        }).join('') + '</div></div>';
    }

    if (st.placement) {
      html += '<div class="card" style="margin-top:14px"><h2>اختبار المستوى</h2>' +
        '<p>نتيجتك: <b>' + st.placement.correct + ' / ' + st.placement.total + '</b> · المستوى المقترح: <span class="tag ok">' + esc(st.placement.level) + '</span></p>' +
        '<a class="btn sm" href="#/placement">أعد الاختبار</a></div>';
    }

    html += '<div class="card" style="margin-top:14px"><h2>البيانات</h2>' +
      '<p class="muted small">كل حاجة محفوظة على جهازك. خد نسخة لو هتغير المتصفح أو الجهاز.</p>' +
      '<div class="row"><button class="btn sm" id="exp" type="button">تصدير التقدم (JSON)</button>' +
      '<label class="btn sm" style="cursor:pointer">استيراد<input type="file" id="imp" accept="application/json" style="display:none"></label>' +
      '<button class="btn sm ghost" id="reset" type="button">مسح كل التقدم</button></div>' +
      '<textarea id="dump" style="margin-top:10px;display:none;min-height:120px"></textarea></div>';

    main().innerHTML = html;

    document.getElementById('exp').addEventListener('click', function () {
      var ta = document.getElementById('dump');
      ta.style.display = 'block';
      ta.value = Store.exportJSON();
      ta.select();
      try { document.execCommand('copy'); global.App.toast('اتنسخ. الصقه في ملف لو حبيت.'); } catch (e) { global.App.toast('اتفضل، انسخ النص من الصندوق.'); }
    });
    document.getElementById('imp').addEventListener('change', function (e) {
      var f = e.target.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try { Store.importJSON(fr.result); global.App.toast('تم الاستيراد'); global.App.route(); }
        catch (err) { global.App.toast('الملف مش صحيح'); }
      };
      fr.readAsText(f);
    });
    document.getElementById('reset').addEventListener('click', function () {
      if (confirm('متأكد؟ هيتمسح كل التقدم والكروت.')) { Store.resetProgress(); global.App.toast('اتمسح'); global.App.route(); }
    });
  }

  /* ---------------- اختبار المستوى ---------------- */
  function viewPlacement() {
    var P = global.PLACEMENT;
    var answers = [];
    var i = 0;
    var wrap = main();

    function intro() {
      wrap.innerHTML = '<div class="card"><h1>اختبار تحديد المستوى</h1><p>' + esc(P.intro) + '</p>' +
        '<div class="grid g3" style="margin:14px 0">' + stat(P.items.length, 'سؤال') + stat('8', 'أسئلة لكل مستوى') + stat('10', 'دقايق تقريباً') + '</div>' +
        '<button class="btn primary" type="button" id="s">ابدأ الاختبار</button></div>';
      document.getElementById('s').addEventListener('click', function () { i = 0; answers = []; ask(); });
    }

    function ask() {
      var it = P.items[i];
      wrap.innerHTML = '<div class="player-top"><a class="btn sm ghost" href="#/home">← خروج</a>' +
        '<div class="bar" style="flex:1"><i style="width:' + pct(i / P.items.length) + '%"></i></div>' +
        '<span class="muted small" dir="ltr">' + (i + 1) + ' / ' + P.items.length + '</span></div>' +
        '<div class="card"><div class="step-kicker">' + esc(it.level) + '</div>' +
        '<p class="prompt-en">' + esc(it.q) + '</p><div id="opts"></div></div>';
      var opts = document.getElementById('opts');
      it.o.forEach(function (o, oi) {
        var b = document.createElement('button');
        b.className = 'opt';
        b.type = 'button';
        b.innerHTML = '<span class="k">' + String.fromCharCode(65 + oi) + '</span><span class="t">' + esc(o) + '</span>';
        b.addEventListener('click', function () {
          answers.push(oi);
          i++;
          if (i < P.items.length) ask(); else result();
        });
        opts.appendChild(b);
      });
    }

    function result() {
      var r = P.grade(answers);
      Store.setPlacement({ level: r.level, correct: r.correct, total: r.total, startUnit: r.startUnit, at: Date.now() });
      var first = LESSONS.find(function (l) { return l.unit === r.startUnit; }) || LESSONS[0];
      var html = '<div class="card center"><div class="done-hero">' +
        '<h1>مستواك: ' + esc(r.level) + '</h1>' +
        '<p class="muted">' + r.correct + ' من ' + r.total + ' (' + pct(r.pct) + '%)</p></div>' +
        '<div class="grid g3" style="margin:16px 0">' +
        ['A1', 'A2', 'B1'].map(function (lv) {
          return stat(r.by[lv].ok + '/' + r.by[lv].n, lv);
        }).join('') + '</div>' +
        '<p>نقترح تبدأ من <b>' + esc(first.titleAr) + '</b>. ولو حسيت إن الدرس سهل، كمّل بسرعة لحد ما تلاقي حاجة جديدة.</p>' +
        '<div class="row" style="justify-content:center"><a class="btn primary" href="#/lesson/' + first.id + '">ابدأ من هنا</a>' +
        '<a class="btn" href="#/course">شوف الكورس كله</a></div>' +
        '<div class="muted small" style="margin-top:14px">الاختبار بيقيس قواعد ومفردات. الاستماع والنطق بيتقاسوا جوه الدروس.</div></div>';
      wrap.innerHTML = html;
    }

    intro();
  }

  /* ---------------- الإعدادات ---------------- */
  function viewSettings() {
    var s = Store.state.settings;
    var sup = Speech.support();
    var html = '<h1>الإعدادات</h1>' +
      '<div class="card"><h2>الصوت</h2>' +
      '<div class="between" style="margin:8px 0"><div><b>تشغيل تلقائي</b><div class="muted small">يشغّل الجملة أول ما تفتح تمرين الاستماع</div></div>' +
      '<button class="btn sm" id="auto" type="button">' + (s.autoplay ? 'شغال' : 'مقفول') + '</button></div>' +
      '<div class="between" style="margin:8px 0"><div><b>سرعة التشغيل العادي</b><div class="muted small">زر "بطيء" دايمًا بيشغل 0.62×</div></div>' +
      '<div class="row"><input type="range" id="rate" min="0.7" max="1.2" step="0.05" value="' + s.rate + '"><span class="muted small en" id="ratev">' + s.rate.toFixed(2) + '×</span></div></div>' +
      '<div class="between" style="margin:8px 0"><div><b>نوع الصوت (للمتصفح)</b><div class="muted small">الصوت الأساسي من ملفات mp3 جاهزة. ده للاحتياطي بس.</div></div>' +
      '<div class="row"><button class="btn sm" data-voice="female" type="button">' + (s.voice === 'female' ? '✓ ' : '') + 'أنثى</button>' +
      '<button class="btn sm" data-voice="male" type="button">' + (s.voice === 'male' ? '✓ ' : '') + 'ذكر</button></div></div>' +
      '<button class="btn sm" id="test" type="button">جرّب الصوت</button>' +
      '</div>';

    html += '<div class="card"><h2>حالة المايك والتعرف على الكلام</h2><table class="t">' +
      row('ملفات صوت جاهزة', sup.files + ' ملف mp3', sup.files > 0) +
      row('التعرف على الكلام (Speech Recognition)', sup.recognition ? 'مدعوم' : 'مش مدعوم في المتصفح ده', sup.recognition) +
      row('المايك (getUserMedia)', sup.mic ? 'متاح' : 'مش متاح', sup.mic) +
      row('أصوات المتصفح (speechSynthesis)', sup.voices + ' صوت', sup.voices > 0) +
      '</table>' +
      '<p class="muted small" style="margin-top:10px">التعرف على الكلام في Chrome محتاج إنترنت + إن الصفحة تتفتح من <span class="en">localhost</span> مش من الملف مباشرة. ' +
      'لو شغّلت <span class="en">serve.sh</span> وفتحت <span class="en">http://localhost:8000</span> هيشتغل.</p></div>';

    html += '<div class="card"><h2>الشكل</h2><div class="row"><button class="btn sm" id="theme2" type="button">' +
      (s.dark ? 'الوضع النهاري' : 'الوضع الليلي') + '</button></div></div>';

    html += '<div class="card"><h2>عن التطبيق</h2><p class="muted small">' + LESSONS.length + ' درس · ' +
      Object.keys(global.CURRICULUM.units).length + ' وحدة · ' + (global.AUDIO ? Object.keys(global.AUDIO).length : 0) + ' ملف صوت. ' +
      'كل البيانات على جهازك، مفيش حساب ومفيش سيرفر.</p></div>';

    main().innerHTML = html;

    document.getElementById('auto').addEventListener('click', function () {
      Store.setSetting('autoplay', !Store.state.settings.autoplay); viewSettings();
    });
    document.getElementById('rate').addEventListener('input', function (e) {
      document.getElementById('ratev').textContent = Number(e.target.value).toFixed(2) + '×';
      Store.setSetting('rate', Number(e.target.value));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-voice]'), function (b) {
      b.addEventListener('click', function () { Store.setSetting('voice', b.dataset.voice); viewSettings(); });
    });
    document.getElementById('test').addEventListener('click', function () {
      Speech.speak('Hello. This is a test of the audio.', {}).catch(function () { global.App.toast('الصوت مش متاح'); });
    });
    document.getElementById('theme2').addEventListener('click', function () { global.App.toggleTheme(); viewSettings(); });
  }

  function row(a, b, ok) {
    return '<tr><td>' + esc(a) + '</td><td class="en">' + esc(b) + '</td><td><span class="tag ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✓' : '✕') + '</span></td></tr>';
  }

  global.Views = {
    home: viewHome, course: viewCourse, lesson: viewLesson, review: viewReview,
    progress: viewProgress, placement: viewPlacement, settings: viewSettings,
    byId: byId, LESSONS: LESSONS, nextLessonAfter: nextLessonAfter, firstUnfinished: firstUnfinished
  };
})(window);

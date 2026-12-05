/* text.js — تطبيع النصوص، مقارنة الكلمات، وفحص الكتابة (قواعد أساسية بدون إنترنت) */
(function (global) {
  'use strict';

  var CONTRACTIONS = {
    "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not',
    "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "can't": 'can not',
    "cannot": 'can not', "couldn't": 'could not', "won't": 'will not', "wouldn't": 'would not',
    "shouldn't": 'should not', "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not',
    "i'm": 'i am', "i've": 'i have', "i'll": 'i will', "i'd": 'i would',
    "you're": 'you are', "you've": 'you have', "you'll": 'you will', "you'd": 'you would',
    "we're": 'we are', "we've": 'we have', "we'll": 'we will', "we'd": 'we would',
    "they're": 'they are', "they've": 'they have', "they'll": 'they will', "they'd": 'they would',
    "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is',
    "there's": 'there is', "what's": 'what is', "let's": 'let us', "who's": 'who is',
    "he'll": 'he will', "she'll": 'she will', "it'll": 'it will', "he'd": 'he would',
    "she'd": 'she would', "mustn't": 'must not', "needn't": 'need not'
  };

  var MISSPELL = {
    recieve: 'receive', recieved: 'received', seperate: 'separate', definately: 'definitely',
    occured: 'occurred', untill: 'until', wich: 'which', becuase: 'because', becasue: 'because',
    alot: 'a lot', teh: 'the', thier: 'their', freind: 'friend', beleive: 'believe',
    tommorow: 'tomorrow', tomorow: 'tomorrow', diferent: 'different', enviroment: 'environment',
    goverment: 'government', sucess: 'success', succesful: 'successful', writting: 'writing',
    begining: 'beginning', neccessary: 'necessary', accomodate: 'accommodate', arguement: 'argument',
    calender: 'calendar', comittee: 'committee', excercise: 'exercise', explaination: 'explanation',
    grammer: 'grammar', happend: 'happened', intresting: 'interesting', knowlege: 'knowledge',
    langauge: 'language', maintainance: 'maintenance', oppurtunity: 'opportunity',
    posible: 'possible', probaly: 'probably', reccomend: 'recommend', refered: 'referred',
    remeber: 'remember', responsability: 'responsibility', similiar: 'similar',
    succesfully: 'successfully', throught: 'through', usefull: 'useful', wether: 'whether',
    wont: 'will not', cant: 'can not', dont: 'do not', didnt: 'did not', doesnt: 'does not',
    im: 'i am', isnt: 'is not', arent: 'are not', wasnt: 'was not', werent: 'were not',
    couldnt: 'could not', wouldnt: 'would not', shouldnt: 'should not', thats: 'that is',
    ive: 'i have', youre: 'you are', theyre: 'they are', weve: 'we have', lets: 'let us'
  };

  var BASE_VERBS = ['go', 'come', 'make', 'take', 'do', 'have', 'like', 'want', 'need', 'work',
    'live', 'study', 'play', 'speak', 'say', 'know', 'think', 'see', 'get', 'give', 'eat',
    'drink', 'run', 'read', 'write', 'use', 'help', 'start', 'try', 'call', 'ask', 'feel',
    'look', 'seem', 'find', 'tell', 'become', 'leave', 'put', 'mean', 'keep'];

  function stripDiacritics(s) {
    return s.replace(/[\u064B-\u0652]/g, '');
  }

  function normText(s) {
    if (!s) return '';
    var t = String(s).toLowerCase();
    t = t.replace(/[\u2018\u2019\u02BC]/g, "'").replace(/[\u201C\u201D]/g, '"');
    t = t.replace(/[.,!?;:"“”()\[\]{}…]/g, ' ');
    t = t.replace(/\s+/g, ' ').trim();
    return t;
  }

  function expandContractions(s) {
    var t = ' ' + s + ' ';
    Object.keys(CONTRACTIONS).forEach(function (k) {
      var re = new RegExp('(^|[^a-z])' + k.replace(/'/g, "'") + '(?=[^a-z]|$)', 'g');
      t = t.replace(re, function (m, p1) { return p1 + CONTRACTIONS[k]; });
    });
    return t.replace(/\s+/g, ' ').trim();
  }

  function words(s) {
    var t = expandContractions(normText(s));
    if (!t) return [];
    return t.split(' ').filter(Boolean);
  }

  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length, i, j, prev = [], cur = [];
    if (!m) return n;
    if (!n) return m;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur.slice();
    }
    return prev[n];
  }

  function near(a, b) {
    if (!a || !b) return false;
    var d = lev(a, b);
    var lim = a.length <= 3 ? 1 : (a.length <= 6 ? 1 : 2);
    return d > 0 && d <= lim;
  }

  /* LCS على مستوى الكلمات + تصنيف الفروق */
  function diffWords(target, attempt) {
    var T = words(target), A = words(attempt);
    var n = T.length, m = A.length;
    var dp = [];
    var i, j;
    for (i = 0; i <= n; i++) { dp[i] = new Array(m + 1).fill(0); }
    for (i = n - 1; i >= 0; i--) {
      for (j = m - 1; j >= 0; j--) {
        dp[i][j] = T[i] === A[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    var ops = [];
    i = 0; j = 0;
    while (i < n && j < m) {
      if (T[i] === A[j]) { ops.push({ t: 'ok', w: T[i] }); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) { ops.push({ t: 'miss', w: T[i] }); i++; }
      else { ops.push({ t: 'extra', w: A[j] }); j++; }
    }
    while (i < n) { ops.push({ t: 'miss', w: T[i++] }); }
    while (j < m) { ops.push({ t: 'extra', w: A[j++] }); }

    /* دمج miss+extra المتجاورين كـ "قريب" لو الفرق حرفين */
    var merged = [];
    for (var k = 0; k < ops.length; k++) {
      var a = ops[k], b = ops[k + 1];
      if (a.t === 'miss' && b && b.t === 'extra' && near(a.w, b.w)) {
        merged.push({ t: 'near', w: a.w, got: b.w }); k++;
      } else if (a.t === 'extra' && b && b.t === 'miss' && near(a.w, b.w)) {
        merged.push({ t: 'near', w: b.w, got: a.w }); k++;
      } else merged.push(a);
    }

    var okCount = 0, miss = [], extra = [], nearList = [];
    merged.forEach(function (o) {
      if (o.t === 'ok') okCount++;
      else if (o.t === 'miss') miss.push(o.w);
      else if (o.t === 'extra') extra.push(o.w);
      else nearList.push(o);
    });
    var total = Math.max(n, 1);
    var score = Math.max(0, Math.min(1, (okCount - extra.length * 0.5) / total));
    return { ops: merged, ok: okCount, miss: miss, extra: extra, near: nearList, total: n, score: score, target: T.join(' '), attempt: A.join(' ') };
  }

  function diffHtml(d, opts) {
    opts = opts || {};
    var out = [];
    d.ops.forEach(function (o) {
      var w = o.w;
      if (o.t === 'ok') out.push('<span class="w-ok">' + esc(w) + '</span>');
      else if (o.t === 'miss') out.push('<span class="w-miss">' + esc(w) + '</span>');
      else if (o.t === 'extra') out.push('<span class="w-extra">' + esc(w) + '</span>');
      else out.push('<span class="w-near" title="' + esc(o.got) + '">' + esc(o.w) + '</span>');
    });
    return '<div class="word-diff">' + out.join(' ') + '</div>';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- فحص الكتابة ---------- */
  function checkWriting(text, spec) {
    spec = spec || {};
    var findings = [];
    var raw = String(text || '').trim();
    var wordList = raw.split(/\s+/).filter(Boolean);
    var minWords = spec.minWords || 4;

    if (!raw) {
      return { score: 0, findings: [{ level: 'error', msg: 'لسه مفيش كتابة. اكتب جملة واحدة على الأقل.' }] };
    }
    if (wordList.length < minWords) {
      findings.push({ level: 'warn', msg: 'الكتابة قصيرة (' + wordList.length + ' كلمة). الهدف ' + minWords + ' كلمة على الأقل.' });
    }
    if (/^[a-z]/.test(raw)) {
      findings.push({ level: 'error', msg: 'الجملة لازم تبدأ بحرف كبير (capital letter).', fix: raw.charAt(0).toUpperCase() + raw.slice(1) });
    }
    if (/\bi\b/.test(raw)) {
      findings.push({ level: 'error', msg: 'الضمير I دايمًا capital، حتى في وسط الجملة.' });
    }
    if (!/[.!?]$/.test(raw)) {
      findings.push({ level: 'warn', msg: 'ناقص علامة ترقيم في الآخر ( . أو ! أو ? ).' });
    }
    if (/\s{2,}/.test(raw)) {
      findings.push({ level: 'warn', msg: 'في مسافة زيادة بين كلمتين.' });
    }
    if (/\s+[,.;!?]/.test(raw)) {
      findings.push({ level: 'warn', msg: 'في مسافة قبل علامة الترقيم. المسافة بتتحط بعدها مش قبلها.' });
    }

    var low = ' ' + normText(raw) + ' ';
    /* الأخطاء الشائعة في التهجئة */
    wordList.forEach(function (w) {
      var clean = normText(w).replace(/[^a-z']/g, '');
      if (!clean) return;
      if (MISSPELL[clean]) {
        findings.push({ level: 'error', msg: 'تهجئة: "' + clean + '" الصح "' + MISSPELL[clean] + '".' });
      }
    });

    /* a / an */
    var anRe = /\ba\s+([aeiou]\w*)/gi, m;
    while ((m = anRe.exec(raw))) {
      if (!/^u[bcdfghjklmnpqrstvwxyz]/.test(m[1])) {
        findings.push({ level: 'error', msg: '"' + m[0] + '" غلط: قبل حرف متحرك بنستخدم "an".' });
      }
    }
    var aRe = /\ban\s+([bcdfghjklmnpqrstvwxyz]\w*)/gi;
    while ((m = aRe.exec(raw))) {
      if (!/^h(our|onest)/.test(m[1])) {
        findings.push({ level: 'error', msg: '"' + m[0] + '" غلط: قبل حرف ساكن بنستخدم "a".' });
      }
    }

    /* اتفاق الفاعل والفعل */
    var he = '(he|she|it|zeyad|sara|ali|mona)';
    BASE_VERBS.forEach(function (v) {
      var re = new RegExp('\\b' + he + '\\s+' + v + '\\b', 'i');
      if (re.test(raw)) {
        var third = v === 'go' ? 'goes' : v === 'do' ? 'does' : v === 'have' ? 'has' : v.endsWith('y') && !/[aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's';
        findings.push({ level: 'error', msg: 'اتفاق: مع he/she/it الفعل بياخد s → "' + v + '" تبقى "' + third + '".' });
      }
    });
    [['he', 'am'], ['she', 'am'], ['it', 'am'], ['i', 'are'], ['we', 'is'], ['they', 'is'], ['you', 'is']].forEach(function (p) {
      if (new RegExp('\\b' + p[0] + '\\s+' + p[1] + '\\b', 'i').test(raw)) {
        findings.push({ level: 'error', msg: 'الفعل الغلط: "' + p[0] + ' ' + p[1] + '".' });
      }
    });
    [['he', "don't"], ['she', "don't"], ['it', "don't"]].forEach(function (p) {
      if (new RegExp('\\b' + p[0] + '\\s+' + p[1] + '\\b', 'i').test(raw)) {
        findings.push({ level: 'error', msg: 'مع he/she/it بنقول "doesn\'t" مش "don\'t".' });
      }
    });
    if (/\b(they|we|you)\s+was\b/i.test(raw)) {
      findings.push({ level: 'error', msg: 'مع they/we/you بنقول "were" مش "was".' });
    }
    if (/\b(i|he|she|it)\s+were\b/i.test(raw)) {
      findings.push({ level: 'error', msg: 'مع I/he/she/it بنقول "was" مش "were".' });
    }
    if (/\b(a|an)\s+[a-z]+s\b/i.test(raw)) {
      findings.push({ level: 'warn', msg: 'بعد a/an الاسم بيبقى مفرد (من غير s).' });
    }
    if (/\b(the\s+the|a\s+a|is\s+is|to\s+to)\b/i.test(raw)) {
      findings.push({ level: 'error', msg: 'في كلمة متكررة مرتين.' });
    }
    if (/\b(will|can|must|should)\s+to\b/i.test(raw)) {
      findings.push({ level: 'error', msg: 'بعد will/can/must/should الفعل بييجي من غير to.' });
    }
    if (/\b(more|most)\s+\w+er\b/i.test(raw)) {
      findings.push({ level: 'warn', msg: 'متجمعش بين more واللاحقة er في نفس الصفة.' });
    }

    /* الكلمات المطلوبة */
    var need = spec.must || [];
    var missing = need.filter(function (w) {
      return (' ' + low + ' ').indexOf(' ' + normText(w) + ' ') === -1;
    });
    if (missing.length) {
      findings.push({ level: 'warn', msg: 'المطلوب تستخدم: ' + missing.map(function (w) { return '"' + w + '"'; }).join('، ') });
    }

    var errors = findings.filter(function (f) { return f.level === 'error'; }).length;
    var warns = findings.filter(function (f) { return f.level === 'warn'; }).length;
    var score = Math.max(0, 1 - errors * 0.22 - warns * 0.08);
    return {
      score: score,
      findings: findings,
      words: wordList.length,
      diff: spec.sample ? diffWords(spec.sample, raw) : null
    };
  }

  /* تشابه جملة منطوقة (0..1) */
  function speechScore(target, heard) {
    if (!heard) return { score: 0, d: diffWords(target, '') };
    var d = diffWords(target, heard);
    return { score: d.score, d: d };
  }

  /* يعزل النص اللاتيني جوه الجمل العربية عشان الترتيب يبقى مظبوط */
  function isolate(html) {
    return String(html == null ? '' : html).replace(/(<[^>]*>)|([^<]+)/g, function (m, tag, text) {
      if (tag) return tag;
      return text.replace(/[A-Za-z0-9][A-Za-z0-9'\u2019\-]*(?:[ \u00A0]+[A-Za-z0-9][A-Za-z0-9'\u2019\-]*)*[.!?]?(?=[\s\u060C\u061B]|$)/g, function (run) {
        return '<bdi dir="ltr">' + run + '</bdi>';
      });
    });
  }

  global.Txt = {
    normText: normText, words: words, diffWords: diffWords, diffHtml: diffHtml,
    lev: lev, near: near, esc: esc, checkWriting: checkWriting, speechScore: speechScore,
    expandContractions: expandContractions, stripDiacritics: stripDiacritics, isolate: isolate
  };
})(window);

/* A1 · الوحدة 3 — الماضي والمستقبل (دروس 9-11) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'a1-09', level: 'A1', unit: 'u3',
  title: 'Past simple: regular verbs',
  titleAr: 'الماضي البسيط: الأفعال المنتظمة',
  goalAr: 'تحكي حاجة حصلت امبارح أو الأسبوع اللي فات بجمل ماضي صح.',
  explain: [
    'الماضي البسيط لأي حاجة خلصت: <b>I worked late yesterday.</b> الأفعال المنتظمة بتاخد <b>ed</b>: work → <b>worked</b>, start → <b>started</b>, finish → <b>finished</b>.',
    'إضافة ed ليها قواعد صغيرة: فعل آخره <b>e</b> بياخد d بس (live → lived)، فعل آخره ساكن + y بيقلب لـ ied (study → studied)، وفعل قصير آخره ساكن بنضاعف الحرف (stop → stopped).',
    'النفي والسؤال بـ <b>did</b>، والفعل بيرجع لأصله: <b>I didn\'t work yesterday.</b> · <b>Did you work yesterday?</b> مش <b>didn\'t worked</b>. الـ ed بتختفي مع did.',
    'كلمات بتقولك إن الجملة ماضي: <b>yesterday, last week, last month, two days ago, in 2020</b>. لو لقيت واحدة منهم، الفعل لازم ماضي.'
  ],
  grammar: [
    { p: 'الماضي البسيط (منتظم)', f: 'فعل + ed | didn\'t + فعل | Did + S + فعل؟', ex: ['I worked from home yesterday.', 'She didn\'t call me.', 'Did you finish the report?'] }
  ],
  vocab: [
    { w: 'yesterday', ar: 'امبارح', pos: 'adverb', ex: 'I worked late yesterday.' },
    { w: 'last week', ar: 'الأسبوع اللي فات', pos: 'phrase', ex: 'We finished the project last week.' },
    { w: 'ago', ar: 'قبل (مدة)', pos: 'adverb', ex: 'She called two hours ago.' },
    { w: 'finish', ar: 'يخلّص', pos: 'verb', ex: 'I finished the report at six.' },
    { w: 'call', ar: 'يتصل', pos: 'verb', ex: 'He called me yesterday.' },
    { w: 'visit', ar: 'يزور', pos: 'verb', ex: 'We visited my parents last week.' },
    { w: 'start', ar: 'يبدأ', pos: 'verb', ex: 'The meeting started at nine.' },
    { w: 'wait', ar: 'يستنى', pos: 'verb', ex: 'I waited for thirty minutes.' },
    { w: 'decide', ar: 'يقرر', pos: 'verb', ex: 'We decided to change the plan.' },
    { w: 'report', ar: 'تقرير', pos: 'noun', ex: 'I sent the report yesterday.' }
  ],
  listen: [
    { t: 'I finished the report yesterday.', q: 'When did the speaker finish?', o: ['Today', 'Yesterday', 'Last week'], a: 1 },
    { t: 'She called me two hours ago.', q: 'When did she call?', o: ['Two hours ago', 'Two days ago', 'Yesterday'], a: 0 },
    { t: 'We did not visit our parents last week.', q: 'Did they visit their parents?', o: ['Yes', 'No', 'They will'], a: 1 },
    { t: 'The meeting started at nine and finished at eleven.', q: 'How long was the meeting?', o: ['One hour', 'Two hours', 'Three hours'], a: 1 }
  ],
  read: {
    title: 'A long day',
    text: 'Yesterday was a difficult day. I started work at eight o\'clock because we had a problem with the server. I called three people, but nobody answered. I waited for twenty minutes, then I decided to check the logs myself. I found the problem at ten o\'clock. I fixed it and I finished the report at twelve. I did not have lunch. In the evening my manager called me and said, "Thank you. You worked hard today." I was very tired, but I was happy.',
    qs: [
      { q: 'Why did the writer start work early?', o: ['A server problem', 'A meeting', 'A call'], a: 0, why: 'because we had a problem with the server.' },
      { q: 'How long did the writer wait?', o: ['10 minutes', '20 minutes', '30 minutes'], a: 1, why: 'I waited for twenty minutes.' },
      { q: 'Did the writer have lunch?', o: ['Yes', 'No', 'At twelve'], a: 1, why: 'I did not have lunch.' },
      { q: 'How did the writer feel at the end?', o: ['Tired but happy', 'Angry', 'Bored'], a: 0, why: 'I was very tired, but I was happy.' }
    ]
  },
  speak: ['I finished the report yesterday.', 'She didn\'t call me.', 'Did you start the meeting?'],
  write: [{
    task: 'اكتب 4 جمل عن يوم امبارح: حاجة عملتها، حاجة خلصتها، حاجة مجتش، وإنت كنت حاسس بإيه. استخدم ماضي منتظم.',
    must: ['yesterday'], minWords: 14,
    sample: 'Yesterday I started work at nine. I finished two tasks. I did not call the client. I was tired but happy.'
  }],
  dictate: ['I finished the report yesterday.', 'She called me two hours ago.', 'We did not start the meeting.'],
  recall: [
    { ar: 'خلصت التقرير امبارح.', en: 'I finished the report yesterday.' },
    { ar: 'هي اتصلت بي من ساعتين.', en: 'She called me two hours ago.' },
    { ar: 'إحنا ما بدأناش الاجتماع.', en: 'We did not start the meeting.' }
  ]
});

window.LESSONS.push({
  id: 'a1-10', level: 'A1', unit: 'u3',
  title: 'Past simple: irregular verbs and was/were',
  titleAr: 'الماضي الشاذ و was / were',
  goalAr: 'تحكي عن مواقف بفعل كان وأفعال شاذة زي went و saw و had من غير ما تحتاج تفكير.',
  explain: [
    'أفعال كتير مش بتاخد ed، ليها شكل خاص في الماضي. أشهرها: <b>go → went</b>، <b>see → saw</b>، <b>have → had</b>، <b>do → did</b>، <b>make → made</b>، <b>take → took</b>، <b>come → came</b>، <b>say → said</b>، <b>get → got</b>، <b>give → gave</b>، <b>find → found</b>، <b>write → wrote</b>، <b>buy → bought</b>، <b>think → thought</b>.',
    'الجدول لازم يتحفظ بالتكرار مش بالحفظ الأعمى. الحل إنك تسمعهم في جمل وتكتبهم من ودنك، وده اللي بنعمله في الإملاء والتسميع.',
    '<b>was / were</b> هو ماضي to be: <b>I was · you were · he/she/it was · we/they were</b>. بنستخدمه للوصف والحالة: <b>I was tired. She was at home. They were late.</b>',
    'في النفي بنستخدم <b>didn\'t + الفعل الأصلي</b> حتى مع الشواذ: <b>I didn\'t go</b> (مش didn\'t went). و<b>wasn\'t / weren\'t</b> لـ to be: <b>He wasn\'t there.</b> · <b>They weren\'t ready.</b>'
  ],
  grammar: [
    { p: 'أشهر الأفعال الشاذة', f: 'go→went · have→had · see→saw · take→took · make→made', ex: ['I went to Alexandria last week.', 'She had a long day.', 'We saw the report.'] },
    { p: 'was / were', f: 'I/he/she/it + was · you/we/they + were', ex: ['I was at home.', 'They were late.'] }
  ],
  vocab: [
    { w: 'went', ar: 'راح (ماضي go)', pos: 'verb', ex: 'I went to the office early.' },
    { w: 'had', ar: 'كان عنده / أكل (ماضي have)', pos: 'verb', ex: 'We had a long meeting.' },
    { w: 'saw', ar: 'شاف (ماضي see)', pos: 'verb', ex: 'I saw the error in the log.' },
    { w: 'made', ar: 'عمل (ماضي make)', pos: 'verb', ex: 'She made a good plan.' },
    { w: 'bought', ar: 'اشترى (ماضي buy)', pos: 'verb', ex: 'I bought a new laptop.' },
    { w: 'thought', ar: 'افتكر (ماضي think)', pos: 'verb', ex: 'I thought it was easy.' },
    { w: 'found', ar: 'لقى (ماضي find)', pos: 'verb', ex: 'We found the problem.' },
    { w: 'told', ar: 'قال لـ (ماضي tell)', pos: 'verb', ex: 'He told me the news.' },
    { w: 'wrote', ar: 'كتب (ماضي write)', pos: 'verb', ex: 'She wrote a long email.' },
    { w: 'tired', ar: 'تعبان', pos: 'adjective', ex: 'I was very tired.' }
  ],
  listen: [
    { t: 'I went to Alexandria last week.', q: 'Where did the speaker go?', o: ['Cairo', 'Alexandria', 'Giza'], a: 1 },
    { t: 'We had a long meeting yesterday.', q: 'What did they have?', o: ['A long meeting', 'A short call', 'A holiday'], a: 0 },
    { t: 'She was not at home last night.', q: 'Where was she?', o: ['At home', 'Not at home', 'At work'], a: 1 },
    { t: 'I bought a new laptop and I wrote the report on it.', q: 'What did the speaker buy?', o: ['A phone', 'A laptop', 'A desk'], a: 1 }
  ],
  read: {
    title: 'The weekend trip',
    text: 'Last Friday my friend and I went to Alexandria. We left Cairo at seven in the morning and we arrived at ten. The weather was good, and the sea was beautiful. We had lunch in a small restaurant near the sea. I bought a book from an old shop, and my friend bought a hat. In the afternoon we saw an old castle. It was very big. We were tired in the evening, so we did not go out. We went back to Cairo on Saturday night.',
    qs: [
      { q: 'When did they leave Cairo?', o: ['At seven', 'At ten', 'At noon'], a: 0, why: 'We left Cairo at seven in the morning.' },
      { q: 'How was the weather?', o: ['Good', 'Bad', 'Cold'], a: 0, why: 'The weather was good.' },
      { q: 'What did the writer buy?', o: ['A hat', 'A book', 'A phone'], a: 1, why: 'I bought a book from an old shop.' },
      { q: 'Why did they not go out in the evening?', o: ['They were tired', 'It was raining', 'They had no money'], a: 0, why: 'We were tired in the evening, so we did not go out.' }
    ]
  },
  speak: ['I went to the office early.', 'We had a long meeting.', 'I was tired yesterday.'],
  write: [{
    task: 'اكتب 4 جمل عن يوم أو رحلة فاتت: فين رحت، عملت إيه، شفت إيه، وكنت حاسس بإيه. استخدم فعل شاذ واحد على الأقل و was/were.',
    must: ['went'], minWords: 14,
    sample: 'Last week I went to Alexandria. I saw the sea and I had lunch in a small restaurant. I was very happy.'
  }],
  dictate: ['I went to Alexandria last week.', 'We had a long meeting.', 'She was not at home.'],
  recall: [
    { ar: 'رحت إسكندرية الأسبوع اللي فات.', en: 'I went to Alexandria last week.' },
    { ar: 'كان عندنا اجتماع طويل امبارح.', en: 'We had a long meeting yesterday.' },
    { ar: 'اشتريت لابتوب جديد.', en: 'I bought a new laptop.' }
  ]
});

window.LESSONS.push({
  id: 'a1-11', level: 'A1', unit: 'u3',
  title: 'Future: going to and will',
  titleAr: 'المستقبل: going to و will',
  goalAr: 'تقول خططك للفترة الجاية، وتوعد بحاجة، وتدي رأي سريع عن المستقبل.',
  explain: [
    '<b>going to</b> للخطة اللي قررت فيها قبل ما تتكلم: <b>I\'m going to study tonight.</b> · <b>We\'re going to change the server next week.</b> الشكل: am/is/are + going to + الفعل الأصلي.',
    '<b>will</b> للقرار اللحظي والوعد والتوقع: <b>I\'ll call you.</b> · <b>I\'ll help you with that.</b> · <b>It will rain tomorrow.</b> الاختصار <b>\'ll</b> هو اللي بتسمعه في الكلام أكتر من will.',
    'الفرق العملي: لو في خطة وتفكير مسبق استخدم going to، ولو بتقرر وإنت بتتكلم استخدم will. الاثنين مفهومين، بس الدقة دي بتفرق في الشغل والانترفيو.',
    'النفي والسؤال: <b>I\'m not going to work tomorrow.</b> · <b>Are you going to join the meeting?</b> · <b>I won\'t be late.</b> · <b>Will you send the report?</b> و<b>won\'t</b> = will not.'
  ],
  grammar: [
    { p: 'المستقبل', f: 'am/is/are + going to + فعل  |  will + فعل', ex: ['I am going to start a course.', 'I will call you later.', 'Are you going to come?'] }
  ],
  vocab: [
    { w: 'tomorrow', ar: 'بكرة', pos: 'adverb', ex: 'I will call you tomorrow.' },
    { w: 'next week', ar: 'الأسبوع الجاي', pos: 'phrase', ex: 'We are going to travel next week.' },
    { w: 'plan', ar: 'خطة / يخطط', pos: 'noun', ex: 'What is your plan for the weekend?' },
    { w: 'soon', ar: 'قريب', pos: 'adverb', ex: 'The meeting will start soon.' },
    { w: 'promise', ar: 'يوعد', pos: 'verb', ex: 'I promise I will send it today.' },
    { w: 'probably', ar: 'غالباً', pos: 'adverb', ex: 'He will probably be late.' },
    { w: 'maybe', ar: 'يمكن', pos: 'adverb', ex: 'Maybe we will change the plan.' },
    { w: 'travel', ar: 'يسافر', pos: 'verb', ex: 'I am going to travel in July.' },
    { w: 'join', ar: 'ينضم / يحضر', pos: 'verb', ex: 'Are you going to join the call?' },
    { w: 'later', ar: 'بعدين', pos: 'adverb', ex: 'I will finish it later.' }
  ],
  listen: [
    { t: 'I am going to study English tonight.', q: 'What is the plan?', o: ['Study English', 'Watch a film', 'Work late'], a: 0 },
    { t: 'I will call you tomorrow morning.', q: 'When will the speaker call?', o: ['Tonight', 'Tomorrow morning', 'Next week'], a: 1 },
    { t: 'We are not going to travel this month.', q: 'Are they going to travel?', o: ['Yes', 'No', 'Maybe'], a: 1 },
    { t: 'The meeting will probably start late.', q: 'When will the meeting start?', o: ['On time', 'Probably late', 'Tomorrow'], a: 1 }
  ],
  read: {
    title: 'Plans for next month',
    text: 'Next month is going to be busy. I am going to start a new English course on the first of the month. I am going to study for thirty minutes every evening, and I am going to practise speaking with a friend on the weekend. My manager will give me a new project, and I will probably travel to Dubai for three days. I am not going to take my laptop on the trip, because I want to rest. I promise I will send you some photos.',
    qs: [
      { q: 'When does the English course start?', o: ['On the first of the month', 'Next week', 'In two months'], a: 0, why: 'I am going to start a new English course on the first of the month.' },
      { q: 'How long will he study every evening?', o: ['15 minutes', '30 minutes', 'One hour'], a: 1, why: 'I am going to study for thirty minutes every evening.' },
      { q: 'Why is he not going to take his laptop?', o: ['He wants to rest', 'It is broken', 'The trip is short'], a: 0, why: 'because I want to rest.' },
      { q: 'What does he promise?', o: ['To call', 'To send photos', 'To come back early'], a: 1, why: 'I promise I will send you some photos.' }
    ]
  },
  speak: ['I am going to study English tonight.', 'I will call you tomorrow.', 'Are you going to join the meeting?'],
  write: [{
    task: 'اكتب 4 جمل عن خططك الأسبوع الجاي: حاجتين بـ going to، وحاجتين بـ will (وعد وتوقع).',
    must: ['going to', 'will'], minWords: 16,
    sample: 'I am going to start a new course next week. I am going to study every evening. I will call my manager tomorrow. It will probably be a busy week.'
  }],
  dictate: ['I am going to study tonight.', 'I will call you tomorrow.', 'We are not going to travel this month.'],
  recall: [
    { ar: 'هذاكر إنجليزي النهاردة بالليل.', en: 'I am going to study English tonight.' },
    { ar: 'هتصل بيك بكرة.', en: 'I will call you tomorrow.' },
    { ar: 'إحنا مش مسافرين الشهر ده.', en: 'We are not going to travel this month.' }
  ]
});

/* B1 · الوحدة 10 — الشغل الحقيقي (دروس 37-40) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'b1-37', level: 'B1', unit: 'u10',
  title: 'Linking words and writing an opinion',
  titleAr: 'أدوات الربط وكتابة رأي',
  goalAr: 'تكتب فقرة رأي منظمة، وتربط الجمل بأدوات صح بدل and و but كل مرة.',
  explain: [
    'الربط بيدي شكل للكلام: <b>because</b> سبب، <b>so</b> نتيجة، <b>however</b> لكن (بداية جملة)، <b>although</b> رغم إن، <b>therefore</b> لذلك، <b>for example</b> مثال، <b>in addition</b> بالإضافة.',
    'خد بالك من الفروق: <b>although + جملة كاملة</b>، لكن <b>despite + اسم أو ing</b>. <b>Although it was expensive, we bought it.</b> · <b>Despite the price, we bought it.</b>',
    'شكل فقرة الرأي: جملة افتتاحية بالرأي، سببين أو مثالين، ثم خاتمة. <b>In my opinion, remote work is better for engineers. First, it saves time. Second, it helps concentration. However, it can be difficult for new employees. In conclusion, it works well for experienced teams.</b>',
    'في الكتابة الرسمية متستخدمش الاختصارات (don\'t → do not) ومتستخدمش <b>etc.</b> كتير، وكل فقرة فكرة واحدة. والحاجات دي بتفرق في أي تقرير أو إيميل مهم.'
  ],
  grammar: [
    { p: 'الربط', f: 'سبب: because / since | نتيجة: so / therefore | تناقض: although / however / despite', ex: ['It failed because the disk was full.', 'Although it is cheap, it is slow.', 'However, the plan worked.'] }
  ],
  vocab: [
    { w: 'however', ar: 'لكن / مع ذلك', pos: 'adverb', ex: 'However, the plan did not work.' },
    { w: 'although', ar: 'رغم إن', pos: 'conjunction', ex: 'Although it was late, we finished.' },
    { w: 'therefore', ar: 'لذلك', pos: 'adverb', ex: 'The disk was full; therefore, the copy failed.' },
    { w: 'in addition', ar: 'بالإضافة', pos: 'phrase', ex: 'In addition, we need more tests.' },
    { w: 'for example', ar: 'مثلاً', pos: 'phrase', ex: 'For example, we could use a queue.' },
    { w: 'in conclusion', ar: 'في الختام', pos: 'phrase', ex: 'In conclusion, the project was a success.' },
    { w: 'despite', ar: 'رغم', pos: 'preposition', ex: 'Despite the delay, we delivered.' },
    { w: 'opinion', ar: 'رأي', pos: 'noun', ex: 'In my opinion, we should wait.' },
    { w: 'advantage', ar: 'ميزة', pos: 'noun', ex: 'One advantage is the low cost.' },
    { w: 'disadvantage', ar: 'عيب', pos: 'noun', ex: 'The main disadvantage is the speed.' }
  ],
  listen: [
    { t: 'Although the tool is free, it is very slow.', q: 'What is the problem with the tool?', o: ['It is slow', 'It is expensive', 'It is new'], a: 0 },
    { t: 'The disk was full. Therefore, the copy failed.', q: 'Why did the copy fail?', o: ['The disk was full', 'The network was down', 'The file was big'], a: 0 },
    { t: 'In my opinion, remote work is better for engineers.', q: 'What is the opinion?', o: ['Remote work is better', 'Office work is better', 'Both are equal'], a: 0 },
    { t: 'In addition to the tests, we need a backup plan.', q: 'What else do they need?', o: ['A backup plan', 'More tests', 'A new team'], a: 0 }
  ],
  read: {
    title: 'Should we work from home?',
    text: 'In my opinion, working from home is good for experienced engineers, but it is difficult for new employees. First, remote work saves time, because people do not travel every day. Second, it helps concentration, especially for tasks that need deep thinking. However, new employees need to ask questions, and it is easier to ask when the team is in the same room. In addition, some people feel lonely at home. Therefore, I think the best solution is a mix: three days at home and two days in the office. In conclusion, the question is not home or office, but how we work together.',
    qs: [
      { q: 'What is the writer\'s opinion?', o: ['Remote work is good for experienced engineers', 'Remote work is bad for everyone', 'Office work is always better'], a: 0, why: 'working from home is good for experienced engineers, but it is difficult for new employees.' },
      { q: 'What is the first advantage?', o: ['It saves time', 'It is cheaper', 'It is faster'], a: 0, why: 'remote work saves time.' },
      { q: 'Why is it difficult for new employees?', o: ['They need to ask questions', 'They have no laptop', 'They live far away'], a: 0, why: 'new employees need to ask questions.' },
      { q: 'What is the writer\'s solution?', o: ['A mix of home and office', 'Only office work', 'Only home work'], a: 0, why: 'the best solution is a mix: three days at home and two days in the office.' }
    ]
  },
  speak: ['In my opinion, working from home is good for engineers.', 'Although it is expensive, it is reliable.', 'Therefore, we need more tests.'],
  write: [{
    task: 'اكتب فقرة رأي من 5 جمل: رأيك، سببين (First / Second)، تناقض بـ However، وخاتمة بـ In conclusion.',
    must: ['in my opinion', 'however'], minWords: 30,
    sample: 'In my opinion, every engineer should learn English. First, most documentation is in English. Second, it helps you work with international teams. However, it takes time and practice. In conclusion, English is not optional for a technical career.'
  }],
  dictate: ['Although the tool is free, it is very slow.', 'The disk was full, therefore the copy failed.', 'In my opinion, remote work is better.'],
  recall: [
    { ar: 'رغم إن الأداة مجانية، هي بطيئة جداً.', en: 'Although the tool is free, it is very slow.' },
    { ar: 'الديسك كان مليان، فالنقل فشل.', en: 'The disk was full, therefore the copy failed.' },
    { ar: 'في رأيي، الشغل من البيت أحسن.', en: 'In my opinion, remote work is better.' }
  ]
});

window.LESSONS.push({
  id: 'b1-38', level: 'B1', unit: 'u10',
  title: 'Meetings and presentations',
  titleAr: 'الاجتماعات والعروض',
  goalAr: 'تشارك في اجتماع بالإنجليزي: تفتح نقطة، تسأل، تعترض، وتقدم عرض قصير.',
  explain: [
    'افتتاح الاجتماع: <b>Thanks for joining. Today we need to decide...</b> · <b>The purpose of this meeting is to...</b> · <b>Let\'s start with the first point.</b> ودي الجمل اللي بتخليك مسيطر على الوقت.',
    'المشاركة: <b>Can I add something?</b> · <b>I have a question about...</b> · <b>Could you explain that in more detail?</b> ولو محتاج توضيح: <b>Sorry, I did not follow. Do you mean that...?</b>',
    'العرض: <b>Today I will talk about three things.</b> · <b>First... Second... Finally...</b> · <b>As you can see on this slide...</b> · <b>To summarise...</b> · <b>Any questions?</b> الرقم 3 في العرض مش صدفة، الترتيب بيسهّل المتابعة.',
    'الاعتراض بأدب: <b>I understand your point, but I am concerned about...</b> · <b>That could be a problem because...</b> والقرار: <b>So, to confirm, we agreed to...</b> ده أهم سطر في أي اجتماع، لأنه بيمنع سوء الفهم.'
  ],
  grammar: [
    { p: 'افتتاح وتلخيص', f: 'The purpose of this meeting is to + فعل | To summarise, we agreed to + فعل', ex: ['The purpose of this meeting is to choose a tool.', 'To summarise, we agreed to test it first.'] }
  ],
  vocab: [
    { w: 'agenda', ar: 'جدول الأعمال', pos: 'noun', ex: 'The agenda has three points.' },
    { w: 'point', ar: 'نقطة', pos: 'noun', ex: 'Let us start with the first point.' },
    { w: 'summarise', ar: 'يلخّص', pos: 'verb', ex: 'To summarise, we need two more days.' },
    { w: 'slide', ar: 'شريحة عرض', pos: 'noun', ex: 'As you can see on this slide...' },
    { w: 'concern', ar: 'قلق / اعتراض', pos: 'noun', ex: 'I have one concern about the timeline.' },
    { w: 'clarify', ar: 'يوضح', pos: 'verb', ex: 'Can you clarify the last point?' },
    { w: 'decision', ar: 'قرار', pos: 'noun', ex: 'We need a decision today.' },
    { w: 'action item', ar: 'مهمة تنفيذية', pos: 'noun', ex: 'The action item is on me.' },
    { w: 'follow up', ar: 'يتابع', pos: 'phrase', ex: 'I will follow up with the client.' },
    { w: 'deadline', ar: 'موعد نهائي', pos: 'noun', ex: 'The deadline is next Thursday.' }
  ],
  listen: [
    { t: 'The purpose of this meeting is to choose a new tool.', q: 'What is the meeting about?', o: ['Choosing a tool', 'Hiring people', 'A holiday plan'], a: 0 },
    { t: 'Sorry, I did not follow. Do you mean the old server?', q: 'What does the person want?', o: ['Clarification', 'A new server', 'A break'], a: 0 },
    { t: 'To summarise, we agreed to test it for two weeks.', q: 'What did they agree?', o: ['To test for two weeks', 'To buy it now', 'To stop the project'], a: 0 },
    { t: 'I understand your point, but I am concerned about the deadline.', q: 'What is the concern?', o: ['The deadline', 'The price', 'The team size'], a: 0 }
  ],
  read: {
    title: 'A short project meeting',
    text: 'Manager: Thanks for joining. The purpose of this meeting is to decide the release date. We have three points on the agenda: the tests, the documentation and the client. Developer: Can I add something? The tests are not finished. We need two more days. Manager: I understand your point, but the client is waiting. Could we release without the last tests? Developer: That is possible, but it is a risk. I suggest releasing on Thursday and finishing the tests on Wednesday. Manager: That sounds reasonable. To summarise, we agreed to release on Thursday, and you will finish the tests by Wednesday. Developer: Correct. I will send a short update on Tuesday.',
    qs: [
      { q: 'What is the meeting about?', o: ['The release date', 'A new hire', 'The office'], a: 0, why: 'The purpose of this meeting is to decide the release date.' },
      { q: 'Why do they need two more days?', o: ['The tests are not finished', 'The client is away', 'The server is down'], a: 0, why: 'The tests are not finished. We need two more days.' },
      { q: 'What did they agree?', o: ['Release on Thursday', 'Release today', 'Wait two weeks'], a: 0, why: 'we agreed to release on Thursday.' },
      { q: 'What will the developer do on Tuesday?', o: ['Send a short update', 'Finish the tests', 'Call the client'], a: 0, why: 'I will send a short update on Tuesday.' }
    ]
  },
  speak: ['The purpose of this meeting is to choose a tool.', 'Can I add something?', 'To summarise, we agreed to test it first.'],
  write: [{
    task: 'اكتب 5 جمل لاجتماع قصير: افتتاح، نقطة، اعتراض مؤدب، اقتراح، وتلخيص القرار.',
    must: ['the purpose of this meeting', 'to summarise'], minWords: 28,
    sample: 'The purpose of this meeting is to choose the release date. The tests are not finished. I understand your point, but I am concerned about the risk. I suggest we release on Thursday. To summarise, we agreed to release on Thursday.'
  }],
  dictate: ['The purpose of this meeting is to choose a tool.', 'Can I add something?', 'To summarise, we agreed to test it first.'],
  recall: [
    { ar: 'هدف الاجتماع إننا نختار أداة.', en: 'The purpose of this meeting is to choose a tool.' },
    { ar: 'ممكن أضيف حاجة؟', en: 'Can I add something?' },
    { ar: 'خلاصة القول، اتفقنا نختبره الأول.', en: 'To summarise, we agreed to test it first.' }
  ]
});

window.LESSONS.push({
  id: 'b1-39', level: 'B1', unit: 'u10',
  title: 'Explaining technical work in English',
  titleAr: 'شرح شغلك التقني بالإنجليزي',
  goalAr: 'تشرح نظام أو مشكلة تقنية لحد مش تقني، وتوصف خطوات التشخيص بترتيب.',
  explain: [
    'لما تشرح نظام، ابدأ بالصورة الكبيرة قبل التفاصيل: <b>We have three services: a web app, an API and a database. The web app talks to the API, and the API talks to the database.</b> الجملة دي بتخلي أي حد يفهم الباقي.',
    'وصف المشكلة بترتيب: <b>First, the response time increased. Then, we saw errors in the logs. After that, we checked the database.</b> الترتيب هو اللي بيخلي الشرح مقنع، مش الكلمات الصعبة.',
    'مصطلحات بتستخدمها صح: <b>deploy</b> ينشر، <b>roll back</b> يرجّع نسخة قديمة، <b>downtime</b> وقت توقف، <b>latency</b> تأخير الاستجابة، <b>throughput</b> كمية المعالجة، <b>bottleneck</b> عنق الزجاجة، <b>scale</b> يوسّع، <b>incident</b> حادثة.',
    'لو حد مش تقني، ابعد عن الاختصارات: <b>Instead of "the pod was OOMKilled", say "the application used all the memory and the system stopped it".</b> ودي مهارة بتفرق في الشغل مع العميل والإدارة.'
  ],
  grammar: [
    { p: 'وصف خطوات', f: 'First... Then... After that... Finally...', ex: ['First we checked the logs. Then we restarted the service.'] }
  ],
  vocab: [
    { w: 'deploy', ar: 'ينشر', pos: 'verb', ex: 'We deploy every Tuesday.' },
    { w: 'roll back', ar: 'يرجّع النسخة القديمة', pos: 'phrase', ex: 'We had to roll back to the old version.' },
    { w: 'downtime', ar: 'وقت توقف الخدمة', pos: 'noun', ex: 'The downtime was ten minutes.' },
    { w: 'latency', ar: 'تأخير الاستجابة', pos: 'noun', ex: 'The latency increased after the update.' },
    { w: 'bottleneck', ar: 'عنق الزجاجة', pos: 'noun', ex: 'The database was the bottleneck.' },
    { w: 'scale', ar: 'يوسّع', pos: 'verb', ex: 'We scaled the service to four instances.' },
    { w: 'incident', ar: 'حادثة / عطل', pos: 'noun', ex: 'The incident lasted twenty minutes.' },
    { w: 'logs', ar: 'سجلات', pos: 'noun', ex: 'The logs showed an error at two.' },
    { w: 'root cause', ar: 'السبب الجذري', pos: 'noun', ex: 'The root cause was a full disk.' },
    { w: 'monitor', ar: 'يراقب', pos: 'verb', ex: 'We monitor the service every minute.' }
  ],
  listen: [
    { t: 'The root cause was a full disk. We cleaned it and the service came back.', q: 'What was the root cause?', o: ['A full disk', 'A network problem', 'A memory leak'], a: 0 },
    { t: 'We deployed on Tuesday, but we had to roll back after ten minutes.', q: 'What happened after the deployment?', o: ['They rolled back', 'They scaled up', 'They stopped the project'], a: 0 },
    { t: 'The latency increased because the database was the bottleneck.', q: 'What was the bottleneck?', o: ['The database', 'The network', 'The frontend'], a: 0 },
    { t: 'We monitor the service every minute, so we see problems early.', q: 'How often do they monitor?', o: ['Every minute', 'Every hour', 'Every day'], a: 0 }
  ],
  read: {
    title: 'Incident report',
    text: 'On Monday at 14:05 the response time of our API increased from 200 milliseconds to four seconds. Users started to see errors. First, we checked the logs and found many database timeouts. Then we looked at the database server, and the CPU was at one hundred percent. The root cause was a slow query that ran every minute and scanned a large table. We added an index to the table, and the response time went back to normal at 14:40. The total downtime was twenty minutes. After the incident, we added an alert for slow queries and we documented the process.',
    qs: [
      { q: 'When did the response time increase?', o: ['At 14:05', 'At 14:40', 'At 2:00'], a: 0, why: 'On Monday at 14:05 the response time of our API increased.' },
      { q: 'What was the root cause?', o: ['A slow query', 'A network problem', 'A full disk'], a: 0, why: 'The root cause was a slow query that ran every minute.' },
      { q: 'How was it fixed?', o: ['They added an index', 'They restarted the server', 'They rolled back'], a: 0, why: 'We added an index to the table.' },
      { q: 'How long was the downtime?', o: ['Twenty minutes', 'Ten minutes', 'One hour'], a: 0, why: 'The total downtime was twenty minutes.' }
    ]
  },
  speak: ['The root cause was a slow query.', 'We had to roll back to the old version.', 'First we checked the logs, then we restarted the service.'],
  write: [{
    task: 'اكتب تقرير عطل قصير في 5 جمل: إيه حصل، إمتى، إيه السبب، إيه اللي عملته، وإيه اللي هتعمله عشان ميتكررش.',
    must: ['root cause', 'after'], minWords: 28,
    sample: 'On Monday at 14:05 the API became very slow. First we checked the logs, then we looked at the database. The root cause was a slow query. We added an index and the service came back at 14:40. After the incident, we added an alert.'
  }],
  dictate: ['The root cause was a slow query.', 'We had to roll back to the old version.', 'The downtime was twenty minutes.'],
  recall: [
    { ar: 'السبب الجذري كان كويري بطيء.', en: 'The root cause was a slow query.' },
    { ar: 'اضطرينا نرجّع النسخة القديمة.', en: 'We had to roll back to the old version.' },
    { ar: 'وقت التوقف كان عشرين دقيقة.', en: 'The downtime was twenty minutes.' }
  ]
});

window.LESSONS.push({
  id: 'b1-40', level: 'B1', unit: 'u10',
  title: 'A B1 job interview and what comes next',
  titleAr: 'انترفيو B1 وإيه اللي جاي',
  goalAr: 'تعدّي انترفيو متوسط بالإنجليزي بثقة، وتعرف إزاي تكمل من B1 لـ C1.',
  explain: [
    'أسئلة B1 في الانترفيو: <b>Tell me about a difficult problem you solved.</b> · <b>How do you handle deadlines?</b> · <b>Why do you want to leave your current job?</b> · <b>Where do you see yourself in three years?</b> الإجابة دايمًا: موقف، عملت إيه، النتيجة.',
    'صيغة STAR للأسئلة السلوكية: <b>Situation</b> (الموقف)، <b>Task</b> (المطلوب)، <b>Action</b> (اللي عملته)، <b>Result</b> (النتيجة). <b>Last year our deployment took 30 minutes. My task was to reduce it. I introduced a new pipeline and removed manual steps. As a result, it now takes 5 minutes.</b>',
    'لما متعرفش الإجابة: <b>I have not worked with that tool, but I have used a similar one, and I learn quickly.</b> الصدق + إظهار طريقة تفكيرك أفضل من إجابة مخترعة.',
    'أسئلة انت تسألها: <b>What does a typical day look like?</b> · <b>How does the team handle on-call?</b> · <b>What are the next steps?</b> السؤال بيوريهم إنك جدي، وبيدي انطباع أقوى من أي كلام عن نفسك.',
    'خطتك من B1 لـ C1: الأول زوّد مفرداتك في مجالك (تقنية، أعمال)، التاني اسمع إنجليزي أصلي كل يوم 15 دقيقة، التالت اكتب صفحة كل أسبوع وراجعها. C1 مش عن كلمات صعبة، هي عن الدقة والطلاقة والقدرة على الشرح.'
  ],
  grammar: [
    { p: 'صيغة STAR', f: 'Situation → Task → Action → Result', ex: ['Last year our deployment was slow. My task was to reduce it. I introduced a new pipeline. As a result, it takes five minutes now.'] }
  ],
  vocab: [
    { w: 'handle', ar: 'يتعامل مع', pos: 'verb', ex: 'How do you handle deadlines?' },
    { w: 'on-call', ar: 'تحت الطلب / نوبتجية', pos: 'adjective', ex: 'How does the team handle on-call?' },
    { w: 'typical', ar: 'معتاد', pos: 'adjective', ex: 'What does a typical day look like?' },
    { w: 'responsibility', ar: 'مسؤولية', pos: 'noun', ex: 'My main responsibility is the pipeline.' },
    { w: 'result', ar: 'نتيجة', pos: 'noun', ex: 'As a result, we saved two hours a week.' },
    { w: 'improve', ar: 'يحسّن', pos: 'verb', ex: 'I improved the process.' },
    { w: 'learn quickly', ar: 'يتعلم بسرعة', pos: 'phrase', ex: 'I learn quickly.' },
    { w: 'next steps', ar: 'الخطوات الجاية', pos: 'noun', ex: 'What are the next steps?' },
    { w: 'confidence', ar: 'ثقة', pos: 'noun', ex: 'Practice gives you confidence.' },
    { w: 'fluency', ar: 'طلاقة', pos: 'noun', ex: 'Fluency comes from speaking, not only reading.' }
  ],
  listen: [
    { t: 'Tell me about a difficult problem you solved. Last year our deployment took thirty minutes, and I reduced it to five.', q: 'What did the candidate do?', o: ['Reduced deployment time', 'Hired a team', 'Changed company'], a: 0 },
    { t: 'How do you handle deadlines? I plan early and I ask for help when I need it.', q: 'How does he handle deadlines?', o: ['He plans early', 'He works at night', 'He ignores them'], a: 0 },
    { t: 'I have not worked with that tool, but I have used a similar one.', q: 'Has he used that exact tool?', o: ['Yes', 'No', 'For years'], a: 1 },
    { t: 'What are the next steps? We will call you on Thursday.', q: 'When will they call?', o: ['Thursday', 'Tuesday', 'Next month'], a: 0 }
  ],
  read: {
    title: 'The interview',
    text: 'Recruiter: Why do you want to leave your current job? Candidate: I have learned a lot there, but the team is small and I want to work on bigger systems. Recruiter: Tell me about a difficult problem you solved. Candidate: Last year our deployment took thirty minutes and it failed often. My task was to make it faster and safer. I introduced a new pipeline and removed three manual steps. As a result, the deployment now takes five minutes and it has not failed for six months. Recruiter: Good. Do you have any questions for us? Candidate: Yes. How does the team handle on-call? Recruiter: We have a weekly rotation. We will call you on Thursday.',
    qs: [
      { q: 'Why does the candidate want to leave?', o: ['He wants bigger systems', 'The salary is low', 'He does not like the team'], a: 0, why: 'the team is small and I want to work on bigger systems.' },
      { q: 'What was the result of his work?', o: ['Deployment takes five minutes', 'The team grew', 'The company moved'], a: 0, why: 'the deployment now takes five minutes.' },
      { q: 'What question did the candidate ask?', o: ['How the team handles on-call', 'About the salary', 'About holidays'], a: 0, why: 'How does the team handle on-call?' },
      { q: 'When will they call him?', o: ['On Thursday', 'Tomorrow', 'In a month'], a: 0, why: 'We will call you on Thursday.' }
    ]
  },
  speak: ['Last year our deployment took thirty minutes.', 'As a result, it now takes five minutes.', 'What are the next steps?'],
  write: [{
    task: 'اكتب إجابة STAR في 5 جمل عن مشكلة حليتها في شغلك: الموقف، المطلوب، اللي عملته، والنتيجة بالأرقام.',
    must: ['as a result'], minWords: 30,
    sample: 'Last year our deployment took thirty minutes and it failed often. My task was to make it faster and safer. I introduced a new pipeline and removed three manual steps. As a result, it now takes five minutes. The team saves two hours every week.'
  }],
  dictate: ['As a result, it now takes five minutes.', 'How do you handle deadlines?', 'What are the next steps?'],
  recall: [
    { ar: 'نتيجة لكده، بقى بياخد خمس دقايق.', en: 'As a result, it now takes five minutes.' },
    { ar: 'بتتعامل مع الديدلاينز إزاي؟', en: 'How do you handle deadlines?' },
    { ar: 'الخطوات الجاية إيه؟', en: 'What are the next steps?' }
  ]
});

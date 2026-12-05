/* B1 · الوحدة 8 — دقة أكبر (دروس 29-32) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'b1-29', level: 'B1', unit: 'u8',
  title: 'Present perfect continuous',
  titleAr: 'المضارع التام المستمر',
  goalAr: 'تحكي عن حاجة بدأت قبل كده ولسه شغالة، وتشرح سبب واضح في الحاضر.',
  explain: [
    'الشكل: <b>have/has been + فعل + ing</b>. الاستخدام الأساسي: حاجة بدأت في الماضي ولسه مستمرة. <b>I have been learning English for six months.</b> · <b>She has been working here since 2022.</b>',
    'الفرق عن present perfect البسيط: البسيط بيركز على <b>النتيجة أو العدد</b>، والمستمر على <b>المدة والنشاط نفسه</b>. <b>I have read three books</b> (خلصت 3) ضد <b>I have been reading this book for a week</b> (لسه بقرأ).',
    'بيستخدم كمان لتفسير حاجة ظاهرة دلوقتي: <b>I am tired because I have been working all day.</b> و<b>Your eyes are red. Have you been crying?</b> السبب في الماضي، الأثر في الحاضر.',
    'خد بالك من الأفعال اللي مبتاخدش ing: <b>know, believe, have (يملك)</b>. ولو الفعل حالة، استخدم present perfect العادي: <b>I have known him for years</b> مش have been knowing.'
  ],
  grammar: [
    { p: 'المضارع التام المستمر', f: 'have/has been + فعل + ing', ex: ['I have been working since eight.', 'He has been studying for two hours.'] }
  ],
  vocab: [
    { w: 'for', ar: 'لمدة', pos: 'preposition', ex: 'I have been learning English for six months.' },
    { w: 'since', ar: 'من', pos: 'preposition', ex: 'She has been working here since 2022.' },
    { w: 'all day', ar: 'طول اليوم', pos: 'phrase', ex: 'I have been working all day.' },
    { w: 'lately', ar: 'الفترة الأخيرة', pos: 'adverb', ex: 'I have been sleeping badly lately.' },
    { w: 'keep on', ar: 'يستمر في', pos: 'phrase', ex: 'He keeps on asking the same question.' },
    { w: 'progress', ar: 'تقدم', pos: 'noun', ex: 'You are making good progress.' },
    { w: 'practice', ar: 'تمرين / يتمرن', pos: 'noun', ex: 'I have been practising speaking every day.' },
    { w: 'tired', ar: 'تعبان', pos: 'adjective', ex: 'I am tired because I have been running.' },
    { w: 'wait', ar: 'يستنى', pos: 'verb', ex: 'I have been waiting for an hour.' },
    { w: 'improve', ar: 'يحسّن', pos: 'verb', ex: 'My English has been improving slowly.' }
  ],
  listen: [
    { t: 'I have been learning English for six months.', q: 'How long has he been learning?', o: ['Six weeks', 'Six months', 'Six years'], a: 1 },
    { t: 'She has been working here since 2022.', q: 'When did she start?', o: ['In 2022', 'Two years ago', 'Last year'], a: 0 },
    { t: 'I am tired because I have been working all day.', q: 'Why is he tired?', o: ['He worked all day', 'He did not sleep', 'He is sick'], a: 0 },
    { t: 'I have been waiting for an hour and the build is still running.', q: 'What is still running?', o: ['The build', 'The server', 'The test'], a: 0 }
  ],
  read: {
    title: 'Six months of English',
    text: 'I have been studying English for six months now. At the beginning I could not understand anything, and I was afraid to speak. I have been practising for thirty minutes every day, and I have been listening to podcasts on my way to work. My speaking has been improving slowly. Last month I had a meeting with a client from London, and I understood almost everything. I have not become perfect, but I have been making progress. I have also been writing a small diary in English, and it helps me remember new words.',
    qs: [
      { q: 'How long has the writer been studying English?', o: ['Six weeks', 'Six months', 'A year'], a: 1, why: 'I have been studying English for six months now.' },
      { q: 'How does he practise?', o: ['Thirty minutes a day', 'Only at weekends', 'Two hours a week'], a: 0, why: 'I have been practising for thirty minutes every day.' },
      { q: 'What happened last month?', o: ['He had a meeting with a client from London', 'He passed an exam', 'He moved to London'], a: 0, why: 'Last month I had a meeting with a client from London.' },
      { q: 'What else has he been doing?', o: ['Writing a diary in English', 'Teaching English', 'Watching films only'], a: 0, why: 'I have also been writing a small diary in English.' }
    ]
  },
  speak: ['I have been learning English for six months.', 'I am tired because I have been working all day.', 'My English has been improving.'],
  write: [{
    task: 'اكتب 4 جمل عن حاجة بدأتها ولسه مستمرة: إنجليزي، رياضة، شغل. استخدم present perfect continuous مع for أو since.',
    must: ['have been'], minWords: 16,
    sample: 'I have been learning English for two months. I have been practising speaking every day. I have been working on a big project since January. My English has been improving slowly.'
  }],
  dictate: ['I have been learning English for six months.', 'She has been working here since 2022.', 'I have been waiting for an hour.'],
  recall: [
    { ar: 'بذاكر إنجليزي من ست شهور.', en: 'I have been studying English for six months.' },
    { ar: 'هي بتشتغل هنا من 2022.', en: 'She has been working here since 2022.' },
    { ar: 'أنا مستني من ساعة.', en: 'I have been waiting for an hour.' }
  ]
});

window.LESSONS.push({
  id: 'b1-30', level: 'B1', unit: 'u8',
  title: 'Second conditional: imaginary situations',
  titleAr: 'الشرط الثاني: المواقف الخيالية',
  goalAr: 'تتكلم عن حاجة مش حقيقية أو مش ممكنة، وتدي نصيحة بصيغة "لو كنت مكانك".',
  explain: [
    'الشرط الثاني لموقف خيالي أو غير واقعي دلوقتي: <b>If I had more time, I would learn German.</b> الشكل: <b>If + past simple، would + فعل</b>.',
    'الفعل في الماضي هنا مش معناه إن الحاجة حصلت. <b>If I were rich</b> معناها "لو كنت غني" وأنا مش غني. ودي أهم نقطة: الماضي هنا للخيال.',
    'مع <b>I / he / she / it</b> بنستخدم <b>were</b> في الشرط الثاني بدل was، خصوصاً في الكتابة الرسمية: <b>If I were you, I would apply.</b> ودي أشهر جملة نصيحة في الإنجليزي.',
    'النتيجة ممكن تكون <b>would / could / might</b>: <b>If I knew the answer, I could help you.</b> · <b>If we had a bigger team, we might finish early.</b> ومتستخدمش would في الجزء اللي بعد if.'
  ],
  grammar: [
    { p: 'الشرط الثاني', f: 'If + past simple, would/could/might + فعل', ex: ['If I had a car, I would drive to work.', 'If I were you, I would ask for help.'] }
  ],
  vocab: [
    { w: 'imagine', ar: 'يتخيل', pos: 'verb', ex: 'Imagine you had one free day.' },
    { w: 'would', ar: 'كان هـ (شرط)', pos: 'modal', ex: 'I would travel more.' },
    { w: 'if I were you', ar: 'لو كنت مكانك', pos: 'phrase', ex: 'If I were you, I would apply.' },
    { w: 'rich', ar: 'غني', pos: 'adjective', ex: 'If I were rich, I would buy a house.' },
    { w: 'wish', ar: 'يتمنى', pos: 'verb', ex: 'I wish I had more time.' },
    { w: 'opportunity', ar: 'فرصة', pos: 'noun', ex: 'If I had the opportunity, I would study abroad.' },
    { w: 'decision', ar: 'قرار', pos: 'noun', ex: 'It was a difficult decision.' },
    { w: 'regret', ar: 'يندم', pos: 'verb', ex: 'I regret not studying earlier.' },
    { w: 'risk', ar: 'مخاطرة', pos: 'noun', ex: 'If we took that risk, we might lose data.' },
    { w: 'instead', ar: 'بدل من', pos: 'adverb', ex: 'If I had time, I would rest instead of working.' }
  ],
  listen: [
    { t: 'If I had more time, I would learn German.', q: 'Does he have time?', o: ['Yes', 'No, it is imaginary', 'Only at weekends'], a: 1 },
    { t: 'If I were you, I would apply for that job.', q: 'What is the advice?', o: ['Apply for the job', 'Do not apply', 'Wait a year'], a: 0 },
    { t: 'If we had a bigger team, we could finish early.', q: 'Do they have a bigger team?', o: ['Yes', 'No', 'They will hire one'], a: 1 },
    { t: 'If I knew the answer, I would tell you.', q: 'Does he know the answer?', o: ['Yes', 'No', 'Maybe'], a: 1 }
  ],
  read: {
    title: 'If I had a free year',
    text: 'People often ask me what I would do if I had a free year and enough money. If I had a free year, I would travel to three countries and learn a new language. I would spend two months in Spain, because I have always wanted to learn Spanish. If I were a better cook, I would work in a small restaurant for a month, just to see how it works. But in reality I do not have a free year, so I study English for thirty minutes every evening instead. It is not a big adventure, but it is real progress.',
    qs: [
      { q: 'What would the writer do with a free year?', o: ['Travel and learn a language', 'Work more', 'Buy a house'], a: 0, why: 'I would travel to three countries and learn a new language.' },
      { q: 'Why would he go to Spain?', o: ['To learn Spanish', 'To work', 'To meet friends'], a: 0, why: 'because I have always wanted to learn Spanish.' },
      { q: 'What would he do if he were a better cook?', o: ['Work in a small restaurant', 'Open a hotel', 'Teach cooking'], a: 0, why: 'If I were a better cook, I would work in a small restaurant.' },
      { q: 'What does he do in reality?', o: ['Studies English every evening', 'Travels a lot', 'Works in a restaurant'], a: 0, why: 'I study English for thirty minutes every evening instead.' }
    ]
  },
  speak: ['If I had more time, I would learn German.', 'If I were you, I would apply.', 'If we had a bigger team, we could finish early.'],
  write: [{
    task: 'اكتب 4 جمل شرطية خيالية: لو عندك وقت/فلوس أكتر، هتعمل إيه. استخدم would و if I were you مرة.',
    must: ['would', 'if'], minWords: 16,
    sample: 'If I had more time, I would study German. If I had more money, I would travel to Japan. If I were you, I would start with English. I would also read more books.'
  }],
  dictate: ['If I had more time, I would learn German.', 'If I were you, I would apply.', 'If we had a bigger team, we could finish early.'],
  recall: [
    { ar: 'لو عندي وقت أكتر، كنت هتعلم ألماني.', en: 'If I had more time, I would learn German.' },
    { ar: 'لو كنت مكانك، كنت هقدم على الوظيفة.', en: 'If I were you, I would apply for the job.' },
    { ar: 'لو كان عندنا فريق أكبر، كنا خلصنا بدري.', en: 'If we had a bigger team, we could finish early.' }
  ]
});

window.LESSONS.push({
  id: 'b1-31', level: 'B1', unit: 'u8',
  title: 'The passive voice',
  titleAr: 'المبني للمجهول',
  goalAr: 'تتكلم عن حاجة حصلت من غير ما تقول مين عملها، وتقرأ تقارير وتوثيق بالإنجليزي.',
  explain: [
    'المبني للمجهول لما المهم هو <b>الحاجة اللي حصلت</b> مش اللي عملها: <b>The server was restarted at midnight.</b> الشكل: <b>be + التصريف الثالث</b>.',
    'الزمن بيتحمل في الفعل be: <b>is deployed</b> (مضارع)، <b>was deployed</b> (ماضي)، <b>has been deployed</b> (تام)، <b>will be deployed</b> (مستقبل)، <b>is being deployed</b> (مستمر).',
    'بنستخدمه في التوثيق والتقارير لأن الفاعل معروف أو مش مهم: <b>The database is backed up every night.</b> · <b>The bug was fixed in version 2.3.</b> ودي الجمل اللي هتلاقيها في أي changelog.',
    'لو محتاج تقول مين عملها، استخدم <b>by</b>: <b>The report was written by Sara.</b> لكن لو الفاعل مهم فعلاً، الأصل إنك تستخدم المبني للمعلوم، لأن المجهول بيبقى ثقيل لو زودت.',
    'خد بالك من الأفعال اللي مبتستخدمش في المجهول: <b>happen, arrive, sleep, die</b>. <b>The problem happened</b> مش was happened.'
  ],
  grammar: [
    { p: 'المبني للمجهول', f: 'be (في زمن الفعل) + التصريف الثالث (+ by)', ex: ['The report was sent yesterday.', 'The system has been updated.', 'The data is backed up every night.'] }
  ],
  vocab: [
    { w: 'deploy', ar: 'ينشر (كود)', pos: 'verb', ex: 'The new version was deployed on Monday.' },
    { w: 'release', ar: 'إصدار / يطلق', pos: 'noun', ex: 'The release was delayed.' },
    { w: 'fix', ar: 'يصلّح', pos: 'verb', ex: 'The bug was fixed in version 2.3.' },
    { w: 'update', ar: 'تحديث', pos: 'noun', ex: 'The system has been updated.' },
    { w: 'report', ar: 'تقرير', pos: 'noun', ex: 'The report was written by Sara.' },
    { w: 'damage', ar: 'ضرر / يتلف', pos: 'verb', ex: 'The data was damaged.' },
    { w: 'approve', ar: 'يوافق على', pos: 'verb', ex: 'The plan was approved by the manager.' },
    { w: 'configure', ar: 'يضبط الإعدادات', pos: 'verb', ex: 'The server is configured automatically.' },
    { w: 'monitor', ar: 'يراقب', pos: 'verb', ex: 'The service is monitored 24 hours a day.' },
    { w: 'sign', ar: 'يوقّع', pos: 'verb', ex: 'The contract was signed last week.' }
  ],
  listen: [
    { t: 'The new version was deployed on Monday morning.', q: 'When was it deployed?', o: ['Monday morning', 'Sunday night', 'Friday'], a: 0 },
    { t: 'The bug was fixed in version two point three.', q: 'Where was the bug fixed?', o: ['In version 2.3', 'In the database', 'In the report'], a: 0 },
    { t: 'The database is backed up every night at two.', q: 'How often is the backup?', o: ['Every night', 'Every hour', 'Once a week'], a: 0 },
    { t: 'The plan was approved by the manager.', q: 'Who approved the plan?', o: ['The manager', 'The client', 'The team'], a: 0 }
  ],
  read: {
    title: 'Release notes',
    text: 'Version 4.2 was released on the fifteenth of November. Three bugs were fixed in this release. The login page was redesigned, and the search function was improved. The database was migrated to a new server, and the old server was switched off. The new version was tested by the QA team for two weeks. A small problem with the export function was found on the first day, and it was fixed in version 4.2.1. All users were informed by email.',
    qs: [
      { q: 'When was version 4.2 released?', o: ['15 November', '2 December', '4 February'], a: 0, why: 'Version 4.2 was released on the fifteenth of November.' },
      { q: 'How many bugs were fixed?', o: ['Two', 'Three', 'Four'], a: 1, why: 'Three bugs were fixed in this release.' },
      { q: 'Who tested the new version?', o: ['The QA team', 'The manager', 'The users'], a: 0, why: 'The new version was tested by the QA team for two weeks.' },
      { q: 'How were users informed?', o: ['By email', 'By phone', 'By a meeting'], a: 0, why: 'All users were informed by email.' }
    ]
  },
  speak: ['The new version was deployed on Monday.', 'The bug was fixed in version 2.3.', 'The database is backed up every night.'],
  write: [{
    task: 'اكتب 4 جمل بأسلوب release notes: حاجة اتنشرت، حاجة اتصلحت، حاجة اتغيرت، وحاجة اتعملت كل يوم.',
    must: ['was'], minWords: 14,
    sample: 'The new version was released on Monday. Three bugs were fixed. The login page was redesigned. The database is backed up every night.'
  }],
  dictate: ['The new version was deployed on Monday.', 'The bug was fixed in version two point three.', 'The report was written by Sara.'],
  recall: [
    { ar: 'النسخة الجديدة اتنشرت يوم الاثنين.', en: 'The new version was deployed on Monday.' },
    { ar: 'البج اتصلح في النسخة 2.3.', en: 'The bug was fixed in version 2.3.' },
    { ar: 'التقرير اتكتب بواسطة سارة.', en: 'The report was written by Sara.' }
  ]
});

window.LESSONS.push({
  id: 'b1-32', level: 'B1', unit: 'u8',
  title: 'Relative clauses: who, which, that',
  titleAr: 'جمل الوصل: who / which / that',
  goalAr: 'توصف حد أو حاجة في جملة واحدة من غير ما تقطع كلامك لجمل قصيرة.',
  explain: [
    'الوصلة بتخليك تحط معلومة عن اسم في نفس الجملة: <b>The man who called you is my manager.</b> بدل "الراجل اتصل بيك. هو مديري".',
    '<b>who</b> للناس، <b>which</b> للحاجات، <b>that</b> للاتنين في الكلام العادي. <b>The engineer who fixed the server...</b> · <b>The tool which we use...</b>',
    'في الكلام الطبيعي الـ <b>that</b> أو الضمير نفسه بيتشال لو هو مفعول: <b>The book (that) I bought is good.</b> لكن لو هو فاعل مينفعش يتشال: <b>The man who called</b> مش The man called.',
    'في الكتابة الرسمية بنستخدم <b>whose</b> للملكية و<b>where</b> للمكان: <b>The engineer whose idea saved us...</b> · <b>The office where I work is in Giza.</b>'
  ],
  grammar: [
    { p: 'جمل الوصل', f: 'اسم + who/which/that + جملة', ex: ['The person who called me was a client.', 'This is the tool that we use every day.'] }
  ],
  vocab: [
    { w: 'who', ar: 'اللي (للناس)', pos: 'pronoun', ex: 'The man who called you is my manager.' },
    { w: 'which', ar: 'اللي (للحاجات)', pos: 'pronoun', ex: 'The tool which we use is free.' },
    { w: 'whose', ar: 'اللي بتاعه', pos: 'pronoun', ex: 'The engineer whose idea saved us is here.' },
    { w: 'where', ar: 'اللي فيه (مكان)', pos: 'adverb', ex: 'The office where I work is in Giza.' },
    { w: 'colleague', ar: 'زميل', pos: 'noun', ex: 'My colleague who speaks German helped me.' },
    { w: 'feature', ar: 'خاصية', pos: 'noun', ex: 'The feature that we added is very popular.' },
    { w: 'customer', ar: 'عميل', pos: 'noun', ex: 'The customer who called was angry.' },
    { w: 'process', ar: 'عملية', pos: 'noun', ex: 'The process which we follow is simple.' },
    { w: 'document', ar: 'مستند', pos: 'noun', ex: 'The document that I sent has an error.' },
    { w: 'team', ar: 'فريق', pos: 'noun', ex: 'The team that handles support is small.' }
  ],
  listen: [
    { t: 'The man who called you is my manager.', q: 'Who is the man?', o: ['His manager', 'A client', 'His colleague'], a: 0 },
    { t: 'The tool which we use is free.', q: 'What is free?', o: ['The tool', 'The server', 'The course'], a: 0 },
    { t: 'The engineer whose idea saved us is here today.', q: 'Whose idea saved them?', o: ['The engineer\'s', 'The manager\'s', 'The client\'s'], a: 0 },
    { t: 'The office where I work is in Giza.', q: 'Where is the office?', o: ['In Giza', 'In Cairo', 'In Alexandria'], a: 0 }
  ],
  read: {
    title: 'The person who helped me',
    text: 'Last week I met a developer who works in a big company. She is the person who wrote the tool that we use for testing. The tool, which is open source, has more than five thousand users. She explained how it works, and she showed me a feature that I did not know about. She also has a blog where she writes about testing. I asked her a question that I had for months, and she answered in two minutes. It was a very useful meeting.',
    qs: [
      { q: 'Who did the writer meet?', o: ['A developer who wrote a testing tool', 'A manager from his company', 'A teacher'], a: 0, why: 'a developer who works in a big company... the person who wrote the tool.' },
      { q: 'How many users does the tool have?', o: ['More than 5,000', 'About 500', 'Two'], a: 0, why: 'has more than five thousand users.' },
      { q: 'What is open source?', o: ['The tool', 'The company', 'The blog'], a: 0, why: 'The tool, which is open source.' },
      { q: 'Where does she write about testing?', o: ['On a blog', 'In a book', 'On the tool'], a: 0, why: 'She also has a blog where she writes about testing.' }
    ]
  },
  speak: ['The man who called you is my manager.', 'This is the tool that we use every day.', 'The office where I work is in Giza.'],
  write: [{
    task: 'اكتب 4 جمل فيها وصف بجملة وصل: حد (who)، حاجة (which/that)، مكان (where).',
    must: ['who', 'which'], minWords: 16,
    sample: 'The colleague who helped me is from Alexandria. This is the laptop that I use for work. The office where I work is in Giza. The tool which we use is free.'
  }],
  dictate: ['The man who called you is my manager.', 'This is the tool that we use.', 'The office where I work is in Giza.'],
  recall: [
    { ar: 'الراجل اللي اتصل بيك ده مديري.', en: 'The man who called you is my manager.' },
    { ar: 'دي الأداة اللي بنستخدمها كل يوم.', en: 'This is the tool that we use every day.' },
    { ar: 'المكتب اللي بشتغل فيه في الجيزة.', en: 'The office where I work is in Giza.' }
  ]
});

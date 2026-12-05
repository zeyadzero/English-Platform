/* A2 · الوحدة 7 (ب) — التقنية والتواصل (دروس 26-28) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'a2-26', level: 'A2', unit: 'u7',
  title: 'Technology and the internet',
  titleAr: 'التقنية والإنترنت',
  goalAr: 'تتكلم عن الأجهزة والإنترنت والمشاكل التقنية بكلمات صح، وتفهم تعليمات بسيطة.',
  explain: [
    'كلمات أساسية: <b>device</b> جهاز، <b>screen</b> شاشة، <b>keyboard</b> كيبورد، <b>battery</b> بطارية، <b>charger</b> شاحن، <b>download / upload</b> تحميل ورفع، <b>install</b> يثبّت، <b>update</b> يحدّث، <b>account</b> حساب، <b>password</b> كلمة سر.',
    'أفعال الأعطال: <b>It doesn\'t work.</b> · <b>It stopped working.</b> · <b>It crashed.</b> · <b>It is slow.</b> · <b>The screen is frozen.</b> ودي الجمل اللي بتقولها للدعم.',
    'للطلب من الدعم: <b>I can\'t log in.</b> · <b>I forgot my password.</b> · <b>The app keeps closing.</b> · <b>It is not loading.</b> و<b>keep + ing</b> معناها "بيفضل يعمل كذا".',
    'كلمات أمان مهمة: <b>two-factor authentication</b> تحقق بخطوتين، <b>phishing</b> تصيّد، <b>backup</b> نسخة احتياطية، <b>encrypted</b> مشفّر. ومتستخدمش نفس الباسورد في كل حاجة.'
  ],
  grammar: [
    { p: 'وصف مشكلة تقنية', f: 'It doesn\'t work / It stopped working / It keeps + ing', ex: ['My laptop is very slow.', 'The app keeps closing.', 'I cannot log in.'] }
  ],
  vocab: [
    { w: 'device', ar: 'جهاز', pos: 'noun', ex: 'This device is very old.' },
    { w: 'battery', ar: 'بطارية', pos: 'noun', ex: 'The battery lasts two hours.' },
    { w: 'charger', ar: 'شاحن', pos: 'noun', ex: 'I forgot my charger at home.' },
    { w: 'download', ar: 'يحمّل', pos: 'verb', ex: 'Download the file and open it.' },
    { w: 'install', ar: 'يثبّت', pos: 'verb', ex: 'You need to install the update.' },
    { w: 'update', ar: 'تحديث', pos: 'noun', ex: 'The update takes ten minutes.' },
    { w: 'log in', ar: 'يسجل دخول', pos: 'phrase', ex: 'I cannot log in to my account.' },
    { w: 'frozen', ar: 'واقف / معلّق', pos: 'adjective', ex: 'The screen is frozen.' },
    { w: 'backup', ar: 'نسخة احتياطية', pos: 'noun', ex: 'Always keep a backup.' },
    { w: 'password', ar: 'كلمة سر', pos: 'noun', ex: 'I forgot my password.' },
    { w: 'slow', ar: 'بطيء', pos: 'adjective', ex: 'The internet is very slow today.' }
  ],
  listen: [
    { t: 'My laptop is very slow and the battery lasts only one hour.', q: 'What is the problem?', o: ['It is slow and the battery is weak', 'The screen is broken', 'It does not start'], a: 0 },
    { t: 'I cannot log in. I forgot my password.', q: 'What is the problem?', o: ['He forgot his password', 'The internet is down', 'The app is new'], a: 0 },
    { t: 'Please install the update and restart the app.', q: 'What should you do?', o: ['Install the update', 'Delete the app', 'Change the password'], a: 0 },
    { t: 'The app keeps closing when I open a file.', q: 'When does the app close?', o: ['When he opens a file', 'When he logs in', 'Every morning'], a: 0 }
  ],
  read: {
    title: 'A support ticket',
    text: 'Hello support team. I have a problem with my account. I cannot log in. I tried my password three times, and now I get an error message. I also tried to reset my password, but I did not receive the email. My laptop is new and the internet connection is good. I use the latest version of the app. Could you please help me? I need to access my files today, because I have a deadline. Thank you, Mona.',
    qs: [
      { q: 'What is Mona\'s problem?', o: ['She cannot log in', 'Her laptop is broken', 'She lost her files'], a: 0, why: 'I cannot log in.' },
      { q: 'Why did the password reset not work?', o: ['She did not receive the email', 'The password was wrong', 'The app crashed'], a: 0, why: 'I did not receive the email.' },
      { q: 'How is her internet connection?', o: ['Good', 'Slow', 'Down'], a: 0, why: 'the internet connection is good.' },
      { q: 'Why does she need access today?', o: ['She has a deadline', 'She is travelling', 'She has a meeting'], a: 0, why: 'I have a deadline.' }
    ]
  },
  speak: ['I cannot log in to my account.', 'My laptop is very slow.', 'The app keeps closing.'],
  write: [{
    task: 'اكتب رسالة دعم في 4 جمل: إيه المشكلة، عملت إيه، ومحتاج إيه.',
    must: ['cannot'], minWords: 16,
    sample: 'Hello. I cannot log in to my account. I tried my password three times and I reset it, but I did not receive the email. Could you please help me today?'
  }],
  dictate: ['I cannot log in to my account.', 'The battery lasts two hours.', 'Please install the update.'],
  recall: [
    { ar: 'مش قادر أدخل على حسابي.', en: 'I cannot log in to my account.' },
    { ar: 'اللاب توب بتاعي بطيء جداً.', en: 'My laptop is very slow.' },
    { ar: 'التطبيق بيفضل يقفل.', en: 'The app keeps closing.' }
  ]
});

window.LESSONS.push({
  id: 'a2-27', level: 'A2', unit: 'u7',
  title: 'Common phrasal verbs',
  titleAr: 'أفعال مركبة شائعة',
  goalAr: 'تفهم وتستخدم أفعال زي pick up و look after و turn on اللي بتسمعها كل يوم.',
  explain: [
    'الـ phrasal verb فعل + حرف جر، والمعنى بيتغير: <b>look</b> يشوف، <b>look for</b> يدوّر، <b>look after</b> يعتني بـ، <b>look up</b> يدوّر على معلومة. مش منطقي، فالحفظ بالجمل هو الحل.',
    'أفعال شغل مهمة: <b>set up</b> يظبط/ينشئ، <b>roll out</b> ينشر، <b>check out</b> يفحص، <b>sort out</b> يحل مشكلة، <b>run into</b> يصادف مشكلة، <b>back up</b> يعمل نسخة احتياطية، <b>log in / log out</b>.',
    'أفعال يومية: <b>wake up</b> يصحى، <b>get up</b> يقوم من السرير، <b>turn on / off</b> يشغّل/يقفل، <b>pick up</b> يجيب حاجة أو ياخد حد بالعربية، <b>give up</b> يستسلم، <b>find out</b> يعرف معلومة.',
    'بعضها بينفصل: <b>turn the light on</b> أو <b>turn on the light</b>، لكن مع الضمير لازم ينفصل: <b>turn it on</b> مش turn on it. ودي حاجة بتفرق في الامتحانات والانترفيو.'
  ],
  grammar: [
    { p: 'فعل مركب منفصل', f: 'turn on + الاسم | turn + it/them + on', ex: ['Turn on the laptop.', 'Turn it on.', 'Pick up the kids at five.'] }
  ],
  vocab: [
    { w: 'set up', ar: 'يظبط / ينشئ', pos: 'phrasal verb', ex: 'I set up a new server yesterday.' },
    { w: 'sort out', ar: 'يحل مشكلة', pos: 'phrasal verb', ex: 'We sorted out the problem.' },
    { w: 'run into', ar: 'يواجه / يصادف', pos: 'phrasal verb', ex: 'I ran into a small error.' },
    { w: 'find out', ar: 'يكتشف / يعرف', pos: 'phrasal verb', ex: 'I found out the reason.' },
    { w: 'pick up', ar: 'يجيب / ياخد حد', pos: 'phrasal verb', ex: 'I will pick you up at seven.' },
    { w: 'give up', ar: 'يستسلم', pos: 'phrasal verb', ex: 'Do not give up.' },
    { w: 'look after', ar: 'يعتني بـ', pos: 'phrasal verb', ex: 'She looks after the servers.' },
    { w: 'turn on', ar: 'يشغّل', pos: 'phrasal verb', ex: 'Turn on the computer.' },
    { w: 'back up', ar: 'يعمل نسخة احتياطية', pos: 'phrasal verb', ex: 'Back up your files every day.' },
    { w: 'check out', ar: 'يفحص', pos: 'phrasal verb', ex: 'Check out the new version.' },
    { w: 'take off', ar: 'يقلع (طيارة) / يخلع', pos: 'phrasal verb', ex: 'The plane took off late.' }
  ],
  listen: [
    { t: 'I set up the server and then I ran into a small problem.', q: 'What happened after setting up the server?', o: ['He ran into a problem', 'He went home', 'He called the client'], a: 0 },
    { t: 'Please turn it on and check out the new version.', q: 'What should you do first?', o: ['Turn it on', 'Turn it off', 'Back it up'], a: 0 },
    { t: 'I will pick you up at seven.', q: 'What will he do at seven?', o: ['Pick him up', 'Call him', 'Meet him at the office'], a: 0 },
    { t: 'Do not give up. We will sort it out tomorrow.', q: 'What does the speaker say?', o: ['Give up', 'Do not give up', 'Start again now'], a: 1 }
  ],
  read: {
    title: 'A day of small problems',
    text: 'Yesterday I set up a new server for our test environment. Everything worked, but then I ran into a problem with the network. I found out that the firewall was blocking the connection. I asked my colleague to look after the deployment while I fixed it. We sorted it out in an hour. After that I backed up the database and turned off the old server. On my way home I picked up my sister from work. It was a long day, but I did not give up.',
    qs: [
      { q: 'What did the writer set up?', o: ['A new server', 'A new office', 'A website'], a: 0, why: 'I set up a new server for our test environment.' },
      { q: 'What was the problem?', o: ['The firewall was blocking the connection', 'The server was broken', 'The database was empty'], a: 0, why: 'the firewall was blocking the connection.' },
      { q: 'How long did it take to fix?', o: ['One hour', 'Two hours', 'All day'], a: 0, why: 'We sorted it out in an hour.' },
      { q: 'Who did he pick up?', o: ['His sister', 'His colleague', 'His manager'], a: 0, why: 'I picked up my sister from work.' }
    ]
  },
  speak: ['I set up a new server yesterday.', 'We sorted out the problem.', 'Turn it on, please.'],
  write: [{
    task: 'اكتب 4 جمل عن يوم شغل باستخدام 3 phrasal verbs مختلفة من الدرس.',
    must: ['up'], minWords: 16,
    sample: 'Yesterday I set up a new server. I ran into a problem with the network. My colleague helped me and we sorted it out. After that I backed up the database.'
  }],
  dictate: ['I set up a new server yesterday.', 'We sorted out the problem.', 'Please turn it on.'],
  recall: [
    { ar: 'ظبطت سيرفر جديد امبارح.', en: 'I set up a new server yesterday.' },
    { ar: 'حللنا المشكلة.', en: 'We sorted out the problem.' },
    { ar: 'هواجه مشكلة صغيرة.', en: 'I ran into a small problem.' }
  ]
});

window.LESSONS.push({
  id: 'a2-28', level: 'A2', unit: 'u7',
  title: 'Giving opinions and small talk',
  titleAr: 'إبداء الرأي والكلام العادي',
  goalAr: 'تقول رأيك وتختلف بأدب، وتفتح كلام مع حد في الشغل من غير ما تسكت.',
  explain: [
    'الرأي: <b>I think...</b> · <b>In my opinion...</b> · <b>For me...</b> · <b>I feel that...</b> ولو متأكد: <b>I\'m sure...</b> ولو مش متأكد: <b>I\'m not sure, but I think...</b>',
    'الاتفاق: <b>I agree.</b> · <b>Exactly.</b> · <b>That\'s a good point.</b> والاختلاف بأدب: <b>I see your point, but...</b> · <b>I\'m not sure about that.</b> · <b>Actually, I think...</b> متقولش <b>You are wrong</b> في شغل.',
    'الاقتراح: <b>Why don\'t we...?</b> · <b>How about + ing?</b> · <b>We could...</b> ودي صيغ بتخلي الاقتراح مقبول: <b>How about testing it on Monday?</b>',
    'Small talk: الكلام الخفيف قبل الاجتماع. <b>How was your weekend?</b> · <b>Did you see the match?</b> · <b>How is the new project going?</b> الرد مش لازم يكون طويل، والغرض إنك تكون ودود مش إنك تحكي قصة.'
  ],
  grammar: [
    { p: 'الاقتراح', f: 'How about + ing? | Why don\'t we + فعل? | We could + فعل', ex: ['How about starting at nine?', 'Why don\'t we ask the client?', 'We could try another option.'] }
  ],
  vocab: [
    { w: 'in my opinion', ar: 'في رأيي', pos: 'phrase', ex: 'In my opinion, we need more tests.' },
    { w: 'agree', ar: 'يوافق', pos: 'verb', ex: 'I agree with you.' },
    { w: 'disagree', ar: 'يختلف', pos: 'verb', ex: 'I disagree with that plan.' },
    { w: 'point', ar: 'نقطة / رأي', pos: 'noun', ex: 'That is a good point.' },
    { w: 'suggest', ar: 'يقترح', pos: 'verb', ex: 'I suggest we wait.' },
    { w: 'actually', ar: 'في الحقيقة', pos: 'adverb', ex: 'Actually, I think it is a good idea.' },
    { w: 'maybe', ar: 'يمكن', pos: 'adverb', ex: 'Maybe we should ask the manager.' },
    { w: 'weekend', ar: 'آخر الأسبوع', pos: 'noun', ex: 'How was your weekend?' },
    { w: 'anyway', ar: 'على العموم', pos: 'adverb', ex: 'Anyway, see you tomorrow.' },
    { w: 'sounds good', ar: 'كلام منطقي / تمام', pos: 'phrase', ex: 'That sounds good to me.' }
  ],
  listen: [
    { t: 'In my opinion, we need more tests before the release.', q: 'What does the speaker think?', o: ['They need more tests', 'They should release now', 'They need a new team'], a: 0 },
    { t: 'I see your point, but I think it is too expensive.', q: 'What is the objection?', o: ['It is too expensive', 'It is too slow', 'It is too new'], a: 0 },
    { t: 'How about testing it on Monday?', q: 'What is the suggestion?', o: ['Testing on Monday', 'Testing today', 'No testing'], a: 0 },
    { t: 'How was your weekend? It was good, thanks. I visited my family.', q: 'What did the person do?', o: ['Visited family', 'Worked all weekend', 'Travelled abroad'], a: 0 }
  ],
  read: {
    title: 'A short meeting',
    text: 'Manager: We need to choose a new tool for our team. In my opinion, we should try the free version first. Developer: I agree with the free version, but I think we will need the paid one soon. The free version has a limit of five users. Manager: That is a good point. How about we test it for two weeks? Developer: That sounds good. We could also ask the other team what they use. Manager: Good idea. I will send them a message today.',
    qs: [
      { q: 'What does the manager suggest first?', o: ['Try the free version', 'Buy the paid version', 'Ask another company'], a: 0, why: 'we should try the free version first.' },
      { q: 'Why does the developer think they will need the paid version?', o: ['The free version has a limit of five users', 'It is faster', 'It is safer'], a: 0, why: 'The free version has a limit of five users.' },
      { q: 'What is the final plan?', o: ['Test it for two weeks', 'Buy it today', 'Stop the project'], a: 0, why: 'How about we test it for two weeks?' },
      { q: 'What will the manager do today?', o: ['Send a message to the other team', 'Buy the tool', 'Call the client'], a: 0, why: 'I will send them a message today.' }
    ]
  },
  speak: ['In my opinion, we need more tests.', 'I agree with you.', 'How about testing it on Monday?'],
  write: [{
    task: 'اكتب 4 جمل تعبّر فيها عن رأيك في اختيار شغل (أداة أو خطة): رأي، اتفاق جزئي، اقتراح.',
    must: ['i think'], minWords: 16,
    sample: 'In my opinion, we should test the free version first. I agree with you, but I think we will need more users soon. How about we ask the other team? That sounds good to me.'
  }],
  dictate: ['In my opinion, we need more tests.', 'I agree with you.', 'How about testing it on Monday?'],
  recall: [
    { ar: 'في رأيي، محتاجين اختبارات أكتر.', en: 'In my opinion, we need more tests.' },
    { ar: 'أنا موافق معاك.', en: 'I agree with you.' },
    { ar: 'إيه رأيك نختبره يوم الاثنين؟', en: 'How about testing it on Monday?' }
  ]
});

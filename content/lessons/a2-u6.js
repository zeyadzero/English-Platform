/* A2 · الوحدة 6 — الشغل والدراسة (دروس 19-22) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'a2-19', level: 'A2', unit: 'u6',
  title: 'Present perfect vs past simple',
  titleAr: 'Present perfect ضد past simple',
  goalAr: 'تختار الزمن الصح حسب إذا كان الوقت محدد ولا لأ، وتحكي شغلك الحالي بشكل دقيق.',
  explain: [
    'القاعدة الحاسمة: وقت محدد في الماضي → <b>past simple</b>. وقت غير محدد أو لسه مأثر في الحاضر → <b>present perfect</b>. <b>I worked at Vodafone in 2019</b> (محدد) ضد <b>I have worked in telecom for six years</b> (مستمر).',
    'مع <b>for</b> و<b>since</b> بنستخدم present perfect: <b>for three years</b> (مدة)، <b>since 2020</b> (نقطة بداية). <b>I have lived in Giza since 2021.</b>',
    'كلمات بتقفل باب الـ present perfect: <b>yesterday, last week, in 2020, two days ago, when I was a student</b>. لو واحدة منهم موجودة، يبقى past simple حتى لو الجملة عن خبرة.',
    '<b>How long have you...?</b> للسؤال عن مدة مستمرة: <b>How long have you worked here?</b> والرد <b>For two years.</b> مش <b>I work here two years</b> ودي غلطة شائعة جداً في الانترفيو.'
  ],
  grammar: [
    { p: 'for / since', f: 'for + مدة | since + نقطة بداية', ex: ['I have worked here for two years.', 'She has lived in Cairo since 2019.'] }
  ],
  vocab: [
    { w: 'for', ar: 'لمدة', pos: 'preposition', ex: 'I have worked here for three years.' },
    { w: 'since', ar: 'من (تاريخ/حدث)', pos: 'preposition', ex: 'I have lived in Giza since 2021.' },
    { w: 'experience', ar: 'خبرة', pos: 'noun', ex: 'I have five years of experience.' },
    { w: 'recently', ar: 'مؤخراً', pos: 'adverb', ex: 'I have recently changed jobs.' },
    { w: 'previous', ar: 'سابق', pos: 'adjective', ex: 'My previous job was in a bank.' },
    { w: 'current', ar: 'حالي', pos: 'adjective', ex: 'In my current job I manage a small team.' },
    { w: 'join', ar: 'ينضم', pos: 'verb', ex: 'I joined the company in 2022.' },
    { w: 'leave', ar: 'يسيب / يمشي', pos: 'verb', ex: 'I left my old job last year.' },
    { w: 'career', ar: 'مسار مهني', pos: 'noun', ex: 'I want to grow my career in DevOps.' },
    { w: 'so far', ar: 'حتى الآن', pos: 'phrase', ex: 'So far I have worked on three projects.' }
  ],
  listen: [
    { t: 'I have worked here for two years.', q: 'How long has the speaker worked there?', o: ['Two years', 'Two months', 'Since 2020'], a: 0 },
    { t: 'I joined the company in 2022.', q: 'When did he join?', o: ['In 2022', 'Two years ago', 'Last year'], a: 0 },
    { t: 'I have recently changed jobs.', q: 'What happened recently?', o: ['He changed jobs', 'He moved house', 'He got a promotion'], a: 0 },
    { t: 'My previous job was in a bank, and I left it last year.', q: 'Where was his previous job?', o: ['In a bank', 'In telecom', 'In a school'], a: 0 }
  ],
  read: {
    title: 'A short career story',
    text: 'I have worked in IT for six years. I joined my first company in 2019, and I worked there for two years. In 2021 I moved to a telecom company. I have worked there since 2021, and I have learned a lot about Linux and Docker. So far I have worked on five big projects. Last year I started to study Kubernetes, and I have already passed one exam. My manager has recently given me a new project, and I am very happy about it.',
    qs: [
      { q: 'How long has the writer worked in IT?', o: ['Two years', 'Six years', 'Since 2019'], a: 1, why: 'I have worked in IT for six years.' },
      { q: 'When did he move to the telecom company?', o: ['In 2019', 'In 2021', 'Last year'], a: 1, why: 'In 2021 I moved to a telecom company.' },
      { q: 'How many big projects has he worked on so far?', o: ['Three', 'Five', 'Six'], a: 1, why: 'So far I have worked on five big projects.' },
      { q: 'What has he already done about Kubernetes?', o: ['Passed one exam', 'Started a course', 'Taught a class'], a: 0, why: 'I have already passed one exam.' }
    ]
  },
  speak: ['I have worked here for two years.', 'I joined the company in 2022.', 'How long have you worked in IT?'],
  write: [{
    task: 'اكتب 4 جمل عن مسارك: متى بدأت، فين اشتغلت قبل كده (وقت محدد)، وإيه اللي عملته لحد دلوقتي (بدون وقت محدد). استخدم الزمنين.',
    must: ['have', 'in'], minWords: 16,
    sample: 'I started my career in 2021. I worked in a small company for two years. I have worked in my current job since 2023. So far I have learned a lot about DevOps.'
  }],
  dictate: ['I have worked here for two years.', 'I joined the company in 2022.', 'I have lived in Giza since 2021.'],
  recall: [
    { ar: 'اشتغلت هنا لمدة سنتين.', en: 'I have worked here for two years.' },
    { ar: 'انضممت للشركة سنة 2022.', en: 'I joined the company in 2022.' },
    { ar: 'ساكن في الجيزة من 2021.', en: 'I have lived in Giza since 2021.' }
  ]
});

window.LESSONS.push({
  id: 'a2-20', level: 'A2', unit: 'u6',
  title: 'Modals: should, must and have to',
  titleAr: 'should و must و have to',
  goalAr: 'تدي نصيحة، تقول حاجة لازم تتعمل، وتفرّق بين الالتزام الشخصي والقانوني.',
  explain: [
    '<b>should</b> نصيحة: <b>You should check the logs first.</b> مش إلزام، ده رأي. النفي <b>shouldn\'t</b>: <b>You shouldn\'t share your password.</b>',
    '<b>must</b> إلزام قوي من المتكلم نفسه أو قانون: <b>You must wear a seatbelt.</b> · <b>I must finish this today.</b> و<b>mustn\'t</b> = ممنوع، مش "مش لازم".',
    '<b>have to</b> إلزام من بره (شغل، قانون، ظرف): <b>I have to wear a uniform at work.</b> الفرق بين must و have to بسيط في المعنى، ومهم في النفي: <b>don\'t have to</b> = مش لازم (اختياري)، و<b>mustn\'t</b> = ممنوع تماماً.',
    'بعد التلاتة الفعل بييجي من غير to (except have to نفسها فيها to): <b>should go</b> · <b>must go</b> · <b>have to go</b>. والسؤال بـ should: <b>Should I call him?</b>'
  ],
  grammar: [
    { p: 'الأفعال الناقصة', f: 'should / must / have to + فعل', ex: ['You should rest.', 'I must send this today.', 'We have to follow the rules.'] }
  ],
  vocab: [
    { w: 'should', ar: 'يفضل / لازم (نصيحة)', pos: 'modal', ex: 'You should sleep early.' },
    { w: 'must', ar: 'لازم (إلزام قوي)', pos: 'modal', ex: 'You must wear a seatbelt.' },
    { w: 'have to', ar: 'مضطر / لازم', pos: 'phrase', ex: 'I have to work on Sunday.' },
    { w: 'rule', ar: 'قاعدة', pos: 'noun', ex: 'This is a company rule.' },
    { w: 'password', ar: 'كلمة سر', pos: 'noun', ex: 'You must not share your password.' },
    { w: 'advice', ar: 'نصيحة', pos: 'noun', ex: 'Can you give me some advice?' },
    { w: 'deadline', ar: 'موعد نهائي', pos: 'noun', ex: 'The deadline is Friday.' },
    { w: 'permission', ar: 'إذن', pos: 'noun', ex: 'You need permission to access the server.' },
    { w: 'follow', ar: 'يتبع', pos: 'verb', ex: 'We have to follow the process.' },
    { w: 'optional', ar: 'اختياري', pos: 'adjective', ex: 'The training is optional.' }
  ],
  listen: [
    { t: 'You should check the logs before you restart the server.', q: 'What is the advice?', o: ['Check the logs first', 'Restart the server now', 'Call the client'], a: 0 },
    { t: 'You must not share your password with anyone.', q: 'What must you not do?', o: ['Share your password', 'Change your password', 'Write it down'], a: 0 },
    { t: 'I have to work on Sunday, but I do not have to work on Friday.', q: 'When does he have to work?', o: ['On Sunday', 'On Friday', 'Both days'], a: 0 },
    { t: 'The training is optional, so you do not have to come.', q: 'Is the training required?', o: ['Yes', 'No', 'Only for managers'], a: 1 }
  ],
  read: {
    title: 'The new security rules',
    text: 'Our company has new security rules. You must use a strong password, and you must not share it with anyone. You should change your password every three months. You have to use the company VPN when you work from home, because the data is sensitive. You do not have to install any extra software, but you should keep your system updated. If you see a strange email, you must report it to the IT team. You should not open the attachments. These rules are not optional.',
    qs: [
      { q: 'How often should you change your password?', o: ['Every month', 'Every three months', 'Every year'], a: 1, why: 'You should change your password every three months.' },
      { q: 'What must you use when you work from home?', o: ['The company VPN', 'A new laptop', 'Extra software'], a: 0, why: 'You have to use the company VPN when you work from home.' },
      { q: 'Do you have to install extra software?', o: ['Yes', 'No', 'Only on Fridays'], a: 1, why: 'You do not have to install any extra software.' },
      { q: 'What must you do with a strange email?', o: ['Report it to IT', 'Delete it quietly', 'Open the attachment'], a: 0, why: 'you must report it to the IT team.' }
    ]
  },
  speak: ['You should check the logs first.', 'You must not share your password.', 'I have to work on Sunday.'],
  write: [{
    task: 'اكتب 4 نصائح لزميل جديد في شغلك: حاجتين should، وحاجتين must أو have to.',
    must: ['should', 'must'], minWords: 14,
    sample: 'You should check the logs every morning. You should ask questions when you are not sure. You must not share your password. You have to use the VPN at home.'
  }],
  dictate: ['You should check the logs first.', 'You must not share your password.', 'I have to work on Sunday.'],
  recall: [
    { ar: 'لازم تراجع اللوجز الأول.', en: 'You should check the logs first.' },
    { ar: 'ممنوع تشارك الباسورد بتاعك.', en: 'You must not share your password.' },
    { ar: 'أنا مضطر أشتغل يوم الحد.', en: 'I have to work on Sunday.' }
  ]
});

window.LESSONS.push({
  id: 'a2-21', level: 'A2', unit: 'u6',
  title: 'Talking about your job and a simple interview',
  titleAr: 'الكلام عن شغلك وانترفيو بسيط',
  goalAr: 'تعرّف بنفسك في انترفيو في 60 ثانية، وتجاوب على أسئلة شغل بسيطة بثقة.',
  explain: [
    'أشهر سؤال في أي انترفيو: <b>Tell me about yourself.</b> الإجابة مش سيرة ذاتية، هي 3 أجزاء: شغلك دلوقتي، خبرتك، وإنك ليه مهتم بالوظيفة. <b>I am a DevOps engineer with three years of experience. I work with Linux, Docker and Kubernetes. I am interested in this role because...</b>',
    'أسئلة شغل بتتكرر: <b>What do you do?</b> (بتشتغل إيه) · <b>Where do you work?</b> · <b>How long have you been there?</b> · <b>What are you working on now?</b> · <b>Why do you want to change your job?</b>',
    'للأسئلة الصعبة استخدم صيغة بسيطة: <b>In my last project I...</b> + الفعل في الماضي. والنتيجة بالأرقام لو تقدر: <b>I reduced the deployment time from 20 minutes to 5.</b> الأرقام بتقنع أكتر من الصفات.',
    'وقت الكلام: <b>Let me explain...</b> · <b>For example...</b> · <b>To give you an example...</b> ولو مش فهمت السؤال: <b>Sorry, could you say that again?</b> ده أفضل بكتير من إجابة غلط.'
  ],
  grammar: [
    { p: 'التعريف بنفسك', f: 'I am a + وظيفة + with + خبرة', ex: ['I am a backend developer with four years of experience.', 'I have worked with Python and AWS for three years.'] }
  ],
  vocab: [
    { w: 'role', ar: 'وظيفة / دور', pos: 'noun', ex: 'I am interested in this role.' },
    { w: 'responsible for', ar: 'مسؤول عن', pos: 'phrase', ex: 'I am responsible for the deployment process.' },
    { w: 'team player', ar: 'شخص بيشتغل في فريق', pos: 'phrase', ex: 'I am a team player.' },
    { w: 'strength', ar: 'نقطة قوة', pos: 'noun', ex: 'My main strength is problem solving.' },
    { w: 'weakness', ar: 'نقطة ضعف', pos: 'noun', ex: 'My weakness is public speaking.' },
    { w: 'challenge', ar: 'تحدي', pos: 'noun', ex: 'The biggest challenge was the deadline.' },
    { w: 'achieve', ar: 'يحقق', pos: 'verb', ex: 'We achieved our goal last month.' },
    { w: 'improve', ar: 'يحسّن', pos: 'verb', ex: 'I improved the process.' },
    { w: 'notice period', ar: 'مدة الإخطار قبل ترك العمل', pos: 'noun', ex: 'My notice period is one month.' },
    { w: 'salary', ar: 'راتب', pos: 'noun', ex: 'The salary is good.' }
  ],
  listen: [
    { t: 'Tell me about yourself. I am a DevOps engineer with three years of experience.', q: 'What is the person\'s job?', o: ['DevOps engineer', 'Designer', 'Accountant'], a: 0 },
    { t: 'I am responsible for the deployment process.', q: 'What is he responsible for?', o: ['Deployment', 'Hiring', 'Sales'], a: 0 },
    { t: 'My notice period is one month.', q: 'How long is the notice period?', o: ['One week', 'One month', 'Three months'], a: 1 },
    { t: 'My main strength is problem solving, and my weakness is public speaking.', q: 'What is his weakness?', o: ['Problem solving', 'Public speaking', 'Time management'], a: 1 }
  ],
  read: {
    title: 'A short interview',
    text: 'Recruiter: Good morning. Please sit down. Tell me about yourself. Candidate: Thank you. I am a DevOps engineer with three years of experience. I work with Linux, Docker and Kubernetes. In my current job I am responsible for the deployment process for five services. Recruiter: What is your biggest achievement? Candidate: I reduced our deployment time from twenty minutes to five minutes. Recruiter: And what is your weakness? Candidate: My weakness is public speaking, so I am taking a course to improve it. Recruiter: Thank you. What is your notice period? Candidate: One month.',
    qs: [
      { q: 'How many years of experience does the candidate have?', o: ['Two', 'Three', 'Five'], a: 1, why: 'I am a DevOps engineer with three years of experience.' },
      { q: 'What is he responsible for?', o: ['The deployment process', 'The sales team', 'Hiring'], a: 0, why: 'I am responsible for the deployment process for five services.' },
      { q: 'What was his achievement?', o: ['Reducing deployment time', 'Hiring new people', 'Writing a book'], a: 0, why: 'I reduced our deployment time from twenty minutes to five minutes.' },
      { q: 'How is he improving his weakness?', o: ['Taking a course', 'Reading books', 'Changing jobs'], a: 0, why: 'so I am taking a course to improve it.' }
    ]
  },
  speak: ['I am a DevOps engineer with three years of experience.', 'I am responsible for the deployment process.', 'Sorry, could you say that again?'],
  write: [{
    task: 'اكتب إجابة "Tell me about yourself" في 4-5 جمل: وظيفتك، خبرتك، إنت مسؤول عن إيه، وحاجة حققتها.',
    must: ['i am', 'responsible'], minWords: 22,
    sample: 'I am a DevOps engineer with three years of experience. I work with Linux, Docker and Kubernetes. In my current job I am responsible for the deployment process. I reduced the deployment time from twenty minutes to five minutes. I am interested in this role because I want to work on bigger systems.'
  }],
  dictate: ['I am a DevOps engineer with three years of experience.', 'I am responsible for the deployment process.', 'My notice period is one month.'],
  recall: [
    { ar: 'أنا مهندس ديفوبس وعندي 3 سنين خبرة.', en: 'I am a DevOps engineer with three years of experience.' },
    { ar: 'أنا مسؤول عن عملية النشر.', en: 'I am responsible for the deployment process.' },
    { ar: 'ممكن تعيد السؤال تاني؟', en: 'Could you say that again?' }
  ]
});

window.LESSONS.push({
  id: 'a2-22', level: 'A2', unit: 'u6',
  title: 'Writing emails and messages',
  titleAr: 'كتابة الإيميل والرسايل',
  goalAr: 'تكتب إيميل شغل قصير وواضح، وتفرّق بين الرسمي وغير الرسمي.',
  explain: [
    'كل إيميل شغل ليه 3 أجزاء: تحية، سبب الرسالة في أول سطرين، وخطوة واضحة في الآخر. <b>Hi Ahmed, I am writing about the deployment on Friday. Could you confirm the time?</b> قصير أوضح من طويل.',
    'التحية: <b>Dear Mr. Adel</b> رسمي جداً، <b>Hello Ahmed</b> رسمي معتدل، <b>Hi Ahmed</b> عادي. والقفل: <b>Best regards</b> رسمي، <b>Thanks</b> أو <b>Best</b> عادي.',
    'الطلب المؤدب: <b>Could you please send me the report?</b> · <b>I would appreciate it if you could...</b> ولو بتتابع: <b>Just following up on my previous email.</b> ومتكتبش <b>Please do the needful</b>، دي إنجليزي هندي مش طبيعي.',
    'قواعد صغيرة بتفرق: سطر واحد لكل فكرة، متستخدمش CAPS LOCK (بيتفسر كزعيق)، وقفل الإيميل بخطوة واحدة بس عشان محدش يتوه.'
  ],
  grammar: [
    { p: 'الطلب المؤدب', f: 'Could you please + فعل + ?', ex: ['Could you please send the file?', 'Could you confirm the meeting time?'] }
  ],
  vocab: [
    { w: 'regards', ar: 'تحياتي (قفل إيميل)', pos: 'phrase', ex: 'Best regards, Zeyad' },
    { w: 'attach', ar: 'يرفق', pos: 'verb', ex: 'I have attached the report.' },
    { w: 'confirm', ar: 'يؤكد', pos: 'verb', ex: 'Please confirm the time.' },
    { w: 'follow up', ar: 'يتابع', pos: 'phrase', ex: 'I am following up on my email.' },
    { w: 'regarding', ar: 'بخصوص', pos: 'preposition', ex: 'I am writing regarding the invoice.' },
    { w: 'available', ar: 'متاح', pos: 'adjective', ex: 'Are you available at three?' },
    { w: 'reply', ar: 'يرد', pos: 'verb', ex: 'Please reply by Thursday.' },
    { w: 'deadline', ar: 'موعد نهائي', pos: 'noun', ex: 'The deadline is tomorrow.' },
    { w: 'apologise', ar: 'يعتذر', pos: 'verb', ex: 'I apologise for the delay.' },
    { w: 'urgent', ar: 'عاجل', pos: 'adjective', ex: 'This is urgent.' }
  ],
  listen: [
    { t: 'I am writing regarding the meeting on Friday.', q: 'What is the email about?', o: ['The Friday meeting', 'A holiday', 'A new laptop'], a: 0 },
    { t: 'Could you please send me the report by Thursday?', q: 'When does he need the report?', o: ['By Thursday', 'By Friday', 'Today'], a: 0 },
    { t: 'I have attached the invoice to this email.', q: 'What is attached?', o: ['The invoice', 'The report', 'A photo'], a: 0 },
    { t: 'I apologise for the delay. I will send it today.', q: 'What is the person sorry about?', o: ['The delay', 'The meeting', 'The price'], a: 0 }
  ],
  read: {
    title: 'An email about a delay',
    text: 'Subject: Deployment on Friday. Hi Ahmed, I am writing regarding the deployment on Friday. We have a small problem with the database, and we need two more days to test it. Could you please confirm that Monday is acceptable? I apologise for the short notice. I have attached the new plan. Please reply by tomorrow if you have any questions. Best regards, Zeyad',
    qs: [
      { q: 'What is the email about?', o: ['A deployment delay', 'A new employee', 'A holiday'], a: 0, why: 'We have a small problem with the database, and we need two more days.' },
      { q: 'What does Zeyad ask Ahmed to confirm?', o: ['That Monday is acceptable', 'The price', 'The meeting room'], a: 0, why: 'Could you please confirm that Monday is acceptable?' },
      { q: 'What is attached?', o: ['The new plan', 'The invoice', 'A photo'], a: 0, why: 'I have attached the new plan.' },
      { q: 'When should Ahmed reply?', o: ['By tomorrow', 'Next week', 'In two days'], a: 0, why: 'Please reply by tomorrow if you have any questions.' }
    ]
  },
  speak: ['I am writing regarding the deployment on Friday.', 'Could you please confirm the time?', 'I have attached the report.'],
  write: [{
    task: 'اكتب إيميل شغل قصير (4-5 جمل): تحية، سبب الرسالة، طلب واضح، وقفل. لازم يكون فيه could you please.',
    must: ['could you please'], minWords: 20,
    sample: 'Hi Ahmed, I am writing regarding the meeting on Monday. Could you please send me the report before the meeting? I have attached the old version for reference. Thanks, Zeyad.'
  }],
  dictate: ['I am writing regarding the meeting on Friday.', 'Could you please send me the report?', 'I have attached the file.'],
  recall: [
    { ar: 'بكتب بخصوص اجتماع يوم الجمعة.', en: 'I am writing regarding the meeting on Friday.' },
    { ar: 'ممكن تبعتلي التقرير لو سمحت؟', en: 'Could you please send me the report?' },
    { ar: 'أنا آسف على التأخير.', en: 'I apologise for the delay.' }
  ]
});

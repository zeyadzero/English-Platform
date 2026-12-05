/* B1 · الوحدة 9 — الكلام غير المباشر والاستنتاج (دروس 33-36) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'b1-33', level: 'B1', unit: 'u9',
  title: 'Reported speech',
  titleAr: 'الكلام غير المباشر',
  goalAr: 'تنقل كلام حد تاني بدقة، وده مهم في الشغل لما بتبلّغ مديرك بكلام عميل.',
  explain: [
    'لما تنقل كلام حد، الأزمنة بترجع خطوة للخلف: <b>"I am busy" → He said he was busy.</b> · <b>"I finished" → She said she had finished.</b> · <b>"I will call" → He said he would call.</b>',
    'الضمائر بتتغير حسب المتكلم: <b>"I like my job" → He said he liked his job.</b> و<b>today</b> بتبقى <b>that day</b>، و<b>tomorrow</b> بتبقى <b>the next day</b>، و<b>yesterday</b> بتبقى <b>the day before</b>.',
    '<b>say</b> مش بتاخد مفعول شخص: <b>He said that...</b> و<b>tell</b> لازم بعدها الشخص: <b>He told me that...</b> ودي غلطة شائعة جداً: <b>He said me</b> غلط.',
    'السؤال في الكلام غير المباشر بيتحول لجملة عادية: <b>"Where is the server?" → He asked where the server was.</b> مفيش علامة سؤال، والترتيب عادي: فاعل ثم فعل. ولو السؤال بـ do/does/did، بنشيلها: <b>"Do you work here?" → She asked if I worked there.</b>'
  ],
  grammar: [
    { p: 'الكلام غير المباشر', f: 'said (that) + جملة (زمن أقدم) | told + شخص + جملة', ex: ['He said he was busy.', 'She told me she had finished.', 'He asked where I lived.'] }
  ],
  vocab: [
    { w: 'say', ar: 'يقول', pos: 'verb', ex: 'He said he was busy.' },
    { w: 'tell', ar: 'يقول لـ حد', pos: 'verb', ex: 'She told me the news.' },
    { w: 'explain', ar: 'يشرح', pos: 'verb', ex: 'He explained why the build failed.' },
    { w: 'mention', ar: 'يذكر', pos: 'verb', ex: 'She mentioned the deadline.' },
    { w: 'promise', ar: 'يوعد', pos: 'verb', ex: 'He promised he would call.' },
    { w: 'ask', ar: 'يسأل / يطلب', pos: 'verb', ex: 'She asked me to send the file.' },
    { w: 'warn', ar: 'يحذر', pos: 'verb', ex: 'He warned me about the delay.' },
    { w: 'agree', ar: 'يوافق', pos: 'verb', ex: 'They agreed to meet on Monday.' },
    { w: 'complain', ar: 'يشتكي', pos: 'verb', ex: 'The client complained about the speed.' },
    { w: 'confirm', ar: 'يؤكد', pos: 'verb', ex: 'He confirmed that the server was up.' }
  ],
  listen: [
    { t: 'He said he was busy, so he could not join the call.', q: 'Why did he not join the call?', o: ['He was busy', 'He was sick', 'He forgot'], a: 0 },
    { t: 'She told me she had finished the report.', q: 'What had she finished?', o: ['The report', 'The meeting', 'The test'], a: 0 },
    { t: 'The client asked where the server was.', q: 'What did the client ask about?', o: ['The server', 'The price', 'The team'], a: 0 },
    { t: 'He promised he would call me the next day.', q: 'When would he call?', o: ['The next day', 'That day', 'Next month'], a: 0 }
  ],
  read: {
    title: 'Reporting a client call',
    text: 'Yesterday I had a call with a client, and I reported it to my manager. I said, "The client told me that the new version was very slow. He said he had sent three emails about it, but nobody had answered. He asked when we would fix the problem. He also mentioned that his team was losing time." My manager said he was sorry and he promised he would look at it that day. He asked me to send him the emails, and I sent them in five minutes.',
    qs: [
      { q: 'What did the client say about the new version?', o: ['It was very slow', 'It was expensive', 'It was broken'], a: 0, why: 'the new version was very slow.' },
      { q: 'How many emails had the client sent?', o: ['One', 'Three', 'Five'], a: 1, why: 'He said he had sent three emails about it.' },
      { q: 'What did the client ask?', o: ['When they would fix the problem', 'When the price would change', 'Who was the manager'], a: 0, why: 'He asked when we would fix the problem.' },
      { q: 'What did the manager promise?', o: ['To look at it that day', 'To call the client', 'To hire more people'], a: 0, why: 'he promised he would look at it that day.' }
    ]
  },
  speak: ['He said he was busy.', 'She told me she had finished the report.', 'He asked where the server was.'],
  write: [{
    task: 'انقل كلام حد في 4 جمل: حد قالك حاجة، وعد بحاجة، سألك سؤال، واشتكى من حاجة. استخدم said و told صح.',
    must: ['said', 'told'], minWords: 16,
    sample: 'My manager said he was busy. He told me he would call me later. The client asked when we would finish. He complained that the system was slow.'
  }],
  dictate: ['He said he was busy.', 'She told me she had finished the report.', 'He asked where the server was.'],
  recall: [
    { ar: 'هو قال إنه كان مشغول.', en: 'He said he was busy.' },
    { ar: 'هي قالتلي إنها خلصت التقرير.', en: 'She told me she had finished the report.' },
    { ar: 'هو سأل السيرفر فين.', en: 'He asked where the server was.' }
  ]
});

window.LESSONS.push({
  id: 'b1-34', level: 'B1', unit: 'u9',
  title: 'Past perfect: the earlier past',
  titleAr: 'الماضي التام: اللي حصل قبل كده',
  goalAr: 'ترتب الأحداث في الماضي: إيه اللي حصل الأول وإيه اللي جه بعده.',
  explain: [
    'الماضي التام <b>had + التصريف الثالث</b> بيوصف حاجة حصلت <b>قبل</b> حاجة تانية في الماضي. <b>When I arrived, the meeting had started.</b> (الاجتماع بدأ قبل ما أوصل).',
    'الترتيب في الكلام مهم: الجملة اللي فيها had هي الأقدم زمنياً، حتى لو جت في النص. <b>She had left before I called.</b> و<b>Before</b> و<b>after</b> بيخلوا الترتيب واضح، بس had لازمة عشان المعنى يبقى دقيق.',
    'بنستخدمه مع <b>already, just, never, by the time</b>: <b>By the time we arrived, the server had crashed.</b> و<b>I had never seen this error before.</b>',
    'خد بالك من الفرق: <b>When I arrived, he left</b> (وصلت وبعدين مشي) ضد <b>When I arrived, he had left</b> (مشي قبل ما أوصل). الكلمة الوحيدة اللي غيرت القصة كلها.'
  ],
  grammar: [
    { p: 'الماضي التام', f: 'had + التصريف الثالث', ex: ['The train had left before we arrived.', 'By the time I called, he had finished.'] }
  ],
  vocab: [
    { w: 'by the time', ar: 'بحلول الوقت اللي', pos: 'phrase', ex: 'By the time we arrived, the server had crashed.' },
    { w: 'already', ar: 'خلاص', pos: 'adverb', ex: 'The meeting had already started.' },
    { w: 'before', ar: 'قبل', pos: 'conjunction', ex: 'She had left before I called.' },
    { w: 'after', ar: 'بعد', pos: 'conjunction', ex: 'After he had finished, he went home.' },
    { w: 'realise', ar: 'يدرك', pos: 'verb', ex: 'I realised I had forgotten the file.' },
    { w: 'notice', ar: 'يلاحظ', pos: 'verb', ex: 'I noticed that the disk had filled up.' },
    { w: 'arrive', ar: 'يوصل', pos: 'verb', ex: 'When I arrived, the meeting had started.' },
    { w: 'lost', ar: 'ضايع / فُقد', pos: 'adjective', ex: 'The data had been lost.' },
    { w: 'mistake', ar: 'غلطة', pos: 'noun', ex: 'I had made a small mistake.' },
    { w: 'unfortunately', ar: 'للأسف', pos: 'adverb', ex: 'Unfortunately, the build had failed.' }
  ],
  listen: [
    { t: 'When I arrived, the meeting had already started.', q: 'Did the meeting start before he arrived?', o: ['Yes', 'No', 'At the same time'], a: 0 },
    { t: 'The train had left before we arrived at the station.', q: 'Did they catch the train?', o: ['Yes', 'No', 'It was late'], a: 1 },
    { t: 'By the time I called, he had finished the report.', q: 'When did he finish?', o: ['Before the call', 'After the call', 'During the call'], a: 0 },
    { t: 'I realised I had forgotten my laptop at home.', q: 'Where was the laptop?', o: ['At home', 'At the office', 'In the car'], a: 0 }
  ],
  read: {
    title: 'The morning everything went wrong',
    text: 'Yesterday was a bad morning. I arrived at the office at nine, but the meeting had already started at eight thirty. I had not seen the email about the new time, because I had left my phone at home. When I opened my laptop, I realised that I had forgotten my charger. I borrowed one from a colleague. Then I noticed that the build had failed three times during the night, and nobody had checked it. By the time I fixed the problem, it was already eleven. I had never had a morning like that.',
    qs: [
      { q: 'When had the meeting started?', o: ['At 8:30', 'At 9:00', 'At 11:00'], a: 0, why: 'the meeting had already started at eight thirty.' },
      { q: 'Why had he not seen the email?', o: ['He had left his phone at home', 'He was on holiday', 'The email was late'], a: 0, why: 'because I had left my phone at home.' },
      { q: 'What had happened during the night?', o: ['The build had failed three times', 'The server had moved', 'The team had left'], a: 0, why: 'the build had failed three times during the night.' },
      { q: 'What time did he fix the problem?', o: ['By eleven', 'By nine', 'By eight'], a: 0, why: 'By the time I fixed the problem, it was already eleven.' }
    ]
  },
  speak: ['When I arrived, the meeting had started.', 'The train had left before we arrived.', 'I had never seen this error before.'],
  write: [{
    task: 'احكي موقف بترتيب واضح في 4 جمل: حاجة حصلت قبل ما توصل، إنت عملت إيه، وإيه اللي اكتشفته.',
    must: ['had'], minWords: 16,
    sample: 'When I arrived at the office, the meeting had already started. I had not seen the email. I realised that I had forgotten my laptop. By the time I fixed it, it was late.'
  }],
  dictate: ['When I arrived, the meeting had started.', 'The train had left before we arrived.', 'I had never seen this error before.'],
  recall: [
    { ar: 'لما وصلت، الاجتماع كان بدأ خلاص.', en: 'When I arrived, the meeting had started.' },
    { ar: 'القطر كان مشي قبل ما نوصل.', en: 'The train had left before we arrived.' },
    { ar: 'عمري ما شفت الخطأ ده قبل كده.', en: 'I had never seen this error before.' }
  ]
});

window.LESSONS.push({
  id: 'b1-35', level: 'B1', unit: 'u9',
  title: 'Modals of deduction: must, might, can\'t',
  titleAr: 'الاستنتاج: must / might / can\'t',
  goalAr: 'تستنتج حاجة من الدليل، وتفرّق بين "أكيد" و"يمكن" و"مستحيل".',
  explain: [
    '<b>must</b> للاستنتاج القوي: <b>The lights are off. They must be at lunch.</b> مش أمر هنا، ده استنتاج من دليل. النفي المنطقي <b>can\'t</b>: <b>He can\'t be at home, I just saw him here.</b>',
    '<b>might / may / could</b> للاحتمال: <b>The server might be down.</b> · <b>It could be a network problem.</b> الاحتمال أقل من must وأكتر من "مش ممكن".',
    'الفرق المهم: <b>mustn\'t</b> = ممنوع، لكن <b>can\'t</b> = مستحيل منطقياً. <b>You mustn\'t park here</b> (قانون) ضد <b>That can\'t be right</b> (مش منطقي).',
    'للماضي: <b>must have + التصريف الثالث</b> = أكيد حصل، <b>might have</b> = يمكن حصل، <b>can\'t have</b> = مستحيل يكون حصل. <b>The build must have failed at night, because the logs stop at two.</b>'
  ],
  grammar: [
    { p: 'الاستنتاج', f: 'must / might / could / can\'t + فعل  |  + have + تصريف ثالث (للماضي)', ex: ['He must be busy.', 'It might be a network problem.', 'They must have left early.'] }
  ],
  vocab: [
    { w: 'must be', ar: 'أكيد يكون', pos: 'phrase', ex: 'He must be in a meeting.' },
    { w: 'might be', ar: 'يمكن يكون', pos: 'phrase', ex: 'It might be a network problem.' },
    { w: 'can\'t be', ar: 'مستحيل يكون', pos: 'phrase', ex: 'That can\'t be right.' },
    { w: 'probably', ar: 'غالباً', pos: 'adverb', ex: 'He is probably at lunch.' },
    { w: 'evidence', ar: 'دليل', pos: 'noun', ex: 'What is your evidence for that?' },
    { w: 'logs', ar: 'سجلات', pos: 'noun', ex: 'The logs stop at two.' },
    { w: 'reason', ar: 'سبب', pos: 'noun', ex: 'What is the reason for the delay?' },
    { w: 'strange', ar: 'غريب', pos: 'adjective', ex: 'Something strange happened.' },
    { w: 'explain', ar: 'يفسّر', pos: 'verb', ex: 'Can you explain this error?' },
    { w: 'sure', ar: 'متأكد', pos: 'adjective', ex: 'I am not sure, but I think so.' }
  ],
  listen: [
    { t: 'The lights are off. They must be at lunch.', q: 'What is the conclusion?', o: ['They are at lunch', 'They are sick', 'They left the company'], a: 0 },
    { t: 'It might be a network problem, but I am not sure.', q: 'How sure is the speaker?', o: ['Very sure', 'Not sure', 'Completely sure it is not'], a: 1 },
    { t: 'He cannot be at home. I just saw him in the office.', q: 'Where is he?', o: ['At the office', 'At home', 'On holiday'], a: 0 },
    { t: 'The build must have failed at night, because the logs stop at two.', q: 'When did the build fail?', o: ['At night', 'In the morning', 'At noon'], a: 0 }
  ],
  read: {
    title: 'The missing deployment',
    text: 'Something strange happened this morning. The new version was not on the server, but the pipeline showed success. The deployment must have failed after the pipeline finished, because the logs stop at two in the morning. It can\'t be a network problem, because the other services were fine. It might be a permission issue with the deployment user. I checked the permissions, and they were correct. So the reason must be something else. I looked at the disk, and it was full. That must have stopped the copy. I cleaned the disk and deployed again, and everything worked.',
    qs: [
      { q: 'What did the pipeline show?', o: ['Success', 'Failure', 'Nothing'], a: 0, why: 'the pipeline showed success.' },
      { q: 'Why does the writer think the deployment failed after the pipeline?', o: ['The logs stop at two', 'The server was off', 'The team said so'], a: 0, why: 'because the logs stop at two in the morning.' },
      { q: 'Why can\'t it be a network problem?', o: ['Other services were fine', 'The network is new', 'There is no network'], a: 0, why: 'because the other services were fine.' },
      { q: 'What was the real reason?', o: ['The disk was full', 'A permission issue', 'A network problem'], a: 0, why: 'I looked at the disk, and it was full.' }
    ]
  },
  speak: ['He must be in a meeting.', 'It might be a network problem.', 'That can\'t be right.'],
  write: [{
    task: 'اكتب 4 جمل استنتاج عن مشكلة تقنية: دليل، استنتاج قوي (must)، احتمال (might)، واستنتاج مستحيل (can\'t).',
    must: ['must', 'might'], minWords: 16,
    sample: 'The server is slow. It must be a memory problem. It might be a network issue too. It cannot be the disk, because we cleaned it yesterday.'
  }],
  dictate: ['He must be in a meeting.', 'It might be a network problem.', 'That cannot be right.'],
  recall: [
    { ar: 'أكيد هو في اجتماع.', en: 'He must be in a meeting.' },
    { ar: 'يمكن تكون مشكلة شبكة.', en: 'It might be a network problem.' },
    { ar: 'ده مستحيل يكون صح.', en: 'That cannot be right.' }
  ]
});

window.LESSONS.push({
  id: 'b1-36', level: 'B1', unit: 'u9',
  title: 'Gerunds and infinitives',
  titleAr: 'الـ gerund والـ infinitive',
  goalAr: 'تعرف بعد كل فعل تيجي ing ولا to، وده اللي بيخلي جمل الشغل تبان طبيعية.',
  explain: [
    'بعض الأفعال بيجي بعدها <b>ing</b>: <b>enjoy, finish, avoid, suggest, mind, keep, practise</b>. <b>I enjoy working with Linux.</b> · <b>We finished testing the app.</b>',
    'وبعضها بيجي بعدها <b>to + فعل</b>: <b>want, need, decide, hope, plan, try, learn, agree, promise</b>. <b>I want to improve my English.</b> · <b>We decided to change the plan.</b>',
    'في أفعال بتاخد الاتنين بمعنى مختلف: <b>stop smoking</b> (تبطّل تدخين) ضد <b>stop to smoke</b> (توقف عشان تدخن)، و<b>remember to send</b> (تفتكر تبعت) ضد <b>remember sending</b> (تفتكر إنك بعت).',
    'بعد حروف الجر دايمًا <b>ing</b>: <b>before starting</b> · <b>after finishing</b> · <b>good at coding</b> · <b>interested in learning</b>. ودي قاعدة ثابتة مفيهاش استثناء تقريباً.',
    'كفاعل للجملة بنستخدم <b>ing</b>: <b>Learning English takes time.</b> مش To learn English takes time (صح لكن أقل طبيعية).'
  ],
  grammar: [
    { p: 'بعد حرف الجر', f: 'preposition + فعل + ing', ex: ['before starting', 'good at coding', 'interested in learning'] }
  ],
  vocab: [
    { w: 'enjoy', ar: 'يستمتع بـ', pos: 'verb', ex: 'I enjoy working with Linux.' },
    { w: 'avoid', ar: 'يتجنب', pos: 'verb', ex: 'We avoid changing the code on Friday.' },
    { w: 'suggest', ar: 'يقترح', pos: 'verb', ex: 'I suggest testing it first.' },
    { w: 'decide', ar: 'يقرر', pos: 'verb', ex: 'We decided to change the plan.' },
    { w: 'hope', ar: 'يأمل', pos: 'verb', ex: 'I hope to finish this week.' },
    { w: 'plan', ar: 'يخطط', pos: 'verb', ex: 'We plan to move to a new server.' },
    { w: 'practise', ar: 'يتمرن', pos: 'verb', ex: 'I practise speaking every day.' },
    { w: 'good at', ar: 'شاطر في', pos: 'phrase', ex: 'She is good at explaining things.' },
    { w: 'interested in', ar: 'مهتم بـ', pos: 'phrase', ex: 'I am interested in learning Kubernetes.' },
    { w: 'keep', ar: 'يستمر', pos: 'verb', ex: 'We keep improving the process.' }
  ],
  listen: [
    { t: 'I enjoy working with Linux and I want to learn Kubernetes.', q: 'What does he want to learn?', o: ['Kubernetes', 'Linux', 'Docker'], a: 0 },
    { t: 'We decided to change the plan after testing it.', q: 'When did they decide?', o: ['After testing', 'Before testing', 'During the test'], a: 0 },
    { t: 'I suggest testing it on Monday instead of Friday.', q: 'What is the suggestion?', o: ['Test on Monday', 'Test on Friday', 'Do not test'], a: 0 },
    { t: 'She is good at explaining complex problems.', q: 'What is she good at?', o: ['Explaining problems', 'Writing code', 'Managing people'], a: 0 }
  ],
  read: {
    title: 'How I learn new tools',
    text: 'I enjoy learning new tools, but I try to avoid starting many things at the same time. When I want to learn a new technology, I plan to spend thirty minutes a day on it. I usually start by reading the documentation, and then I practise building something small. I am interested in learning Kubernetes now, and I decided to take a course. I suggest starting with the basics before moving to the difficult parts. Learning slowly is better than stopping after a week.',
    qs: [
      { q: 'What does the writer enjoy?', o: ['Learning new tools', 'Teaching', 'Managing people'], a: 0, why: 'I enjoy learning new tools.' },
      { q: 'How much time does he plan to spend a day?', o: ['Thirty minutes', 'One hour', 'Two hours'], a: 0, why: 'I plan to spend thirty minutes a day on it.' },
      { q: 'What does he suggest?', o: ['Starting with the basics', 'Skipping the documentation', 'Learning everything at once'], a: 0, why: 'I suggest starting with the basics.' },
      { q: 'What is better than stopping after a week?', o: ['Learning slowly', 'Learning fast', 'Not learning'], a: 0, why: 'Learning slowly is better than stopping after a week.' }
    ]
  },
  speak: ['I enjoy working with Linux.', 'I want to learn Kubernetes.', 'She is good at explaining things.'],
  write: [{
    task: 'اكتب 4 جمل عن تعلمك: حاجة بتستمتع بيها (ing)، حاجة عايز تتعلمها (to)، وحاجة إنت شاطر فيها (good at + ing).',
    must: ['to'], minWords: 16,
    sample: 'I enjoy learning new tools. I want to learn Kubernetes this year. I am good at fixing problems. I plan to practise English every day.'
  }],
  dictate: ['I enjoy working with Linux.', 'I want to learn Kubernetes.', 'She is good at explaining things.'],
  recall: [
    { ar: 'أنا بحب أشتغل على لينكس.', en: 'I enjoy working with Linux.' },
    { ar: 'عايز أتعلم كوبرنيتس.', en: 'I want to learn Kubernetes.' },
    { ar: 'هي شاطرة في شرح المشاكل.', en: 'She is good at explaining problems.' }
  ]
});

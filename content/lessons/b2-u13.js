/* B2 · الوحدة 13 — الكتابة الاحترافية (دروس 51-54) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'b2-51', level: 'B2', unit: 'u13',
  title: 'Formal emails that get answers',
  titleAr: 'إيميلات رسمية بتجيب ردود',
  goalAr: 'تكتب إيميل شغل محترم: افتتاحية، طلب واضح، موعد نهائي، وختامية — والرد ييجي.',
  explain: [
    'الافتتاحية حسب العلاقة: <b>Dear Mr Hassan,</b> (رسمي جداً) · <b>Hello Sam,</b> (شغل عادي) · <b>Hi team,</b> (داخلي). والختامية: <b>Kind regards, / Best regards,</b> (رسمي) · <b>Best,</b> (خفيف).',
    'أول سطر بيحدد الغرض: <b>I am writing regarding the invoice from March.</b> · <b>I am writing to request access to the staging server.</b> متسيبش القارئ يخمن لحد السطر العاشر.',
    'الطلب بأدب لكن بوضوح: <b>Could you please send me the report by Thursday?</b> · <b>I would appreciate it if you could review the attached file.</b> · <b>Would it be possible to extend the deadline?</b>',
    'آخر سطرين: الخطوة الجاية + الشكر: <b>Please let me know if you need any further information. I look forward to your reply.</b> الإيميل الكويس قصير: سطر غرض، فقرة تفاصيل، سطر طلب، ختامية.'
  ],
  grammar: [
    { p: 'الطلب المهذب', f: 'Could you please + فعل | I would appreciate it if you could + فعل | Would it be possible to + فعل', ex: ['Could you please confirm the date?', 'I would appreciate it if you could call me.'] }
  ],
  vocab: [
    { w: 'regarding', ar: 'بخصوص', pos: 'preposition', ex: 'I am writing regarding your invoice.' },
    { w: 'attached', ar: 'مرفق', pos: 'adjective', ex: 'Please find the report attached.' },
    { w: 'request', ar: 'طلب / يطلب', pos: 'noun', ex: 'I have a small request.' },
    { w: 'deadline', ar: 'موعد نهائي', pos: 'noun', ex: 'Can we move the deadline to Friday?' },
    { w: 'follow up', ar: 'متابعة / يتابع', pos: 'phrase', ex: 'I am following up on my previous email.' },
    { w: 'appreciate', ar: 'يقدّر', pos: 'verb', ex: 'I would appreciate a quick reply.' },
    { w: 'confirm', ar: 'يؤكد', pos: 'verb', ex: 'Please confirm that you received the file.' },
    { w: 'inconvenience', ar: 'إزعاج / مشقة', pos: 'noun', ex: 'Sorry for any inconvenience.' },
    { w: 'at your earliest convenience', ar: 'في أقرب وقت يناسبك', pos: 'phrase', ex: 'Please reply at your earliest convenience.' },
    { w: 'look forward to', ar: 'يتطلع لـ', pos: 'phrase', ex: 'I look forward to hearing from you.' }
  ],
  listen: [
    { t: 'I am writing to request access to the test environment for our new engineer.', q: 'What does the writer want?', o: ['Access to the test environment', 'A new engineer', 'A new environment'], a: 0 },
    { t: 'Could you please confirm the delivery date by the end of the week?', q: 'What is the deadline for confirmation?', o: ['End of the week', 'Today', 'Next month'], a: 0 },
    { t: 'I am following up on my email from last Monday, which may have been missed.', q: 'Why is this email being sent?', o: ['The first email got no reply', 'To say thank you', 'To cancel a request'], a: 0 },
    { t: 'I would appreciate it if you could review the attached proposal before our call.', q: 'What should happen before the call?', o: ['Reviewing the proposal', 'Sending a file', 'Writing a proposal'], a: 0 }
  ],
  read: {
    title: 'An email chain that works',
    text: 'Dear Mr Karim, I am writing regarding the maintenance window for the payment system. Our team needs to restart the servers, and we would like to schedule this outside business hours. Could you please confirm whether Sunday between 2 and 4 AM is acceptable on your side? I have attached a short plan of the steps and the expected downtime of fifteen minutes. I would appreciate it if you could forward this to your operations team, as they may prefer a different time. Please let me know by Thursday so we can prepare. Sorry for any inconvenience, and thank you for your cooperation. Kind regards, Sara Adel, DevOps Engineer. --- Reply: Hello Sara, Thank you for the clear plan. Sunday 2-4 AM works for us, and I have informed our operations team. Please send a reminder on Saturday. Best regards, Karim.',
    qs: [
      { q: 'What is the purpose of Sara\'s first sentence?', o: ['State the topic immediately', 'Introduce herself', 'Apologise'], a: 0, why: 'I am writing regarding the maintenance window for the payment system.' },
      { q: 'What is attached?', o: ['A plan of steps and expected downtime', 'An invoice', 'A contract'], a: 0, why: 'I have attached a short plan of the steps and the expected downtime.' },
      { q: 'What does Sara ask Karim to do with the email?', o: ['Forward it to his operations team', 'Delete it', 'Print it'], a: 0, why: 'I would appreciate it if you could forward this to your operations team.' },
      { q: 'What does Karim ask for in his reply?', o: ['A reminder on Saturday', 'A different time', 'A longer plan'], a: 0, why: 'Please send a reminder on Saturday.' }
    ]
  },
  speak: ['I am writing regarding the maintenance window.', 'Could you please confirm the date by Thursday?', 'I look forward to your reply.'],
  write: [{
    task: 'اكتب إيميل رسمي كامل (افتتاحية، غرض، طلب بموعد نهائي، ختامية) تطلب فيه من عميل مراجعة ملف مرفق قبل اجتماع.',
    must: ['could you please', 'regards'], minWords: 55,
    sample: 'Dear Mr Samy, I am writing regarding our meeting next Tuesday. I have attached the new proposal for the network upgrade. Could you please review it before the meeting and send me your comments by Monday at noon? This will help us use the meeting time well. Please let me know if any part is unclear. I look forward to your reply. Kind regards, Zeyad'
  }],
  dictate: ['I am writing regarding your invoice from March.', 'Could you please confirm the date by Thursday?', 'I look forward to hearing from you.'],
  recall: [
    { ar: 'أنا بكتب بخصوص الفاتورة.', en: 'I am writing regarding the invoice.' },
    { ar: 'ممكن من فضلك تبعتلي التقرير قبل الخميس؟', en: 'Could you please send me the report by Thursday?' },
    { ar: 'مستني ردك.', en: 'I look forward to your reply.' }
  ]
});

window.LESSONS.push({
  id: 'b2-52', level: 'B2', unit: 'u13',
  title: 'Reports and postmortems',
  titleAr: 'التقارير والـ postmortem',
  goalAr: 'تكتب تقرير حادثة محترم: حقائق بلا لوم، ترتيب زمني، سبب جذري، وخطوات منع التكرار.',
  explain: [
    'قاعدة الـ postmortem الذهبية: <b>blameless</b> — بنكتب عن الأحداث مش عن الأشخاص. <b>The deploy started at 14:00.</b> مش <b>Ahmed broke everything.</b> المبني للمجهول صديقك هنا.',
    'هيكل التقرير: <b>Summary</b> (سطرين: إيه اللي حصل وأثره) · <b>Timeline</b> (ترتيب زمني بالساعات) · <b>Root cause</b> (السبب الحقيقي) · <b>Action items</b> (إيه اللي هيتعمل عشان متتكررش).',
    'لغة الحقائق: <b>At 14:03, error rates began to rise. The service was restored at 14:40. Approximately two thousand users were affected.</b> أرقام وأزمنة، مش مشاعر.',
    'السبب الجذري بسؤال "ليه" خمس مرات: الخدمة وقعت → ليه؟ الديسك ملأ → ليه؟ اللوجز مكبرتش → ليه؟ ... لحد ما توصل لسبب ممكن يتصلح. <b>The root cause was a missing log rotation setting.</b>'
  ],
  grammar: [
    { p: 'لغة التقرير', f: 'مبني للمجهول + أزمنة دقيقة | was/were + affected/restored/identified | The root cause was...', ex: ['The issue was identified at 14:05.', 'Approximately 2,000 users were affected.', 'The root cause was a full disk.'] }
  ],
  vocab: [
    { w: 'postmortem', ar: 'تقرير ما بعد الحادثة', pos: 'noun', ex: 'We wrote a postmortem after the outage.' },
    { w: 'blameless', ar: 'بلا لوم', pos: 'adjective', ex: 'Our postmortems are blameless.' },
    { w: 'timeline', ar: 'خط زمني', pos: 'noun', ex: 'The timeline shows three key events.' },
    { w: 'root cause', ar: 'السبب الجذري', pos: 'noun', ex: 'The root cause was not what we expected.' },
    { w: 'impact', ar: 'أثر / تأثير', pos: 'noun', ex: 'The impact was limited to mobile users.' },
    { w: 'affected', ar: 'متأثر', pos: 'adjective', ex: 'Two thousand users were affected.' },
    { w: 'restore', ar: 'يستعيد الخدمة', pos: 'verb', ex: 'Service was restored within forty minutes.' },
    { w: 'action item', ar: 'إجراء متابعة', pos: 'noun', ex: 'Each action item has an owner and a date.' },
    { w: 'recurrence', ar: 'تكرار', pos: 'noun', ex: 'These steps will prevent a recurrence.' },
    { w: 'contributing factor', ar: 'عامل مساعد', pos: 'noun', ex: 'A contributing factor was the missing alert.' }
  ],
  listen: [
    { t: 'The issue was identified at 14:05 and resolved by 14:40.', q: 'How long did it take?', o: ['Thirty-five minutes', 'One hour', 'Five minutes'], a: 0 },
    { t: 'The root cause was a missing log rotation setting on the main server.', q: 'What caused the incident?', o: ['A missing setting', 'A hacker', 'A power cut'], a: 0 },
    { t: 'A contributing factor was that the alert went to an unused email address.', q: 'What made things worse?', o: ['Alerts went to an unused address', 'The server was old', 'The team was asleep'], a: 0 },
    { t: 'Each action item has an owner and a deadline.', q: 'What do action items have?', o: ['An owner and a deadline', 'A price', 'A meeting'], a: 0 }
  ],
  read: {
    title: 'Postmortem: payment service outage, 12 May',
    text: 'Summary: Between 14:03 and 14:40 on 12 May, the payment service was unavailable. Approximately 2,000 users were affected, and 340 payments failed. Service was fully restored by 14:40. Timeline: At 14:03, error rates began to rise. At 14:05, the on-call engineer was alerted and began investigating. At 14:20, the disk was found to be completely full. At 14:32, old log files were deleted, and at 14:40 the service recovered. Root cause: Log rotation had been disabled during a configuration change three weeks earlier. Logs grew until the disk was full, which stopped the payment process. A contributing factor was the absence of a disk-space alert on that server. Action items: First, log rotation will be re-enabled and tested on all servers by Friday (owner: M. Adel). Second, disk-space alerts will be added to every production server within two weeks (owner: S. Kamal). Third, a weekly check of alert coverage will be added to the team calendar. This incident was nobody\'s fault; it was a gap in our process, and gaps in processes can be closed.',
    qs: [
      { q: 'How many payments failed?', o: ['340', '2,000', '14'], a: 0, why: '340 payments failed.' },
      { q: 'What was the root cause?', o: ['Disabled log rotation', 'A full disk by itself', 'A bad deploy that day'], a: 0, why: 'Log rotation had been disabled during a configuration change three weeks earlier.' },
      { q: 'Why did nobody notice the disk filling?', o: ['No disk-space alert on that server', 'Alerts were ignored', 'The engineer was away'], a: 0, why: 'the absence of a disk-space alert on that server.' },
      { q: 'Why is the last sentence important?', o: ['It keeps the report blameless and focuses on process', 'It blames the engineer', 'It ends the report politely'], a: 0, why: 'it was a gap in our process, and gaps in processes can be closed.' }
    ]
  },
  speak: ['The issue was identified at 14:05.', 'The root cause was a missing setting.', 'Approximately two thousand users were affected.'],
  write: [{
    task: 'اكتب postmortem قصير (7-8 جمل) لحادثة متخيلة: Summary بتوقيتات، root cause، contributing factor، و 3 action items.',
    must: ['root cause', 'action item'], minWords: 60,
    sample: 'Summary: On Monday between 09:10 and 09:45, the website was slow or unavailable for approximately 800 users. Timeline: At 09:10, response times began to rise. At 09:20, the database was identified as the bottleneck. At 09:45, the slow queries were stopped and service recovered. Root cause: a new report ran heavy queries during business hours. A contributing factor was the lack of a test on a full-size database. Action items: the report will run at night, heavy queries will be reviewed before release, and a database alert will be added this week.'
  }],
  dictate: ['The service was restored at 14:40.', 'The root cause was a missing setting.', 'Each action item has an owner and a deadline.'],
  recall: [
    { ar: 'حوالي ألفين مستخدم تأثروا.', en: 'Approximately two thousand users were affected.' },
    { ar: 'السبب الجذري كان إعداد ناقص.', en: 'The root cause was a missing setting.' },
    { ar: 'الخدمة رجعت خلال أربعين دقيقة.', en: 'Service was restored within forty minutes.' }
  ]
});

window.LESSONS.push({
  id: 'b2-53', level: 'B2', unit: 'u13',
  title: 'Proposals and documentation',
  titleAr: 'المقترحات والتوثيق',
  goalAr: 'تكتب مقترح تقني يقنع الإدارة، وتوثيق يقراه المهندس اللي بعدك من غير ما يسألك.',
  explain: [
    'المقترح الفاشل بيبدأ بالتقنية؛ الناجح بيبدأ بالمشكلة: <b>Problem → Proposed solution → Cost → Benefits → Risks → Recommendation</b>. الإدارة بتقول ليه قبل إزاي.',
    'لغة الإقناع المحسوبة: <b>We propose replacing the mail server within three months.</b> · <b>This would reduce costs by approximately twenty percent.</b> · <b>The main risk is... which can be mitigated by...</b>',
    'التوثيق الكويس بيجاوب تلات أسئلة بالترتيب: <b>What is this? How do I run it? What do I do when it breaks?</b> والأمثلة أهم من الشرح: أمر واحد جاهز للنسخ يساوي فقرة.',
    'جمل توثيق جاهزة: <b>This service handles... / To install, run... / Prerequisites: ... / If X fails, check... / Known limitations: ...</b>'
  ],
  grammar: [
    { p: 'لغة المقترح', f: 'We propose + ing | This would + فعل | The main risk is... mitigated by...', ex: ['We propose moving to a larger server.', 'This would cut response times in half.', 'The risk is downtime, mitigated by migrating at night.'] }
  ],
  vocab: [
    { w: 'proposal', ar: 'مقترح', pos: 'noun', ex: 'The proposal was approved by management.' },
    { w: 'prerequisites', ar: 'متطلبات مسبقة', pos: 'noun', ex: 'Prerequisites: Docker and a valid API key.' },
    { w: 'benefit', ar: 'فائدة', pos: 'noun', ex: 'The main benefit is lower cost.' },
    { w: 'feasible', ar: 'ممكن التنفيذ', pos: 'adjective', ex: 'A full rewrite is not feasible this year.' },
    { w: 'outweigh', ar: 'يفوق في الأهمية', pos: 'verb', ex: 'The benefits outweigh the risks.' },
    { w: 'stakeholder', ar: 'صاحب مصلحة', pos: 'noun', ex: 'All stakeholders reviewed the proposal.' },
    { w: 'known limitations', ar: 'قيود معروفة', pos: 'phrase', ex: 'Known limitations: no offline mode.' },
    { w: 'step-by-step', ar: 'خطوة بخطوة', pos: 'adjective', ex: 'A step-by-step guide is included.' },
    { w: 'deprecate', ar: 'يلغي تدريجياً', pos: 'verb', ex: 'The old API will be deprecated in June.' },
    { w: 'rollout', ar: 'طرح تدريجي', pos: 'noun', ex: 'The rollout will start with ten percent of users.' }
  ],
  listen: [
    { t: 'We propose replacing the backup system within two months.', q: 'What is proposed?', o: ['Replacing the backup system', 'Buying new servers', 'Hiring staff'], a: 0 },
    { t: 'This would reduce storage costs by approximately forty percent.', q: 'What is the expected benefit?', o: ['Forty percent lower storage costs', 'Faster servers', 'Fewer staff'], a: 0 },
    { t: 'The main risk is data loss during migration, which can be mitigated by running both systems in parallel for two weeks.', q: 'How is the risk handled?', o: ['Running both systems in parallel', 'Ignoring it', 'Migrating at night'], a: 0 },
    { t: 'Prerequisites: a valid API key and version 2.0 or higher.', q: 'What do you need before starting?', o: ['An API key and version 2.0+', 'A password', 'Admin rights'], a: 0 }
  ],
  read: {
    title: 'Proposal: replace the backup system',
    text: 'Problem: Our current backup system takes nine hours every night and has failed silently twice this year. Proposed solution: We propose replacing it with a managed backup service within two months. Cost: The service costs approximately four hundred dollars per month, about one third of what the current system costs in engineer time. Benefits: Backups would complete in under one hour, restores would be tested automatically every week, and the team would recover roughly ten hours per month. Risks: The main risk is data loss during migration, which can be mitigated by running both systems in parallel for two weeks before the switch. A secondary risk is vendor dependence; this is reduced by keeping a monthly export in our own storage. Recommendation: The benefits clearly outweigh the risks. We recommend approving the proposal and starting the rollout with non-critical data in the first week of next month. The old system will be deprecated only after four clean restore tests.',
    qs: [
      { q: 'Why does the proposal start with a problem?', o: ['Decision makers need the reason before the method', 'It is a tradition', 'To fill space'], a: 0, why: 'Problem comes first: nine hours every night and silent failures.' },
      { q: 'What is the main benefit of the new service?', o: ['Fast backups with automatic restore tests', 'It is free', 'It needs no internet'], a: 0, why: 'Backups would complete in under one hour, restores would be tested automatically.' },
      { q: 'How will the migration risk be mitigated?', o: ['Both systems run in parallel for two weeks', 'Migrating everything at once', 'Skipping tests'], a: 0, why: 'running both systems in parallel for two weeks before the switch.' },
      { q: 'When will the old system be deprecated?', o: ['After four clean restore tests', 'Immediately', 'Next year'], a: 0, why: 'deprecated only after four clean restore tests.' }
    ]
  },
  speak: ['We propose replacing the backup system within two months.', 'The benefits outweigh the risks.', 'The main risk can be mitigated by running both systems in parallel.'],
  write: [{
    task: 'اكتب مقترح قصير (8 جمل) بصيغة: Problem / Proposed solution / Cost / Benefits / Risks / Recommendation عن تحسين في شغلك.',
    must: ['we propose', 'risk'], minWords: 60,
    sample: 'Problem: our tests take two hours, so engineers run them rarely. Proposed solution: we propose splitting the test suite and running it in parallel. Cost: about one week of work. Benefits: tests would finish in fifteen minutes, which means more frequent runs and fewer bugs. Risks: the main risk is unstable parallel tests, which can be mitigated by fixing the five slowest tests first. Recommendation: approve one week of work this month. The benefits outweigh the risks.'
  }],
  dictate: ['We propose replacing the mail server.', 'The benefits outweigh the risks.', 'Known limitations: no offline mode.'],
  recall: [
    { ar: 'إحنا بنقترح استبدال نظام النسخ الاحتياطي.', en: 'We propose replacing the backup system.' },
    { ar: 'الفوايد بتفوق المخاطر.', en: 'The benefits outweigh the risks.' },
    { ar: 'الخطر الأساسي ممكن يتقلل بتشغيل النظامين مع بعض.', en: 'The main risk can be mitigated by running both systems in parallel.' }
  ]
});

window.LESSONS.push({
  id: 'b2-54', level: 'B2', unit: 'u13',
  title: 'Summarising and paraphrasing',
  titleAr: 'التلخيص وإعادة الصياغة',
  goalAr: 'تقول نفس المعنى بكلامك — أهم مهارة في الكتابة والامتحانات والمذاكرة من مصادر أجنبية.',
  explain: [
    'إعادة الصياغة = نفس المعنى + كلمات وتركيب مختلف. الأصل: <b>The migration failed because the team lacked experience.</b> إعادة صياغة: <b>A lack of experience caused the migration to fail.</b> / <b>The migration did not succeed due to the team\'s inexperience.</b>',
    'الأدوات: مرادفات (<b>fail → not succeed / be unsuccessful</b>) · تغيير نوع الكلمة (<b>failed (verb) → the failure (noun)</b>) · عكس النفي (<b>was not ready → was incomplete</b>) · مبني للمجهول (<b>we tested it → it was tested</b>).',
    'التلخيص بيشيل التفاصيل ويسيب العمود الفقري: مثال وجملة داعمة يتحولوا لفكرة واحدة. الأصل 60 كلمة ← ملخص 15 كلمة. جملة الافتتاح: <b>The article argues that... / According to the report, ...</b>',
    'التحذير المهني: إعادة الصياغة مش تغيير كلمتين — لازم التركيب نفسه يتغير، وإلا ده نسخ. وفي الكتابة الأكاديمية لازم تنسب الفكرة لصاحبها: <b>According to Smith (2023), ...</b>'
  ],
  grammar: [
    { p: 'تقنيات إعادة الصياغة', f: 'synonym | word form (verb→noun) | voice (active↔passive) | negation flip', ex: ['We solved the problem → The problem was solved.', 'It was unsuccessful → It did not succeed.'] }
  ],
  vocab: [
    { w: 'paraphrase', ar: 'يعيد الصياغة', pos: 'verb', ex: 'Paraphrase the sentence without changing its meaning.' },
    { w: 'summarise', ar: 'يلخص', pos: 'verb', ex: 'Summarise the article in three sentences.' },
    { w: 'according to', ar: 'حسب / وفقاً لـ', pos: 'preposition', ex: 'According to the report, sales grew.' },
    { w: 'in other words', ar: 'بمعنى آخر', pos: 'phrase', ex: 'In other words, the plan failed.' },
    { w: 'essentially', ar: 'في الجوهر', pos: 'adverb', ex: 'The two tools are essentially the same.' },
    { w: 'to put it simply', ar: 'ببساطة', pos: 'phrase', ex: 'To put it simply, we ran out of money.' },
    { w: 'source', ar: 'مصدر', pos: 'noun', ex: 'Always name your sources.' },
    { w: 'plagiarism', ar: 'انتحال / سرقة أدبية', pos: 'noun', ex: 'Copying sentences without credit is plagiarism.' },
    { w: 'condense', ar: 'يكثف / يختصر', pos: 'verb', ex: 'Condense the report into one page.' },
    { w: 'rephrase', ar: 'يعيد صياغة', pos: 'verb', ex: 'Could you rephrase that question?' }
  ],
  listen: [
    { t: 'In other words, we cannot afford both projects.', q: 'What is the speaker doing?', o: ['Restating the point simply', 'Adding new information', 'Changing the subject'], a: 0 },
    { t: 'According to the report, remote workers are twenty percent more productive.', q: 'What does the report claim?', o: ['Remote workers are more productive', 'Office workers are faster', 'Productivity fell'], a: 0 },
    { t: 'The two systems are essentially the same; only the price differs.', q: 'What is the main difference?', o: ['The price', 'The quality', 'The speed'], a: 0 },
    { t: 'To put it simply, the server could not handle the load.', q: 'What happened?', o: ['The server failed under load', 'The server was upgraded', 'The load decreased'], a: 0 }
  ],
  read: {
    title: 'How to read a book in one hour',
    text: 'Speed reading is essentially summarising with your eyes. According to reading researchers, most of a non-fiction book\'s value sits in a small number of core ideas, usually fewer than ten. The rest is evidence, stories and repetition — useful the first time, skippable on review. To condense a book quickly, read the introduction and conclusion first; authors usually state their main argument in both. Then read the first and last paragraph of each chapter, and the first sentence of each section. When a paragraph begins with "for example" or "for instance", it can usually be skipped on the first pass, because examples support ideas rather than add new ones. Take notes in your own words; this is the crucial step, because writing a paraphrase forces your brain to process the idea, while copying sentences does not. In other words, if you cannot paraphrase a chapter, you have not understood it. To put it simply: read the skeleton, not the flesh.',
    qs: [
      { q: 'According to researchers, where is most of a book\'s value?', o: ['In fewer than ten core ideas', 'In the examples', 'In the last page'], a: 0, why: 'most of a non-fiction book\'s value sits in a small number of core ideas, usually fewer than ten.' },
      { q: 'Which paragraphs can be skipped on a first pass?', o: ['Ones starting with for example', 'First paragraphs', 'Conclusions'], a: 0, why: 'When a paragraph begins with "for example"... it can usually be skipped.' },
      { q: 'Why should notes be in your own words?', o: ['Paraphrasing forces understanding', 'It is faster', 'It looks better'], a: 0, why: 'writing a paraphrase forces your brain to process the idea, while copying sentences does not.' },
      { q: 'What is the test of understanding a chapter?', o: ['Being able to paraphrase it', 'Reading it twice', 'Memorising a sentence'], a: 0, why: 'if you cannot paraphrase a chapter, you have not understood it.' }
    ]
  },
  speak: ['In other words, the plan failed.', 'According to the report, sales grew by ten percent.', 'To put it simply, we ran out of time.'],
  write: [{
    task: 'الأصل: "The project failed because the team did not have enough time or experience." أعد صياغته بثلاث طرق مختلفة، وبعدين لخّص فكرة المقال اللي فوق في جملتين.',
    must: ['according to'], minWords: 40,
    sample: 'A lack of time and experience caused the project to fail. The project was unsuccessful due to insufficient time and experience. The project did not succeed because the team was short of both time and experience. According to the article, most of a book\'s value is in a few core ideas. In other words, read the skeleton and take notes in your own words.'
  }],
  dictate: ['In other words, we ran out of money.', 'According to the report, remote work increased.', 'The two tools are essentially the same.'],
  recall: [
    { ar: 'بمعنى آخر، الخطة فشلت.', en: 'In other words, the plan failed.' },
    { ar: 'حسب التقرير، المبيعات زادت.', en: 'According to the report, sales grew.' },
    { ar: 'ببساطة، الفلوس خلصت.', en: 'To put it simply, we ran out of money.' }
  ]
});

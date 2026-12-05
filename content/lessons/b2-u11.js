/* B2 · الوحدة 11 — الدقة والأسلوب (دروس 41-45) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'b2-41', level: 'B2', unit: 'u11',
  title: 'Third and mixed conditionals',
  titleAr: 'الشرط الثالث والمختلط',
  goalAr: 'تتكلم عن الماضي اللي ممكن يحصل بشكل مختلف، وتوصل ندم أو لوم من غير ما تقول sorry.',
  explain: [
    'الشرط الثالث بيتكلم عن ماضي خلاص ميترجعش: <b>If + past perfect, would have + تصريف ثالث</b>. <b>If we had tested the backup, we would have caught the bug.</b> لو كنا اختبرنا النسخة الاحتياطية، كنا هنلاقي المشكلة.',
    'الشرط المختلط بيربط ماضي بحاضر: <b>If we had documented the system, the new engineer would not be lost now.</b> الحدث قديم، لكن النتيجة شغالة لحد دلوقتي: <b>would + فعل</b> مش would have.',
    'في الكلام بنختصر: <b>If we\'d tested it, we\'d have caught it.</b> وفي الكتابة الرسمية خلي بالك من الشكل الكامل، الاختصارات مش مكانها تقرير.',
    'بدائل مهمة: <b>Had we tested the backup, ...</b> (بدون if، شكل رسمي جداً) · <b>But for the power cut, the deploy would have finished.</b> (لولا انقطاع الكهرباء).'
  ],
  grammar: [
    { p: 'الشرط الثالث', f: 'If + had + تصريف ثالث , would have + تصريف ثالث', ex: ['If you had asked, I would have helped.', 'If the alert had fired, we would have acted sooner.'] },
    { p: 'الشرط المختلط', f: 'If + had + تصريف ثالث , would + فعل (نتيجة في الحاضر)', ex: ['If I had saved the file, I would not be worried now.', 'Had we planned better, the project would be finished by now.'] }
  ],
  vocab: [
    { w: 'hindsight', ar: 'بعد ما حصل بقيت فاهم', pos: 'noun', ex: 'In hindsight, we should have waited.' },
    { w: 'preventable', ar: 'كان ممكن يتمنع', pos: 'adjective', ex: 'The outage was completely preventable.' },
    { w: 'overlook', ar: 'يفوته / يغفل', pos: 'verb', ex: 'We had overlooked one small detail.' },
    { w: 'consequence', ar: 'نتيجة / عاقبة', pos: 'noun', ex: 'Nobody expected this consequence.' },
    { w: 'regret', ar: 'يندم', pos: 'verb', ex: 'I regret not writing the tests first.' },
    { w: 'blame', ar: 'يلوم / اللوم', pos: 'verb', ex: 'Do not blame the new engineer.' },
    { w: 'inevitable', ar: 'محتوم / مش ممكن يتمنع', pos: 'adjective', ex: 'Some failures are inevitable.' },
    { w: 'mitigate', ar: 'يخفف من ضرر', pos: 'verb', ex: 'A backup would have mitigated the risk.' },
    { w: 'root cause', ar: 'السبب الجذري', pos: 'phrase', ex: 'The root cause was a full disk.' },
    { w: 'lesson learned', ar: 'درس مستفاد', pos: 'phrase', ex: 'The lesson learned is to test restores, not just backups.' }
  ],
  listen: [
    { t: 'If we had tested the restore, we would have found the problem earlier.', q: 'Did they test the restore?', o: ['No, and the problem appeared late', 'Yes, and it worked', 'Yes, but it failed'], a: 0 },
    { t: 'Had the alert fired, the team would have reacted in minutes.', q: 'What does this mean?', o: ['The alert did not fire', 'The team reacted in minutes', 'The alert was too slow'], a: 0 },
    { t: 'If the documentation existed, the new engineer would not be stuck now.', q: 'What is the current situation?', o: ['The engineer is stuck because there is no documentation', 'The engineer finished the task', 'The documentation is excellent'], a: 0 },
    { t: 'But for the power cut, the deployment would have finished on time.', q: 'Why was the deployment late?', o: ['A power cut', 'A slow network', 'A missing file'], a: 0 }
  ],
  read: {
    title: 'The incident that taught us everything',
    text: 'Last month we lost two hours of data. In hindsight, the incident was completely preventable. If we had tested the restore process, we would have discovered that the backups were incomplete. But we had overlooked one detail: the backup script ran every night, but nobody checked whether the files could actually be restored. Had the monitoring alert fired, we would have reacted in minutes, but the alert itself had a small bug. If the old engineer had written documentation, the team would not be so dependent on one person now. The lesson learned is simple: a backup you have never restored is not a backup. We now test restores every month, and we document every important decision. Some failures are inevitable, but this one was not.',
    qs: [
      { q: 'What was the main reason the incident was preventable?', o: ['The restore process was never tested', 'The server was too old', 'The team was too small'], a: 0, why: 'If we had tested the restore process, we would have discovered that the backups were incomplete.' },
      { q: 'Why did the team not react in minutes?', o: ['The monitoring alert had a bug', 'The phones were off', 'The incident was at night'], a: 0, why: 'the alert itself had a small bug.' },
      { q: 'What is the effect of the missing documentation today?', o: ['The team depends on one person', 'The team works faster', 'The team hired more people'], a: 0, why: 'the team would not be so dependent on one person now.' },
      { q: 'What is the lesson learned?', o: ['Test restores, not just backups', 'Buy faster servers', 'Write fewer scripts'], a: 0, why: 'a backup you have never restored is not a backup.' }
    ]
  },
  speak: ['If we had tested the restore, we would have found the problem.', 'Had the alert fired, we would have reacted in minutes.', 'If the documentation existed, he would not be stuck now.'],
  write: [{
    task: 'اكتب فقرة postmortem قصيرة (6 جمل): إيه اللي حصل، وجملتين شرط ثالث عن اللي كان ممكن يتعمل، وشرط مختلط عن الوضع الحالي، ودرس مستفاد.',
    must: ['would have', 'if we had'], minWords: 40,
    sample: 'We lost one hour of service on Tuesday. If we had checked the disk space, we would have seen the problem coming. If the alert had fired, we would have reacted faster. If we had fixed this last month, our users would trust us more today. The lesson learned is that monitoring needs monitoring too.'
  }],
  dictate: ['If we had tested the restore, we would have caught the bug.', 'Had we planned better, the project would be finished by now.', 'But for the power cut, the deploy would have finished.'],
  recall: [
    { ar: 'لو كنا اختبرنا النسخة الاحتياطية، كنا هنلاقي المشكلة.', en: 'If we had tested the backup, we would have found the problem.' },
    { ar: 'لو كان كتب توثيق، المهندس الجديد مكانش هيتوه دلوقتي.', en: 'If he had written documentation, the new engineer would not be lost now.' },
    { ar: 'المشكلة دي كان ممكن تتمنع تماماً.', en: 'This incident was completely preventable.' }
  ]
});

window.LESSONS.push({
  id: 'b2-42', level: 'B2', unit: 'u11',
  title: 'Advanced passives and have something done',
  titleAr: 'المبني للمجهول المتقدم و have something done',
  goalAr: 'تستخدم المبني للمجهول باحتراف في التقارير، وتقول "خَلّيت حد يعملها" بصيغة have something done.',
  explain: [
    'المبني للمجهول في التقارير الرسمية بيشيل الفاعل لما يكون مش مهم أو معروف: <b>The server was restarted at 3 AM.</b> · <b>Several files were deleted.</b> الشكل ده محايد ورسمي، عشان كده بيتكتب بيه الـ incident reports.',
    'صيغ متقدمة: <b>It is believed that the attack started on Monday.</b> · <b>The system is said to be stable.</b> · <b>He is reported to have fixed the issue.</b> دي أشكال بتلاقيها في الأخبار والتقارير.',
    '<b>have something done</b> معناها إن حد تاني عملك الحاجة: <b>We had the server upgraded.</b> (فريق تاني عمل الترقية) · <b>I had my laptop repaired.</b> انت ما عملتش حاجة بنفسك.',
    'وفي شكل للمشاكل: <b>We had our data stolen.</b> حصلت لنا حاجة وحشة من غير إرادتنا. السياق هو اللي بيحدد المعنى.'
  ],
  grammar: [
    { p: 'مجهول رسمي', f: 'It is believed/said/reported that + جملة | subject + is said to + فعل', ex: ['It is believed that the bug is old.', 'The tool is said to be reliable.'] },
    { p: 'have something done', f: 'have + مفعول + تصريف ثالث', ex: ['We had the database moved to a bigger server.', 'I had my car washed.'] }
  ],
  vocab: [
    { w: 'it is believed', ar: 'من المعتقد أن', pos: 'phrase', ex: 'It is believed that the cause was human error.' },
    { w: 'reportedly', ar: 'حسب ما اتقال', pos: 'adverb', ex: 'The service was reportedly down for an hour.' },
    { w: 'undergo', ar: 'يمر بـ / يخضع لـ', pos: 'verb', ex: 'The system is undergoing maintenance.' },
    { w: 'outsource', ar: 'يسند الشغل لجهة خارجية', pos: 'verb', ex: 'We outsourced the design work.' },
    { w: 'allegedly', ar: 'زعماً / على حد الزعم', pos: 'adverb', ex: 'The data was allegedly sold to a third party.' },
    { w: 'maintenance', ar: 'صيانة', pos: 'noun', ex: 'The site is down for scheduled maintenance.' },
    { w: 'decommission', ar: 'يطلع من الخدمة', pos: 'verb', ex: 'The old server was decommissioned last week.' },
    { w: 'third party', ar: 'طرف خارجي', pos: 'noun', ex: 'The audit was done by a third party.' },
    { w: 'be subject to', ar: 'خاضع لـ', pos: 'phrase', ex: 'All changes are subject to review.' },
    { w: 'carry out', ar: 'ينفذ', pos: 'phrasal verb', ex: 'The migration was carried out overnight.' }
  ],
  listen: [
    { t: 'We had the database moved to a bigger server last weekend.', q: 'Who moved the database?', o: ['Someone else did it for the team', 'The speaker did it alone', 'Nobody moved it'], a: 0 },
    { t: 'It is believed that the attack started before Monday.', q: 'What do people think?', o: ['The attack started before Monday', 'The attack started on Monday', 'There was no attack'], a: 0 },
    { t: 'The old server was decommissioned and replaced.', q: 'What happened to the old server?', o: ['It was taken out of service', 'It was upgraded', 'It was sold'], a: 0 },
    { t: 'We had our test data deleted by mistake.', q: 'What happened?', o: ['Something bad happened to them', 'They deleted data on purpose', 'They made a backup'], a: 0 }
  ],
  read: {
    title: 'Quarterly infrastructure report',
    text: 'During the third quarter, several major changes were carried out. The main database was moved to a larger server, and the oldest machines were decommissioned. The migration was completed overnight to avoid user impact, and no data was lost. It is believed that performance improved by about thirty percent, although this has not been officially confirmed. The security audit was performed by a third party; its results are said to be positive, but the final report has not been published yet. We also had the office network upgraded by an external company, because our team was busy with the product launch. Two incidents were recorded: in one of them, we had some test data deleted by mistake, but it was restored from backup within an hour. All changes remain subject to monthly review.',
    qs: [
      { q: 'Who moved the database?', o: ['The text does not say', 'An external company', 'The security team'], a: 0, why: 'The passive "was moved" does not name who did it.' },
      { q: 'Is the thirty percent improvement confirmed?', o: ['No, it is not officially confirmed', 'Yes, completely', 'Yes, by the third party'], a: 0, why: 'although this has not been officially confirmed.' },
      { q: 'Why did an external company upgrade the network?', o: ['The team was busy with the product launch', 'The team had no skills', 'It was cheaper'], a: 0, why: 'because our team was busy with the product launch.' },
      { q: 'What happened with the deleted test data?', o: ['It was restored within an hour', 'It was lost forever', 'It was sold'], a: 0, why: 'it was restored from backup within an hour.' }
    ]
  },
  speak: ['We had the database moved to a bigger server.', 'It is believed that the attack started on Monday.', 'The migration was carried out overnight.'],
  write: [{
    task: 'اكتب ملخص رسمي (5-6 جمل) عن تغييرات حصلت في نظام، استخدم 3 صيغ مبني للمجهول وجملة have something done.',
    must: ['was', 'had the'], minWords: 40,
    sample: 'Last week, the main server was upgraded and the old logs were archived. The deployment was carried out at night to avoid downtime. It is believed that response times improved by twenty percent. We had the firewall rules reviewed by an external expert. All changes were documented and are subject to review.'
  }],
  dictate: ['We had the server upgraded last weekend.', 'It is believed that the cause was human error.', 'The migration was carried out overnight.'],
  recall: [
    { ar: 'إحنا خلّينا شركة خارجية ترقي الشبكة.', en: 'We had the network upgraded by an external company.' },
    { ar: 'من المعتقد إن الأداء اتحسن بنسبة ثلاثين في المية.', en: 'It is believed that performance improved by thirty percent.' },
    { ar: 'السيرفر القديم اتشال من الخدمة.', en: 'The old server was decommissioned.' }
  ]
});

window.LESSONS.push({
  id: 'b2-43', level: 'B2', unit: 'u11',
  title: 'Emphasis: cleft sentences and inversion',
  titleAr: 'التأكيد: جمل الانقسام والقلب',
  goalAr: 'تركّز على أهم جزء في الجملة بأسلوب إنجليزي أصيل، بدل ما تعتمد على نبرة صوتك بس.',
  explain: [
    'جملة الانقسام (cleft): <b>What we need is more time.</b> · <b>It was the cache that caused the problem.</b> · <b>What happened was that the disk filled up.</b> الشكل ده بيحط المعلومة المهمة في النور.',
    'القلب بعد تعبيرات النفي: <b>Never have I seen such a mess.</b> · <b>Not only did the server crash, but the backup also failed.</b> · <b>Rarely do we get such a clear bug report.</b> لاحظ ترتيب السؤال بعد Not only / Never / Rarely.',
    '<b>No sooner had we deployed than the phones started ringing.</b> · <b>Only after the restart did the system recover.</b> دي تراكيب B2/C1 بتدي إحساس درامي مرتب في الكتابة.',
    'في الكلام العادي المصري بنقول "اللي حصل إن..." — الإنجليزي بيعمل نفس الحركة بـ <b>What... is/was...</b>. جربها: <b>What I like about this tool is its simplicity.</b>'
  ],
  grammar: [
    { p: 'Cleft sentences', f: 'What + جملة + is/was + النقطة المهمة | It is/was + الجزء المهم + that...', ex: ['What we need is a bigger disk.', 'It was the network that failed, not the code.'] },
    { p: 'القلب', f: 'Never/Not only/Rarely/No sooner/Only after + ترتيب السؤال', ex: ['Not only is it fast, it is also cheap.', 'No sooner had we fixed one bug than another appeared.'] }
  ],
  vocab: [
    { w: 'emphasis', ar: 'تأكيد / تركيز', pos: 'noun', ex: 'The emphasis is on reliability.' },
    { w: 'highlight', ar: 'يبرز / يسلط الضوء', pos: 'verb', ex: 'Let me highlight the main risk.' },
    { w: 'crucial', ar: 'حاسم / بالغ الأهمية', pos: 'adjective', ex: 'What is crucial is the response time.' },
    { w: 'not only', ar: 'ليس فقط', pos: 'phrase', ex: 'Not only did it crash, it also lost data.' },
    { w: 'rarely', ar: 'نادراً ما', pos: 'adverb', ex: 'Rarely do we see such a clean log.' },
    { w: 'no sooner', ar: 'لم يكد... حتى', pos: 'phrase', ex: 'No sooner had we deployed than errors appeared.' },
    { w: 'the very', ar: 'بعينه / نفسه', pos: 'phrase', ex: 'This is the very tool we needed.' },
    { w: 'what matters', ar: 'المهم / اللي يهم', pos: 'phrase', ex: 'What matters is that users are happy.' },
    { w: 'stand out', ar: 'يتميز / يبرز', pos: 'phrasal verb', ex: 'Her answer stood out in the interview.' },
    { w: 'draw attention to', ar: 'يلفت الانتباه لـ', pos: 'phrase', ex: 'I want to draw attention to the cost.' }
  ],
  listen: [
    { t: 'What caused the outage was a full disk, not a bug.', q: 'What caused the outage?', o: ['A full disk', 'A bug', 'A network issue'], a: 0 },
    { t: 'Not only did the update break the login page, it also broke the payments.', q: 'How many things broke?', o: ['Two', 'One', 'None'], a: 0 },
    { t: 'Only after we restarted the service did the errors stop.', q: 'When did the errors stop?', o: ['After the restart', 'Before the restart', 'They never stopped'], a: 0 },
    { t: 'It was the new intern who found the security hole.', q: 'Who found the security hole?', o: ['The new intern', 'The manager', 'An external audit'], a: 0 }
  ],
  read: {
    title: 'A postmortem worth reading',
    text: 'What surprised us most was not the failure itself, but how fast the team reacted. It was the monitoring dashboard that first showed the problem, and it was the newest engineer who found the root cause. Never have I seen such calm under pressure. Not only did the team restore service in twenty minutes, but they also wrote a complete postmortem the same day. Only after the postmortem was published did we understand what had really happened: no sooner had the traffic doubled than the old server ran out of memory. What we need now is not new hardware, but better capacity planning. Rarely does a failure teach you so much. What matters in the end is simple: our users did not notice anything.',
    qs: [
      { q: 'What surprised the writer most?', o: ['The speed of the reaction', 'The failure itself', 'The cost of the server'], a: 0, why: 'What surprised us most was not the failure itself, but how fast the team reacted.' },
      { q: 'Who found the root cause?', o: ['The newest engineer', 'The manager', 'The monitoring tool'], a: 0, why: 'it was the newest engineer who found the root cause.' },
      { q: 'When did they understand the real cause?', o: ['After the postmortem was published', 'During the incident', 'The next week'], a: 0, why: 'Only after the postmortem was published did we understand what had really happened.' },
      { q: 'What does the team need now?', o: ['Better capacity planning', 'New hardware', 'More engineers'], a: 0, why: 'What we need now is not new hardware, but better capacity planning.' }
    ]
  },
  speak: ['What we need is more time.', 'Not only did the server crash, but the backup also failed.', 'Only after the restart did the system recover.'],
  write: [{
    task: 'اكتب 6 جمل عن موقف حصل في شغلك: جملتين cleft (What... / It was... that)، وجملة Not only، وجملة Only after.',
    must: ['what', 'not only'], minWords: 45,
    sample: 'What broke first was the login service. It was a small config change that caused everything. Not only did the site go down, but the mobile app also stopped working. Only after we reverted the change did things return to normal. What we learned is to test config changes like code. What matters is that we fixed it fast.'
  }],
  dictate: ['What caused the outage was a full disk.', 'Not only did it crash, it also lost data.', 'Only after the restart did the errors stop.'],
  recall: [
    { ar: 'اللي محتاجينه هو وقت أكتر.', en: 'What we need is more time.' },
    { ar: 'مش بس السيرفر وقع، النسخة الاحتياطية كمان فشلت.', en: 'Not only did the server crash, but the backup also failed.' },
    { ar: 'المهندس الجديد هو اللي لقى المشكلة.', en: 'It was the new engineer who found the problem.' }
  ]
});

window.LESSONS.push({
  id: 'b2-44', level: 'B2', unit: 'u11',
  title: 'Reporting verbs: beyond said and told',
  titleAr: 'أفعال النقل المتقدمة',
  goalAr: 'تنقل كلام الناس بدقة: اقترح، أنكر، اعترف، حذّر — كل فعل ليه تركيبه.',
  explain: [
    'كل فعل نقل ليه تركيب ثابت، والغلط في التركيب بيوقع الجملة: <b>suggest + ing أو that</b>: <b>She suggested moving the meeting.</b> (مش suggested to move) · <b>He suggested that we wait.</b>',
    'عائلة verb + ing: <b>admit, deny, suggest, recommend, regret, mention</b>. <b>He admitted deleting the logs.</b> · <b>She denied breaking the build.</b>',
    'عائلة verb + object + to: <b>warn, advise, remind, encourage, invite, ask</b>. <b>They warned us not to touch the old server.</b> · <b>She reminded me to renew the certificate.</b>',
    'عائلة verb + to: <b>promise, offer, agree, refuse, threaten</b>. <b>He promised to fix it today.</b> · <b>They refused to pay.</b> احفظ الفعل مع تركيبه كأنهما حاجة واحدة.'
  ],
  grammar: [
    { p: 'verb + ing', f: 'admit / deny / suggest / recommend / regret + ing', ex: ['He admitted making a mistake.', 'I recommend using a queue.'] },
    { p: 'verb + object + to / verb + to', f: 'warn/remind + شخص + to | promise/refuse/offer + to', ex: ['She warned me not to deploy on Friday.', 'He refused to answer.'] }
  ],
  vocab: [
    { w: 'admit', ar: 'يعترف', pos: 'verb', ex: 'He admitted forgetting the backup.' },
    { w: 'deny', ar: 'ينكر', pos: 'verb', ex: 'She denied touching the config.' },
    { w: 'insist', ar: 'يصر', pos: 'verb', ex: 'He insisted on doing it manually.' },
    { w: 'accuse', ar: 'يتهم', pos: 'verb', ex: 'They accused him of ignoring the alerts.' },
    { w: 'apologise for', ar: 'يعتذر عن', pos: 'phrase', ex: 'She apologised for the delay.' },
    { w: 'blame for', ar: 'يلوم على', pos: 'phrase', ex: 'He blamed me for the outage.' },
    { w: 'congratulate on', ar: 'يهنئ على', pos: 'phrase', ex: 'They congratulated her on the launch.' },
    { w: 'threaten', ar: 'يهدد', pos: 'verb', ex: 'He threatened to cancel the contract.' },
    { w: 'persuade', ar: 'يقنع', pos: 'verb', ex: 'We persuaded them to wait a week.' },
    { w: 'claim', ar: 'يدّعي', pos: 'verb', ex: 'He claimed to have tested everything.' }
  ],
  listen: [
    { t: 'She suggested moving the deploy to Wednesday.', q: 'What did she suggest?', o: ['Moving the deploy to Wednesday', 'Cancelling the deploy', 'Deploying immediately'], a: 0 },
    { t: 'He denied deleting the logs, but admitted restarting the server.', q: 'What did he admit?', o: ['Restarting the server', 'Deleting the logs', 'Both'], a: 0 },
    { t: 'They warned us not to touch the old database.', q: 'What was the warning?', o: ['Do not touch the old database', 'Touch the old database carefully', 'Move the old database'], a: 0 },
    { t: 'The client threatened to cancel the contract if we missed another deadline.', q: 'What will make the client cancel?', o: ['Another missed deadline', 'Higher prices', 'Slow replies'], a: 0 }
  ],
  read: {
    title: 'How the meeting really went',
    text: 'The client started by accusing us of ignoring their emails, which we denied. Our manager apologised for the slow replies last month and admitted underestimating the size of the project. The client claimed to have sent five emails; we insisted on checking the spam folder, and it turned out he was right. They threatened to cancel the contract if the next deadline was missed, but they also offered to extend it by two weeks if we added one more feature. I suggested adding the feature after the deadline, not before, and reminded everyone that the team was already tired. In the end, the client agreed to keep the original scope, and we promised to reply to every email within one working day. They congratulated us on the recent launch, which helped the atmosphere a lot.',
    qs: [
      { q: 'What did the client accuse the team of?', o: ['Ignoring their emails', 'Breaking the contract', 'Missing the launch'], a: 0, why: 'accusing us of ignoring their emails.' },
      { q: 'What did the manager admit?', o: ['Underestimating the project size', 'Deleting the emails', 'Missing a deadline'], a: 0, why: 'admitted underestimating the size of the project.' },
      { q: 'What did the speaker suggest?', o: ['Adding the feature after the deadline', 'Adding it before the deadline', 'Refusing the feature'], a: 0, why: 'I suggested adding the feature after the deadline.' },
      { q: 'What was the final agreement?', o: ['Original scope, replies within one working day', 'New feature and two more weeks', 'Contract cancelled'], a: 0, why: 'the client agreed to keep the original scope, and we promised to reply within one working day.' }
    ]
  },
  speak: ['She suggested moving the meeting.', 'He denied deleting the logs.', 'They warned us not to touch the old server.'],
  write: [{
    task: 'اكتب ملخص اجتماع في 6 جمل: انقل كلام الناس باستخدام 4 أفعال نقل مختلفة (suggested, denied, warned, promised...).',
    must: ['suggested', 'to'], minWords: 45,
    sample: 'In the meeting, Sara suggested postponing the release. The client refused to wait another week and threatened to call the manager. Ahmed admitted forgetting to send the report and apologised for the delay. I reminded everyone to check the test results first. In the end, we agreed to release on Friday, and Sara promised to write the documentation.'
  }],
  dictate: ['He admitted deleting the logs.', 'They warned us not to touch the old server.', 'She suggested that we wait a week.'],
  recall: [
    { ar: 'هو اقترح إننا نأجل الاجتماع.', en: 'He suggested moving the meeting.' },
    { ar: 'هي أنكرت إنها كسرت البيلد.', en: 'She denied breaking the build.' },
    { ar: 'هما حذرونا من لمس السيرفر القديم.', en: 'They warned us not to touch the old server.' }
  ]
});

window.LESSONS.push({
  id: 'b2-45', level: 'B2', unit: 'u11',
  title: 'Wishes, regrets and preferences',
  titleAr: 'التمني والندم والتفضيل',
  goalAr: 'تعبّر عن التمني والندم بكل أشكالهم: wish, if only, would rather, it is time.',
  explain: [
    '<b>wish / if only + past simple</b> = تمني عن حاضر مش عاجبك: <b>I wish I knew more about networking.</b> · <b>If only the documentation were better.</b> لاحظ <b>were</b> مع كل الضمائر هنا.',
    '<b>wish + past perfect</b> = ندم على ماضي: <b>I wish I had learned English earlier.</b> · <b>If only we had made a backup.</b>',
    '<b>wish + would</b> = انزعاج من حاجة بتتكرر أو رغبة إن حد يغير سلوكه: <b>I wish the server would stop crashing.</b> · <b>I wish he would answer his emails.</b> (متستخدمهاش عن نفسك في حاجة انت مسيطر عليها).',
    '<b>I would rather + فعل</b>: <b>I would rather work from home.</b> ومقارنة: <b>I would rather wait than rush the release.</b> ومع شخص تاني: <b>I would rather you did not deploy today.</b> و<b>It is time we updated the system.</b> (بمعنى: خلاص بقى لازم).'
  ],
  grammar: [
    { p: 'wish', f: 'wish + past (حاضر) | wish + past perfect (ندم) | wish + would (انزعاج)', ex: ['I wish I lived closer.', 'I wish I had saved the file.', 'I wish it would stop raining.'] },
    { p: 'would rather / it is time', f: 'would rather + فعل | would rather + شخص + past | It is time + past', ex: ['I would rather not go.', 'I would rather you asked first.', 'It is time we left.'] }
  ],
  vocab: [
    { w: 'if only', ar: 'يا ريت / ليت', pos: 'phrase', ex: 'If only the tests were faster.' },
    { w: 'I would rather', ar: 'أفضّل', pos: 'phrase', ex: 'I would rather deploy in the morning.' },
    { w: 'it is time', ar: 'خلاص لازم / حان الوقت', pos: 'phrase', ex: 'It is time we replaced this server.' },
    { w: 'frustrating', ar: 'محبط', pos: 'adjective', ex: 'It is frustrating that nobody reads the docs.' },
    { w: 'fed up', ar: 'زهقان / خلاص كفاية', pos: 'adjective', ex: 'I am fed up with these repeated errors.' },
    { w: 'sooner or later', ar: 'عاجلاً أو آجلاً', pos: 'phrase', ex: 'Sooner or later, we will have to rewrite it.' },
    { w: 'put up with', ar: 'يستحمل', pos: 'phrasal verb', ex: 'I cannot put up with this noise.' },
    { w: 'a shame', ar: 'حاجة تحزن / يا خسارة', pos: 'phrase', ex: 'It is a shame that the feature was removed.' },
    { w: 'ideally', ar: 'في الوضع المثالي', pos: 'adverb', ex: 'Ideally, we would have two more engineers.' },
    { w: 'unrealistic', ar: 'غير واقعي', pos: 'adjective', ex: 'Wishing for zero bugs is unrealistic.' }
  ],
  listen: [
    { t: 'I wish I had learned Linux earlier.', q: 'What is the regret?', o: ['Not learning Linux earlier', 'Learning Linux at all', 'Forgetting Linux'], a: 0 },
    { t: 'I wish the tests would stop failing for no reason.', q: 'How does the speaker feel?', o: ['Annoyed by repeated failures', 'Happy with the tests', 'Worried about the reason'], a: 0 },
    { t: 'I would rather you did not deploy on a Friday afternoon.', q: 'What does the speaker prefer?', o: ['No Friday afternoon deploys', 'Deploying on Friday', 'Deploying alone'], a: 0 },
    { t: 'It is time we documented this system properly.', q: 'What does the speaker mean?', o: ['We should finally document it', 'The documentation is great', 'It is too late to document'], a: 0 }
  ],
  read: {
    title: 'Things engineers wish for',
    text: 'Ask any team and you will hear the same wishes. "I wish the documentation were up to date," says one engineer. "If only we had started writing it two years ago," adds another. The operations team wishes the alerts would stop firing at 3 AM for no real reason. "I am fed up with false alarms," one of them told me. "I would rather fix ten real bugs than chase one ghost." The manager wishes the team would estimate more realistically, and the team wishes the manager would stop promising impossible deadlines. It is time we all admitted the truth: everyone wants the same thing, which is calm, predictable work. Ideally, a team would fix its worst problem first. Sooner or later, every company learns that wishing changes nothing; it is the small weekly fixes that matter.',
    qs: [
      { q: 'What do the first two engineers wish for?', o: ['Better, older documentation', 'Faster servers', 'More meetings'], a: 0, why: 'I wish the documentation were up to date ... If only we had started writing it two years ago.' },
      { q: 'What annoys the operations team?', o: ['False alarms at 3 AM', 'Real bugs', 'The manager'], a: 0, why: 'wishes the alerts would stop firing at 3 AM for no real reason.' },
      { q: 'What does the team wish about the manager?', o: ['He would stop promising impossible deadlines', 'He would estimate tasks', 'He would write code'], a: 0, why: 'the team wishes the manager would stop promising impossible deadlines.' },
      { q: 'What is the writer\'s conclusion?', o: ['Small weekly fixes matter more than wishes', 'Wishes come true', 'Hire more people'], a: 0, why: 'wishing changes nothing; it is the small weekly fixes that matter.' }
    ]
  },
  speak: ['I wish I had learned English earlier.', 'I wish the server would stop crashing.', 'I would rather deploy in the morning.'],
  write: [{
    task: 'اكتب 6 جمل: 2 بـ wish عن حاجات نفسك فيها، وجملة ندم بـ if only، وجملة would rather، وجملة It is time.',
    must: ['wish', 'would rather'], minWords: 40,
    sample: 'I wish I spoke English more fluently. I wish my code had fewer bugs. If only I had started learning earlier. I would rather review code than write reports. It is time we automated these boring tasks. I wish meetings were shorter.'
  }],
  dictate: ['I wish I had started earlier.', 'I wish he would answer his emails.', 'It is time we updated the system.'],
  recall: [
    { ar: 'يا ريتني اتعلمت إنجليزي بدري.', en: 'I wish I had learned English earlier.' },
    { ar: 'يا ريت التوثيق كان أحسن.', en: 'If only the documentation were better.' },
    { ar: 'خلاص بقى لازم نحدّث النظام ده.', en: 'It is time we updated this system.' }
  ]
});

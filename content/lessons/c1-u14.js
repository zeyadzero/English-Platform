/* C1 · الوحدة 14 — الطلاقة والتعبير (دروس 55-58) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'c1-55', level: 'C1', unit: 'u14',
  title: 'Idioms and fixed expressions at work',
  titleAr: 'التعابير الاصطلاحية في الشغل',
  goalAr: 'تفهم وتستخدم أشهر التعابير اللي بتتقال في الشغل، وتعرف إمتى مكانها صح وإمتى لأ.',
  explain: [
    'التعبير الاصطلاحي معناه مش مجموع كلماته: <b>It is not rocket science</b> يعني "مش صعبة قوي"، و<b>to be on the same page</b> يعني "متفقين"، و<b>to touch base</b> يعني "نتكلم بسرعة نطمن على الوضع".',
    'تعابير قرارات: <b>It is a no-brainer</b> (قرار واضح مش محتاج تفكير) · <b>back to the drawing board</b> (نرجع من الأول) · <b>the ball is in your court</b> (الخطوة الجاية عليك).',
    'تعابير وصف الحال: <b>up and running</b> (شغال) · <b>in the pipeline</b> (جاي في الطريق) · <b>down to the wire</b> (لآخر لحظة) · <b>a ballpark figure</b> (رقم تقريبي).',
    'تحذير: التعابير دي للكلام والإيميلات الخفيفة، مش للتقارير الرسمية. واستخدام تعبير في سياق غلط بيبان أكتر من عدم استخدامه، فابدأ بالفهم قبل الاستخدام.'
  ],
  grammar: [
    { p: 'التعابير ثابتة', f: 'متغيرش كلماتها: touch base مش touch the base', ex: ['Let us touch base on Thursday.', 'The system is up and running.', 'Can you give me a ballpark figure?'] }
  ],
  vocab: [
    { w: 'on the same page', ar: 'متفقين / فاهمين بعض', pos: 'idiom', ex: 'Before we start, let us make sure we are on the same page.' },
    { w: 'touch base', ar: 'يتكلم بسرعة للاطمئنان', pos: 'idiom', ex: 'I will touch base with the client tomorrow.' },
    { w: 'no-brainer', ar: 'قرار واضح', pos: 'idiom', ex: 'For that price, it is a no-brainer.' },
    { w: 'back to the drawing board', ar: 'رجوع من الأول', pos: 'idiom', ex: 'The design was rejected, so it is back to the drawing board.' },
    { w: 'the ball is in your court', ar: 'الخطوة الجاية عليك', pos: 'idiom', ex: 'We sent our offer; now the ball is in their court.' },
    { w: 'up and running', ar: 'شغال', pos: 'idiom', ex: 'The new server is up and running.' },
    { w: 'in the pipeline', ar: 'قيد التنفيذ / جاي', pos: 'idiom', ex: 'We have two new features in the pipeline.' },
    { w: 'ballpark figure', ar: 'رقم تقريبي', pos: 'idiom', ex: 'Can you give me a ballpark figure for the project?' },
    { w: 'down to the wire', ar: 'لآخر لحظة', pos: 'idiom', ex: 'The negotiation went down to the wire.' },
    { w: 'not rocket science', ar: 'مش صعبة قوي', pos: 'idiom', ex: 'Setting up the tool is not rocket science.' }
  ],
  listen: [
    { t: 'We sent the proposal yesterday, so now the ball is in their court.', q: 'Who needs to act next?', o: ['The other side', 'The speaker', 'Nobody'], a: 0 },
    { t: 'The migration is not rocket science, but it needs careful planning.', q: 'What does the speaker think?', o: ['It is doable but needs planning', 'It is impossible', 'It needs no planning'], a: 0 },
    { t: 'I cannot give you an exact price yet, but as a ballpark figure, think twenty thousand.', q: 'What is twenty thousand?', o: ['A rough estimate', 'The final price', 'A discount'], a: 0 },
    { t: 'The server crashed an hour before the deadline — talk about down to the wire.', q: 'What does down to the wire suggest?', o: ['A last-moment situation', 'A technical cable problem', 'A calm finish'], a: 0 }
  ],
  read: {
    title: 'A message from the new manager',
    text: 'Hi team, first week done, and I wanted to touch base. Good news: the new monitoring system is up and running, and the early numbers look solid. We have three improvements in the pipeline for next month. On the budget question: I cannot promise exact numbers yet, but as a ballpark figure, expect around fifteen thousand for the hardware upgrade. In my view, approving it is a no-brainer given how much downtime cost us last quarter. The old vendor contract, though, is back to the drawing board — legal found two clauses they cannot accept. We are waiting on their revised offer, so right now the ball is in their court. One request: before Friday\'s review, let us make sure we are all on the same page about the timeline. None of this is rocket science; it is just careful, boring, consistent work — which is exactly what keeps systems alive.',
    qs: [
      { q: 'Why did the manager write this message?', o: ['To touch base after the first week', 'To resign', 'To cancel the upgrade'], a: 0, why: 'first week done, and I wanted to touch base.' },
      { q: 'What is the ballpark figure for?', o: ['The hardware upgrade', 'The vendor contract', 'Downtime costs'], a: 0, why: 'as a ballpark figure, expect around fifteen thousand for the hardware upgrade.' },
      { q: 'What happened to the vendor contract?', o: ['It must be redone because of two clauses', 'It was signed', 'It was cancelled forever'], a: 0, why: 'back to the drawing board — legal found two clauses they cannot accept.' },
      { q: 'What does the manager ask of the team?', o: ['Agree on the timeline before Friday', 'Work the weekend', 'Talk to the vendor'], a: 0, why: 'let us make sure we are all on the same page about the timeline.' }
    ]
  },
  speak: ['Let us make sure we are on the same page.', 'The new system is up and running.', 'We sent the offer, so the ball is in their court.'],
  write: [{
    task: 'اكتب رسالة قصيرة لفريقك (6 جمل) تستخدم فيها 4 تعابير من الدرس بشكل طبيعي.',
    must: ['on the same page'], minWords: 45,
    sample: 'Hi team, quick update before the weekend. The new dashboard is up and running, and we have two features in the pipeline. The client has not answered yet, so the ball is in their court. As a ballpark figure, I would say we need two more weeks. Before Monday, let us make sure we are on the same page about priorities. None of this is rocket science; we just need focus.'
  }],
  dictate: ['The new server is up and running.', 'Now the ball is in their court.', 'Can you give me a ballpark figure?'],
  recall: [
    { ar: 'لازم نتأكد إننا متفقين قبل ما نبدأ.', en: 'Let us make sure we are on the same page before we start.' },
    { ar: 'النظام الجديد شغال.', en: 'The new system is up and running.' },
    { ar: 'الموضوع مش صعب قوي.', en: 'It is not rocket science.' }
  ]
});

window.LESSONS.push({
  id: 'c1-56', level: 'C1', unit: 'u14',
  title: 'Advanced phrasal verbs',
  titleAr: 'الأفعال المركبة المتقدمة',
  goalAr: 'تمسك المجموعة التانية من الأفعال المركبة اللي بتوصف شغل التقنية والإدارة بدقة.',
  explain: [
    'أفعال المشاريع: <b>phase out</b> (يلغي تدريجياً) · <b>roll out</b> (يطرح تدريجياً) · <b>scale up/down</b> (يكبر/يصغر) · <b>iron out</b> (يحل المشاكل الصغيرة الأخيرة) · <b>flesh out</b> (يضيف تفاصيل لفكرة).',
    'أفعال المشاكل: <b>crop up</b> (تظهر فجأة) · <b>pin down</b> (يحدد بدقة) · <b>rule out</b> (يستبعد) · <b>narrow down</b> (يضيق الاختيارات) · <b>chalk up to</b> (ينسب لسبب).',
    'أفعال التواصل: <b>sound out</b> (يستكشف رأي) · <b>bring up</b> (يطرح موضوع) · <b>talk through</b> (يشرح بالتفصيل) · <b>follow through on</b> (ينفذ اللي وعد بيه).',
    'قاعدة المستوى المتقدم: نفس الفعل بمعانٍ كتير حسب السياق. <b>We rolled out the update</b> (طرحنا) · <b>The car rolled out of the garage</b> (تحركت). السياق هو القاموس.'
  ],
  grammar: [
    { p: 'الفعل المركب الثلاثي', f: 'verb + particle + preposition: follow through on, put up with, come up with, look forward to', ex: ['She followed through on her promise.', 'He came up with a clever fix.'] }
  ],
  vocab: [
    { w: 'phase out', ar: 'يلغي تدريجياً', pos: 'phrasal verb', ex: 'We are phasing out the old API.' },
    { w: 'roll out', ar: 'يطرح تدريجياً', pos: 'phrasal verb', ex: 'The update will be rolled out next week.' },
    { w: 'iron out', ar: 'يحل المشاكل الأخيرة', pos: 'phrasal verb', ex: 'We are still ironing out a few bugs.' },
    { w: 'flesh out', ar: 'يضيف تفاصيل', pos: 'phrasal verb', ex: 'Can you flesh out this idea in a document?' },
    { w: 'crop up', ar: 'يظهر فجأة', pos: 'phrasal verb', ex: 'A new issue cropped up this morning.' },
    { w: 'pin down', ar: 'يحدد بدقة', pos: 'phrasal verb', ex: 'We finally pinned down the cause.' },
    { w: 'rule out', ar: 'يستبعد', pos: 'phrasal verb', ex: 'We have ruled out a hardware problem.' },
    { w: 'narrow down', ar: 'يضيق الاختيارات', pos: 'phrasal verb', ex: 'We narrowed the list down to three tools.' },
    { w: 'sound out', ar: 'يستكشف رأي', pos: 'phrasal verb', ex: 'I sounded out the team about the change.' },
    { w: 'follow through on', ar: 'ينفذ وعده', pos: 'phrasal verb', ex: 'He always follows through on his commitments.' }
  ],
  listen: [
    { t: 'We are phasing out the old system over the next six months.', q: 'What is happening?', o: ['Gradual removal of the old system', 'Immediate shutdown', 'An upgrade'], a: 0 },
    { t: 'We have ruled out a network issue, so the problem is in the code.', q: 'What did they decide?', o: ['It is not the network', 'It is the network', 'It is unknown'], a: 0 },
    { t: 'Before proposing it to management, I sounded out a few senior engineers.', q: 'What did the speaker do first?', o: ['Checked opinions informally', 'Wrote the proposal', 'Talked to management'], a: 0 },
    { t: 'She promised weekly updates and followed through on every one.', q: 'What does this say about her?', o: ['She keeps her promises', 'She talks a lot', 'She writes reports'], a: 0 }
  ],
  read: {
    title: 'Six months of change',
    text: 'When I joined, the plan sounded simple: phase out the legacy system, roll out the new one, and iron out any bugs along the way. Reality had other ideas. Problems cropped up weekly. A memory leak took days to pin down; we ruled out the database, narrowed it down to the caching layer, and finally chalked it up to a misconfigured timeout. Communication mattered as much as debugging. I sounded out the operations team before changing anything they owned, brought up risks early in meetings instead of hiding them, and talked through every major decision with the people it affected. When I promised the board a stable system by December, I knew I had to follow through on it. My manager asked me to flesh out the migration plan into a full document, which forced me to think about details I had skipped. By December, the new system carried ninety percent of traffic. The lesson: tools are easy; trust is the hard part, and trust is built one kept promise at a time.',
    qs: [
      { q: 'What was the original plan?', o: ['Phase out legacy, roll out new, fix bugs', 'Rewrite everything', 'Hire a new team'], a: 0, why: 'phase out the legacy system, roll out the new one, and iron out any bugs.' },
      { q: 'How was the memory leak found?', o: ['By ruling out the database and narrowing to the cache', 'By accident', 'By the vendor'], a: 0, why: 'we ruled out the database, narrowed it down to the caching layer.' },
      { q: 'How did the writer handle the operations team?', o: ['Sounded them out before changes', 'Changed everything silently', 'Avoided them'], a: 0, why: 'I sounded out the operations team before changing anything they owned.' },
      { q: 'What is the final lesson?', o: ['Trust is built by kept promises', 'Tools solve everything', 'Boards are patient'], a: 0, why: 'trust is built one kept promise at a time.' }
    ]
  },
  speak: ['We are phasing out the old system.', 'We ruled out a hardware problem.', 'She always follows through on her promises.'],
  write: [{
    task: 'اكتب فقرة (7 جمل) عن مشروع عدّى بمراحل، استخدم 5 أفعال مركبة من الدرس.',
    must: ['roll out', 'crop up'], minWords: 50,
    sample: 'Last quarter we rolled out a new logging system. At first, small problems cropped up every day. We ruled out the network and narrowed the cause down to one service. After we pinned down the bug, we ironed out the remaining issues quickly. I sounded out the team before changing their dashboards. Now we are phasing out the old system, and I have followed through on every deadline I promised.'
  }],
  dictate: ['We are phasing out the old API.', 'A new issue cropped up this morning.', 'We narrowed the list down to three tools.'],
  recall: [
    { ar: 'إحنا بنلغي النظام القديم تدريجياً.', en: 'We are phasing out the old system.' },
    { ar: 'استبعدنا مشكلة الشبكة.', en: 'We ruled out a network problem.' },
    { ar: 'هو بينفذ اللي بيوعد بيه دايماً.', en: 'He always follows through on his promises.' }
  ]
});

window.LESSONS.push({
  id: 'c1-57', level: 'C1', unit: 'u14',
  title: 'Fluency devices: buying time and reformulating',
  titleAr: 'حيل الطلاقة',
  goalAr: 'تكسب وقت وهدومك مرتبة: تملأ الصمت، تعيد صياغة كلامك، وترجع للنقطة من غير ما تتلخبط.',
  explain: [
    'الصمت مش عيب؛ الصمت المرتبك هو العيب. العبارات دي بتشتري لك ثانيتين تفكر: <b>Well, ... / You know, ... / I mean, ... / Actually, ... / Let me see... / How can I put this...</b>',
    'إعادة الصياغة أثناء الكلام: <b>What I mean is... / In other words... / To put it another way... / Or rather...</b> <b>The system is fragile — or rather, it is fine until it is not.</b>',
    'الرجوع للموضوع بعد سرحان: <b>Anyway, ... / Where was I? / Getting back to your question... / As I was saying...</b> ودي علامة سيطرة مش ضعف.',
    'التصحيح الذاتي الأنيق: <b>Sorry, what I meant to say was... / Let me rephrase that. / Not exactly X — more like Y.</b> المتحدث الواثق بيصحح نفسه علناً وببساطة.'
  ],
  grammar: [
    { p: 'أدوات الخطاب', f: 'fillers: well/actually/I mean | reformulation: what I mean is/or rather | return: anyway/getting back to', ex: ['Well, it depends.', 'He is, or rather was, our main contact.', 'Anyway, back to the budget.'] }
  ],
  vocab: [
    { w: 'how can I put this', ar: 'أقولها إزاي', pos: 'phrase', ex: 'How can I put this? The plan needs work.' },
    { w: 'or rather', ar: 'أو بالأحرى', pos: 'phrase', ex: 'It broke, or rather, we broke it.' },
    { w: 'what I mean is', ar: 'قصدي هو', pos: 'phrase', ex: 'What I mean is, we need more time.' },
    { w: 'anyway', ar: 'على أي حال', pos: 'adverb', ex: 'Anyway, let us get back to work.' },
    { w: 'as I was saying', ar: 'زي ما كنت بقول', pos: 'phrase', ex: 'As I was saying, the deadline moved.' },
    { w: 'to be fair', ar: 'بكل إنصاف', pos: 'phrase', ex: 'To be fair, they did warn us.' },
    { w: 'mind you', ar: 'بس خد بالك', pos: 'phrase', ex: 'The tool is great. Mind you, it is not cheap.' },
    { w: 'come to think of it', ar: 'ولما أفكر فيها', pos: 'phrase', ex: 'Come to think of it, the error started on Monday.' },
    { w: 'let me rephrase', ar: 'خليني أعيد الصياغة', pos: 'phrase', ex: 'Let me rephrase that: we need help.' },
    { w: 'the thing is', ar: 'الموضوع إنه', pos: 'phrase', ex: 'The thing is, nobody tested it.' }
  ],
  listen: [
    { t: 'The launch went well. Mind you, the first hour was terrifying.', q: 'What does mind you add?', o: ['A contrasting detail', 'An agreement', 'A question'], a: 0 },
    { t: 'He is our main contact — or rather, he was until last month.', q: 'What changed?', o: ['He is no longer the contact', 'He got promoted', 'He started last month'], a: 0 },
    { t: 'Come to think of it, the slowdowns started right after the update.', q: 'What is the speaker doing?', o: ['Realising something while speaking', 'Asking for an update', 'Complaining about updates'], a: 0 },
    { t: 'To be fair, they did warn us about the limitations.', q: 'What is the speaker\'s attitude?', o: ['Balanced and fair', 'Angry', 'Dismissive'], a: 0 }
  ],
  read: {
    title: 'How fluent speakers actually sound',
    text: 'Listen to a confident English speaker and count the imperfections. You will hear "well", "I mean", "you know", pauses, restarts and self-corrections — dozens of them. Fluency, it turns out, is not the absence of hesitation; it is the skilful management of it. The weak speaker stops and panics; the strong speaker fills the same pause with "how can I put this" and keeps control of the floor. Reformulation is the other half of the skill. When a sentence starts badly, the fluent speaker does not abandon it in shame; they say "or rather" or "what I mean is" and build a better sentence on the wreckage of the first. Interestingly, this has a side effect: listeners often remember the reformulated version as clearer than if the sentence had been perfect. There is even a social function: "to be fair" and "mind you" signal that the speaker sees more than one side, which makes people trust the opinion that follows. So the next time you catch yourself saying "eh" in English, do not chase perfection. Replace the silence with a phrase, correct yourself openly, and keep moving. That is not broken English. That is what fluency sounds like.',
    qs: [
      { q: 'What is the article\'s definition of fluency?', o: ['Skilful management of hesitation', 'Perfect grammar', 'Fast speech'], a: 0, why: 'Fluency ... is not the absence of hesitation; it is the skilful management of it.' },
      { q: 'What does a strong speaker do with a bad sentence?', o: ['Rebuilds it with a reformulation phrase', 'Stops talking', 'Repeats it louder'], a: 0, why: 'they say "or rather" ... and build a better sentence on the wreckage of the first.' },
      { q: 'What social function do "to be fair" and "mind you" serve?', o: ['They signal balance, which builds trust', 'They fill time', 'They show off vocabulary'], a: 0, why: 'they signal that the speaker sees more than one side, which makes people trust the opinion.' },
      { q: 'What is the practical advice?', o: ['Fill silence with phrases and self-correct openly', 'Memorise speeches', 'Speak slowly and perfectly'], a: 0, why: 'Replace the silence with a phrase, correct yourself openly, and keep moving.' }
    ]
  },
  speak: ['How can I put this? The plan needs more work.', 'He is our main contact, or rather, he was.', 'To be fair, they did warn us.'],
  write: [{
    task: 'اكتب مقطع كلام منقول (6-7 جمل) لشخص بيشرح مشكلة في اجتماع، استخدم 4 أدوات طلاقة (well, I mean, or rather, to be fair, mind you...).',
    must: ['I mean'], minWords: 50,
    sample: 'Well, the thing is, the release did not go as planned. I mean, the code was fine — or rather, the new code was fine; the old config was the problem. To be fair, the docs did warn us about that setting. Mind you, we still should have tested it. Anyway, as I was saying, the fix is already live. Come to think of it, we learned a cheap lesson.'
  }],
  dictate: ['What I mean is, we need more time.', 'To be fair, they did warn us.', 'Come to think of it, the error started on Monday.'],
  recall: [
    { ar: 'قصدي إننا محتاجين وقت أكتر.', en: 'What I mean is, we need more time.' },
    { ar: 'بكل إنصاف، هما حذرونا.', en: 'To be fair, they did warn us.' },
    { ar: 'ولما أفكر فيها، المشكلة بدأت يوم الاتنين.', en: 'Come to think of it, the problem started on Monday.' }
  ]
});

window.LESSONS.push({
  id: 'c1-58', level: 'C1', unit: 'u14',
  title: 'Understatement, irony and humour',
  titleAr: 'التقليل والسخرية والفكاهة',
  goalAr: 'تفهم الطبقة المخفية من المعنى: لما الإنجليزي يقول أقل مما يقصد أو عكس ما يقصد.',
  explain: [
    'الـ understatement: تقول أقل من الواقع بقصد، ودي علامة أسلوب راقي: <b>The launch was not without its challenges.</b> (يعني: كان كابوس) · <b>He is not the most organised person.</b> (يعني: مكركب جداً).',
    'السخرية (irony): تقول عكس ما تقصد ونبرتك أو السياق بيفضحك: <b>Oh great, another meeting that could have been an email.</b> · <b>Wonderful — the server is down again.</b>',
    'أدوات التهوين: <b>a bit of a + مشكلة</b>: <b>We have a bit of a situation.</b> · <b>slightly / somewhat / not exactly</b>: <b>The documentation is not exactly complete.</b> (يعني مفيش توثيق).',
    'الخطورة: السخرية في الشغل سلاح ذو حدين. مع ناس تعرفها = خفة دم. في إيميل رسمي أو مع مدير جديد = ممكن تتفهم غلط. القاعدة: الفكاهة على نفسك آمنة، على غيرك خطيرة: <b>My code and I have a complicated relationship.</b>'
  ],
  grammar: [
    { p: 'Understatement', f: 'not without + اسم | not the most + صفة | not exactly + صفة | a bit of a + مشكلة', ex: ['It was not without problems.', 'The plan is not exactly risk-free.', 'We have a bit of a situation.'] }
  ],
  vocab: [
    { w: 'understatement', ar: 'تهوين / تقليل من الحجم', pos: 'noun', ex: 'Saying the crash was "unlucky" is an understatement.' },
    { w: 'irony', ar: 'سخرية / مفارقة', pos: 'noun', ex: 'The irony is that the backup failed during the backup talk.' },
    { w: 'not exactly', ar: 'مش بالظبط / أبداً (تهوين)', pos: 'phrase', ex: 'The report is not exactly finished.' },
    { w: 'a bit of a', ar: 'شوية (تهوين عن مشكلة)', pos: 'phrase', ex: 'We have a bit of a problem.' },
    { w: 'to say the least', ar: 'وهذا أقل القول', pos: 'phrase', ex: 'The meeting was long, to say the least.' },
    { w: 'famously', ar: 'بشكل مشهور عنه (سخرية)', pos: 'adverb', ex: 'The tool is famously easy to use. It took us three days.' },
    { w: 'could have been an email', ar: 'كان ممكن يبقى إيميل (سخرية من الاجتماعات)', pos: 'idiom', ex: 'Another meeting that could have been an email.' },
    { w: 'dry humour', ar: 'فكاهة جافة', pos: 'noun', ex: 'His dry humour confused the new hires.' },
    { w: 'tongue-in-cheek', ar: 'بسخرية غير جادة', pos: 'adjective', ex: 'A tongue-in-cheek comment about our "five-minute" deploys.' },
    { w: 'read between the lines', ar: 'يفهم المقصود غير المعلن', pos: 'phrase', ex: 'You have to read between the lines of that email.' }
  ],
  listen: [
    { t: 'The documentation is not exactly complete.', q: 'What does the speaker really mean?', o: ['The documentation is mostly missing', 'The documentation is perfect', 'The documentation is new'], a: 0 },
    { t: 'Oh wonderful, the printer is broken again.', q: 'How does the speaker feel?', o: ['Annoyed — this is irony', 'Genuinely happy', 'Surprised in a good way'], a: 0 },
    { t: 'We have a bit of a situation with the production database.', q: 'What is a bit of a situation?', o: ['Probably a serious problem', 'A tiny issue', 'Good news'], a: 0 },
    { t: 'The meeting was productive, to say the least. We decided nothing in two hours.', q: 'What is being said?', o: ['The meeting was useless — ironic', 'The meeting was great', 'Two hours is short'], a: 0 }
  ],
  read: {
    title: 'The art of saying less',
    text: 'In British offices, "not bad" can mean excellent, and "quite good" can mean disappointing. This is understatement, and it confuses learners because the words and the meaning travel in opposite directions. When a colleague says, "We have a bit of a situation with the payments," do not look for a small problem; check the payment system immediately. When a report calls your plan "ambitious", read between the lines: someone thinks it is impossible. Irony takes this one step further by saying the opposite. "Oh great, another Friday deploy" is not a celebration. The risk for learners is double. First, missing the irony and taking the words literally — agreeing that the Friday deploy is indeed great. Second, using irony too early, because sarcasm needs shared context; your audience must know you well enough to hear the distance between your words and your meaning. The safe starting point is self-directed humour: "My documentation is not exactly complete" from the person who wrote no documentation at all is charming; the same sentence about a colleague\'s work is an attack. Master the listening first. The speaking will follow.',
    qs: [
      { q: 'What can "quite good" mean in a British office?', o: ['Disappointing', 'Excellent', 'Neutral'], a: 0, why: '"quite good" can mean disappointing.' },
      { q: 'What should you do when someone mentions a bit of a situation with payments?', o: ['Check the payment system immediately', 'Relax', 'Wait for details'], a: 0, why: 'do not look for a small problem; check the payment system immediately.' },
      { q: 'Why is irony risky for learners?', o: ['The audience may take the words literally', 'It is grammatically wrong', 'It is too formal'], a: 0, why: 'your audience must know you well enough to hear the distance between your words and your meaning.' },
      { q: 'What is the safe starting point for humour?', o: ['Humour about yourself', 'Humour about colleagues', 'Humour in emails'], a: 0, why: 'The safe starting point is self-directed humour.' }
    ]
  },
  speak: ['The documentation is not exactly complete.', 'We have a bit of a situation with the database.', 'The meeting was long, to say the least.'],
  write: [{
    task: 'اكتب 5 جمل تهوين أو سخرية خفيفة عن مواقف شغل (استخدم not exactly, a bit of a, to say the least, not without).',
    must: ['not exactly'], minWords: 35,
    sample: 'The release was not exactly smooth. We have a bit of a situation with the old server. The documentation is not without its gaps. The meeting was short, to say the least. My estimate was not the most accurate this month.'
  }],
  dictate: ['We have a bit of a situation.', 'The report is not exactly finished.', 'The meeting was long, to say the least.'],
  recall: [
    { ar: 'التوثيق مش بالظبط مكتمل.', en: 'The documentation is not exactly complete.' },
    { ar: 'عندنا مشكلة صغيرة (بمعنى: كبيرة) في الداتابيز.', en: 'We have a bit of a situation with the database.' },
    { ar: 'الاجتماع كان طويل، وهذا أقل القول.', en: 'The meeting was long, to say the least.' }
  ]
});

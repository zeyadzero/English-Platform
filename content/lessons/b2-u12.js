/* B2 · الوحدة 12 — الفهم العميق والحجج (دروس 46-50) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'b2-46', level: 'B2', unit: 'u12',
  title: 'Reading longer texts: skimming, scanning, signposts',
  titleAr: 'قراءة النصوص الطويلة بذكاء',
  goalAr: 'تقرأ نص طويل من غير ما تترجم كل كلمة: تقطّع المهم، وتتبع إشارات التنظيم.',
  explain: [
    '<b>Skimming</b>: اقرأ العنوان، أول جملة من كل فقرة، والخلاصة. كده خدت 80% من الفكرة في دقيقة. <b>Scanning</b>: عينك بتدور على معلومة محددة (رقم، تاريخ، اسم) من غير ما تقرأ الباقي.',
    'إشارات التنظيم (signposts) بتقولك الكاتب رايح فين: <b>Firstly / Moreover / In contrast / As a result / To conclude</b>. لما تلاقي <b>However</b> اعرف إن اللي جاي بيعكس اللي فات.',
    'الكلمة المجهولة متوقفكش: اسأل نفسك، هل هي اسم ولا فعل ولا صفة؟ وهل الجملة كلها إيجابية ولا سلبية؟ غالباً ده كفاية عشان تكمل. <b>The rollout was marred by delays.</b> حتى لو marred جديدة عليك، السياق بيقول إنها حاجة وحشة.',
    'الإشارات المرجعية بتوصل الكلام ببعضه: <b>this, it, they, such, the former, the latter</b>. لما تلاقي <b>this</b> اسأل: بتشاور على إيه بالظبط؟ دي أكتر حاجة بتضيّع القارئ في النصوص الطويلة.'
  ],
  grammar: [
    { p: 'Signposts', f: 'ترتيب: Firstly/Then/Finally | إضافة: Moreover/Furthermore | عكس: However/In contrast | نتيجة: As a result/Consequently', ex: ['Moreover, the cost doubled.', 'Consequently, we cancelled the project.'] }
  ],
  vocab: [
    { w: 'skim', ar: 'يقرأ بسرعة للفكرة العامة', pos: 'verb', ex: 'Skim the report before the meeting.' },
    { w: 'scan', ar: 'يدور بعينه على معلومة', pos: 'verb', ex: 'Scan the log for the word error.' },
    { w: 'moreover', ar: 'وعلاوة على ذلك', pos: 'adverb', ex: 'Moreover, the tool is free.' },
    { w: 'furthermore', ar: 'وإضافة إلى ذلك', pos: 'adverb', ex: 'Furthermore, support ends this year.' },
    { w: 'consequently', ar: 'وبالتالي', pos: 'adverb', ex: 'The disk filled; consequently, the service stopped.' },
    { w: 'in contrast', ar: 'على النقيض', pos: 'phrase', ex: 'In contrast, the old system was stable.' },
    { w: 'the former / the latter', ar: 'الأول / الثاني (من اتنين)', pos: 'phrase', ex: 'We could rewrite or patch; the latter is faster.' },
    { w: 'mar', ar: 'يفسد / يشوّه', pos: 'verb', ex: 'The launch was marred by bugs.' },
    { w: 'gloss over', ar: 'يتجاهل بسرعة / يتغاضى', pos: 'phrasal verb', ex: 'The report glosses over the security risk.' },
    { w: 'get the gist', ar: 'يفهم الفكرة العامة', pos: 'phrase', ex: 'I got the gist of the email without a dictionary.' }
  ],
  listen: [
    { t: 'The migration went smoothly. Moreover, it finished two hours early.', q: 'What does moreover add?', o: ['More good news', 'A problem', 'A contrast'], a: 0 },
    { t: 'The first week was chaotic. In contrast, the second was calm.', q: 'How was the second week?', o: ['Calm', 'Chaotic', 'Busy'], a: 0 },
    { t: 'We could rewrite the module or keep patching it. The latter is cheaper today, but riskier tomorrow.', q: 'What does the latter mean?', o: ['Keep patching it', 'Rewrite the module', 'Buy a new one'], a: 0 },
    { t: 'The report is long; just skim it and scan for the cost figures.', q: 'What should you do?', o: ['Read quickly and find the numbers', 'Read every word', 'Ignore the report'], a: 0 }
  ],
  read: {
    title: 'Why migrations fail',
    text: 'Every year, companies spend millions on system migrations, and every year, many of them fail. Firstly, teams underestimate the hidden connections between systems; a tool that looks simple often feeds five other tools. Moreover, documentation is usually out of date, so the map does not match the territory. The real problems, however, are human. Teams are afraid to touch what they do not understand, and consequently they migrate everything blindly, including the parts that should have been deleted years ago. In contrast, successful migrations start small: one service, one team, one clear measure of success. Two strategies dominate the industry: the big-bang approach, where everything moves at once, and the gradual approach, where old and new run side by side. The former is faster in theory; the latter is safer in practice. Companies that choose the big-bang route often discover, too late, that their rollback plan exists only on paper. To conclude, a migration is not a technical event but an organisational one, and it should be planned as such.',
    qs: [
      { q: 'According to the text, what is the real source of problems?', o: ['Human factors, not technical ones', 'Old hardware', 'Bad vendors'], a: 0, why: 'The real problems, however, are human.' },
      { q: 'What does consequently connect here?', o: ['Fear leads to blind migration', 'Documentation causes fear', 'Deletion causes migration'], a: 0, why: 'Teams are afraid ... and consequently they migrate everything blindly.' },
      { q: 'What do the former and the latter refer to?', o: ['Big-bang and gradual approaches', 'Old and new systems', 'Two companies'], a: 0, why: 'The former is faster (big-bang); the latter is safer (gradual).' },
      { q: 'What is the main conclusion?', o: ['Migration is an organisational event', 'Migration is purely technical', 'Avoid migrations completely'], a: 0, why: 'a migration is not a technical event but an organisational one.' }
    ]
  },
  speak: ['Moreover, the tool is free.', 'The former is faster; the latter is safer.', 'I got the gist of the article without a dictionary.'],
  write: [{
    task: 'اكتب فقرة من 6 جمل عن مشكلة في شغلك، استخدم 4 إشارات تنظيم (Firstly, Moreover, However, Consequently, In contrast...).',
    must: ['however', 'moreover'], minWords: 45,
    sample: 'Our release process is too slow. Firstly, every release needs manual approval from three people. Moreover, the tests take two hours to run. However, the biggest problem is that nobody owns the process. Consequently, every release becomes a small crisis. In contrast, our competitors release daily. We should automate the approvals and speed up the tests.'
  }],
  dictate: ['Moreover, the cost doubled this year.', 'In contrast, the old system was stable.', 'The former is faster; the latter is safer.'],
  recall: [
    { ar: 'وعلاوة على كده، الأداة مجانية.', en: 'Moreover, the tool is free.' },
    { ar: 'الأول أسرع، لكن التاني أأمن.', en: 'The former is faster, but the latter is safer.' },
    { ar: 'فهمت الفكرة العامة من غير قاموس.', en: 'I got the gist without a dictionary.' }
  ]
});

window.LESSONS.push({
  id: 'b2-47', level: 'B2', unit: 'u12',
  title: 'Argument and counter-argument',
  titleAr: 'الحجة والحجة المضادة',
  goalAr: 'تقدّم رأي قوي وترد على الرأي الآخر بأدب واحتراف، في الكتابة والكلام.',
  explain: [
    'الحجة المقنعة بتلعب على طرفين: تعرض وجهة النظر التانية الأول بإنصاف، وبعدين ترد عليها. <b>Admittedly, the new system is expensive. Nevertheless, it will save money in the long run.</b>',
    'أدوات الاعتراف: <b>Admittedly / It is true that / Granted, / While it may seem that...</b> وأدوات الرد: <b>Nevertheless / Even so / That said / Yet</b>. <b>Granted, the old tool is familiar. Even so, familiarity is not a strategy.</b>',
    'قوة الحجة في الدليل: <b>This is supported by... / The data shows that... / A clear example is...</b> رأي من غير دليل مجرد إحساس.',
    'في النقاش الشفهي، صيغ الرد المؤدب: <b>I see where you are coming from, but... / That is a fair point. However... / I am not convinced that... / What this misses is...</b>'
  ],
  grammar: [
    { p: 'اعتراف + رد', f: 'Admittedly/Granted + نقطة الخصم , Nevertheless/Even so + ردك', ex: ['Admittedly, it costs more. Nevertheless, it is worth it.', 'Granted, it is fast. Even so, it breaks too often.'] }
  ],
  vocab: [
    { w: 'admittedly', ar: 'مسلَّم به / بصراحة', pos: 'adverb', ex: 'Admittedly, the price is high.' },
    { w: 'nevertheless', ar: 'ومع ذلك', pos: 'adverb', ex: 'It is risky; nevertheless, we should try.' },
    { w: 'granted', ar: 'صحيح إن', pos: 'adverb', ex: 'Granted, it works. But does it scale?' },
    { w: 'even so', ar: 'حتى مع كده', pos: 'phrase', ex: 'The plan is good. Even so, I have doubts.' },
    { w: 'that said', ar: 'وقال ذلك / بس', pos: 'phrase', ex: 'The tool is great. That said, it is hard to learn.' },
    { w: 'counter-argument', ar: 'حجة مضادة', pos: 'noun', ex: 'Let me answer the obvious counter-argument.' },
    { w: 'convincing', ar: 'مقنع', pos: 'adjective', ex: 'Her argument was convincing.' },
    { w: 'flawed', ar: 'فيه خلل', pos: 'adjective', ex: 'The logic is flawed.' },
    { w: 'long run', ar: 'المدى الطويل', pos: 'phrase', ex: 'It pays off in the long run.' },
    { w: 'trade-off', ar: 'مقايضة / تنازل متبادل', pos: 'noun', ex: 'Speed versus quality is a classic trade-off.' }
  ],
  listen: [
    { t: 'Admittedly, the cloud is convenient. Nevertheless, our data stays on our own servers.', q: 'What is the final position?', o: ['Keep data on own servers', 'Move to the cloud', 'Still deciding'], a: 0 },
    { t: 'Granted, the intern is inexperienced. Even so, her questions made us rethink the design.', q: 'What is the speaker\'s view of the intern?', o: ['Positive overall', 'Negative', 'Neutral'], a: 0 },
    { t: 'I see where you are coming from, but the data shows the opposite.', q: 'What is the speaker doing?', o: ['Disagreeing politely', 'Agreeing fully', 'Changing the subject'], a: 0 },
    { t: 'The tool is expensive. That said, it saved us twenty hours last month alone.', q: 'What is the conclusion?', o: ['The cost is justified', 'The tool is too expensive', 'They stopped using it'], a: 0 }
  ],
  read: {
    title: 'Should small teams use Kubernetes?',
    text: 'Few topics divide engineers like this one. Admittedly, Kubernetes is powerful: it scales automatically, heals itself, and has become the industry standard. Granted, knowing it makes any CV stronger. Nevertheless, power is not free. The platform demands constant attention, deep knowledge, and a surprising amount of glue code. For a small team, this cost is often invisible until something breaks at midnight. Supporters argue that managed services solve this. It is true that a managed cluster removes much of the pain. Even so, the learning curve remains, and the monthly bill can shock a startup. The strongest argument for Kubernetes is future growth; the strongest against is present reality. A convincing answer, then, depends on one question: what problem are you actually solving today? If the honest answer is "we have one server and fifty users", the complexity is hard to justify. If the answer is "we doubled in size three times this year", the trade-off starts to make sense. Tools should follow problems, not fashion.',
    qs: [
      { q: 'What does the writer admit about Kubernetes?', o: ['It is powerful and industry standard', 'It is simple', 'It is cheap'], a: 0, why: 'Admittedly, Kubernetes is powerful ... it has become the industry standard.' },
      { q: 'What is the hidden cost for small teams?', o: ['Constant attention and knowledge', 'The licence fee', 'Slow performance'], a: 0, why: 'The platform demands constant attention, deep knowledge...' },
      { q: 'How does the writer answer the managed-services argument?', o: ['The learning curve and bill remain', 'Managed services do not exist', 'They are always bad'], a: 0, why: 'Even so, the learning curve remains, and the monthly bill can shock a startup.' },
      { q: 'What is the final principle?', o: ['Tools should follow problems, not fashion', 'Always use Kubernetes', 'Never use Kubernetes'], a: 0, why: 'Tools should follow problems, not fashion.' }
    ]
  },
  speak: ['Admittedly, it is expensive. Nevertheless, it is worth it.', 'I see where you are coming from, but the data shows the opposite.', 'The plan is good. That said, I have doubts.'],
  write: [{
    task: 'اكتب فقرة حججية (7-8 جمل) عن قرار تقني عندك: اعترف بنقطة الطرف التاني بـ Admittedly أو Granted، رد بـ Nevertheless أو Even so، وادعم رأيك بدليل، واختم بمبدأ عام.',
    must: ['nevertheless', 'admittedly'], minWords: 50,
    sample: 'Admittedly, rewriting the old system sounds attractive. Granted, the current code is ugly and hard to read. Nevertheless, a rewrite would take six months with no new features. The data shows that most rewrites fail or double their schedule. Even so, we cannot ignore the problem. I propose improving one module every month instead. Tools and code should serve the business, not our taste.'
  }],
  dictate: ['Admittedly, the price is high. Nevertheless, it is worth it.', 'Granted, it works. Even so, it is hard to maintain.', 'That said, the decision is yours.'],
  recall: [
    { ar: 'مسلَّم إنه غالي، بس مع كده يستاهل.', en: 'Admittedly, it is expensive. Nevertheless, it is worth it.' },
    { ar: 'أنا فاهم إنت جاي منين، بس الأرقام بتقول العكس.', en: 'I see where you are coming from, but the data shows the opposite.' },
    { ar: 'الأدوات المفروض تتبع المشاكل، مش الموضة.', en: 'Tools should follow problems, not fashion.' }
  ]
});

window.LESSONS.push({
  id: 'b2-48', level: 'B2', unit: 'u12',
  title: 'Hedging: cautious and precise claims',
  titleAr: 'لغة الحذر والدقة',
  goalAr: 'تقول رأيك بدرجة الثقة الصح: متبالغش، ومتكونش ضعيف — اللغة اللي بتحترمها التقارير والاجتماعات.',
  explain: [
    'المبالغة بتهد المصداقية: <b>This always fails.</b> أول استثناء هيقتل كلامك. الأدق: <b>This tends to fail under load.</b> · <b>In most cases, the cache is the problem.</b>',
    'أدوات التحفظ: <b>tends to / generally / in most cases / it seems that / it appears that / arguably / roughly / approximately / more or less</b>. <b>The rollout will roughly double our capacity.</b>',
    'للتخمين المهني: <b>It is likely that... / It is unlikely that... / There is a good chance that... / The evidence suggests that...</b> <b>The logs suggest that the leak started on Tuesday.</b>',
    'في الشغل ده مش ضعف، ده احتراف: <b>I could be wrong, but... / As far as I know... / Correct me if I am wrong, but...</b> العبارات دي بتفتح باب للنقاش بدل الصدام.'
  ],
  grammar: [
    { p: 'درجات الثقة', f: 'It seems/appears that | tend to + فعل | likely/unlikely | suggest that', ex: ['It appears that the fix worked.', 'The evidence suggests a memory leak.', 'This tends to happen at night.'] }
  ],
  vocab: [
    { w: 'tend to', ar: 'يميل لـ / غالباً', pos: 'phrase', ex: 'Servers tend to fail at the worst time.' },
    { w: 'it seems', ar: 'يبدو أن', pos: 'phrase', ex: 'It seems that the update broke something.' },
    { w: 'apparently', ar: 'على ما يبدو', pos: 'adverb', ex: 'Apparently, the password was never changed.' },
    { w: 'arguably', ar: 'يمكن القول أن', pos: 'adverb', ex: 'This is arguably our best release.' },
    { w: 'roughly', ar: 'تقريباً', pos: 'adverb', ex: 'The migration took roughly six weeks.' },
    { w: 'as far as I know', ar: 'على حد علمي', pos: 'phrase', ex: 'As far as I know, the backup ran last night.' },
    { w: 'evidence suggests', ar: 'الأدلة تشير إلى', pos: 'phrase', ex: 'The evidence suggests human error.' },
    { w: 'unlikely', ar: 'مستبعد', pos: 'adjective', ex: 'It is unlikely that two disks failed together.' },
    { w: 'in most cases', ar: 'في معظم الحالات', pos: 'phrase', ex: 'In most cases, a restart fixes it.' },
    { w: 'more or less', ar: 'تقريباً / إلى حد كبير', pos: 'phrase', ex: 'The new version is more or less ready.' }
  ],
  listen: [
    { t: 'It seems that the memory leak started after Tuesday\'s deploy.', q: 'How certain is the speaker?', o: ['Fairly confident but not certain', 'One hundred percent certain', 'Guessing randomly'], a: 0 },
    { t: 'As far as I know, nobody has touched that config since March.', q: 'What is the speaker saying?', o: ['To the best of their knowledge', 'They checked everything', 'They touched the config'], a: 0 },
    { t: 'The API tends to slow down when the queue grows.', q: 'What happens?', o: ['It usually slows with a big queue', 'It always stops', 'It never slows'], a: 0 },
    { t: 'It is unlikely that the two failures are a coincidence.', q: 'What does the speaker believe?', o: ['The failures are probably connected', 'The failures are random', 'There were no failures'], a: 0 }
  ],
  read: {
    title: 'A careful incident review',
    text: 'We cannot yet say with certainty what happened on Sunday night, but the evidence suggests a chain of small failures rather than one big one. The first alert appears to have fired at 23:14, roughly forty minutes before the outage. It seems that nobody saw it, because the on-call phone was apparently charging in another room. The database logs suggest that connections started to grow at about the same time; this tends to happen when the cache stops answering. It is likely that the cache crashed first, though we could be wrong. It is unlikely that the traffic spike alone caused the failure — Sunday traffic is generally low. As far as we know, no deploy happened that evening, but we are still checking. Arguably, the most important finding is not technical: our alert process depends on one phone and one person. That, more or less, is the real bug. We will publish a final report when the picture is complete; early certainty is usually wrong.',
    qs: [
      { q: 'What does the evidence suggest?', o: ['A chain of small failures', 'One big failure', 'An attack'], a: 0, why: 'the evidence suggests a chain of small failures rather than one big one.' },
      { q: 'Why was the first alert missed?', o: ['The phone was charging in another room', 'The alert never fired', 'Everyone was asleep'], a: 0, why: 'the on-call phone was apparently charging in another room.' },
      { q: 'What probably crashed first?', o: ['The cache', 'The database', 'The network'], a: 0, why: 'It is likely that the cache crashed first, though we could be wrong.' },
      { q: 'What is the real bug according to the writer?', o: ['The alert process depends on one phone and one person', 'The cache software', 'Sunday traffic'], a: 0, why: 'our alert process depends on one phone and one person. That ... is the real bug.' }
    ]
  },
  speak: ['It seems that the update broke something.', 'As far as I know, the backup ran last night.', 'The evidence suggests a memory leak.'],
  write: [{
    task: 'اكتب مراجعة حادثة حذرة (6 جمل): استخدم it seems, likely/unlikely, as far as I know, tends to — من غير أي ادعاء مؤكد 100%.',
    must: ['it seems', 'likely'], minWords: 45,
    sample: 'It seems that the problem started around midnight. The logs suggest that the disk filled up slowly over several days. As far as I know, nobody received an alert. It is likely that the monitoring gap is the main issue. A complete failure of two disks is unlikely. This tends to happen when cleanup jobs stop running.'
  }],
  dictate: ['It seems that the fix worked.', 'As far as I know, nobody touched the config.', 'The API tends to slow down under load.'],
  recall: [
    { ar: 'يبدو إن التحديث كسر حاجة.', en: 'It seems that the update broke something.' },
    { ar: 'على حد علمي، محدش لمس الإعدادات دي.', en: 'As far as I know, nobody touched that config.' },
    { ar: 'مستبعد إن الفشلين دول صدفة.', en: 'It is unlikely that the two failures are a coincidence.' }
  ]
});

window.LESSONS.push({
  id: 'b2-49', level: 'B2', unit: 'u12',
  title: 'Describing data, trends and numbers',
  titleAr: 'وصف البيانات والاتجاهات',
  goalAr: 'توصف رسم بياني أو أرقام في اجتماع أو تقرير بجمل جاهزة ودقيقة.',
  explain: [
    'الحركة: <b>rise / increase / grow</b> (صعود) · <b>fall / drop / decline / decrease</b> (هبوط) · <b>remain stable / level off / flatten</b> (ثبات) · <b>fluctuate</b> (تذبذب). <b>Traffic rose sharply in May.</b>',
    'السرعة والحجم بصفات: <b>sharply / dramatically / significantly</b> (بقوة) · <b>gradually / steadily / slightly</b> (بهدوء) · <b>suddenly</b> (فجأة). لاحظ الترتيب: verb + adverb: <b>costs fell gradually</b>، أو adjective + noun: <b>a sharp fall</b>.',
    'الأرقام: <b>rose from 20% to 35%</b> (من... لـ) · <b>increased by 15%</b> (بمقدار) · <b>doubled / tripled / halved</b> · <b>peaked at 900</b> (وصل للقمة عند) · <b>reached a low of</b> (وصل لأدنى نقطة).',
    'الجملة الذهبية للعرض: <b>As you can see, X rose sharply from A to B, while Y remained stable.</b> وللاستنتاج: <b>What this tells us is...</b>'
  ],
  grammar: [
    { p: 'وصف التغيير', f: 'verb + adverb (rose sharply) | a + adjective + noun (a sharp rise) | from X to Y | by X% | peak at', ex: ['Sales increased by ten percent.', 'There was a steady rise in traffic.', 'Errors peaked at midnight.'] }
  ],
  vocab: [
    { w: 'sharply', ar: 'بشكل حاد', pos: 'adverb', ex: 'Prices rose sharply in June.' },
    { w: 'gradually', ar: 'تدريجياً', pos: 'adverb', ex: 'Traffic grew gradually over the year.' },
    { w: 'steadily', ar: 'بثبات', pos: 'adverb', ex: 'The queue grew steadily all night.' },
    { w: 'fluctuate', ar: 'يتذبذب', pos: 'verb', ex: 'Response times fluctuated all day.' },
    { w: 'level off', ar: 'يستقر بعد صعود', pos: 'phrasal verb', ex: 'Growth levelled off in August.' },
    { w: 'peak', ar: 'يصل للقمة / القمة', pos: 'verb', ex: 'Usage peaked at nine in the evening.' },
    { w: 'plummet', ar: 'يهوي بسرعة', pos: 'verb', ex: 'Sales plummeted after the price change.' },
    { w: 'double / halve', ar: 'يتضاعف / ينخفض للنصف', pos: 'verb', ex: 'Traffic doubled; errors halved.' },
    { w: 'account for', ar: 'يمثل نسبة من', pos: 'phrasal verb', ex: 'Mobile users account for sixty percent of traffic.' },
    { w: 'respectively', ar: 'على الترتيب', pos: 'adverb', ex: 'Teams A and B finished in 3 and 5 days, respectively.' }
  ],
  listen: [
    { t: 'Traffic rose sharply from two hundred to nine hundred, then levelled off.', q: 'What happened at the end?', o: ['Traffic stopped growing', 'Traffic kept rising', 'Traffic fell'], a: 0 },
    { t: 'Errors peaked at midnight and then fell gradually until morning.', q: 'When were errors highest?', o: ['At midnight', 'In the morning', 'At noon'], a: 0 },
    { t: 'Desktop users account for forty percent of visits, while mobile accounts for the rest.', q: 'What share is mobile?', o: ['Sixty percent', 'Forty percent', 'Half'], a: 0 },
    { t: 'Costs doubled last year but have remained stable since January.', q: 'What is the current trend?', o: ['Stable', 'Rising', 'Falling'], a: 0 }
  ],
  read: {
    title: 'Reading the dashboard',
    text: 'Let me walk you through last quarter\'s numbers. Traffic grew steadily from January, rising from twenty thousand to thirty-five thousand daily visits by the end of March — an increase of seventy-five percent. As you can see, mobile users now account for sixty percent of visits, while desktop and tablet make up thirty-five and five percent respectively. Response times told a different story: they remained stable until mid-February, then rose sharply after the marketing campaign, peaking at nine hundred milliseconds during the launch week. After we added the second server, they fell gradually and levelled off at around three hundred. Error rates fluctuated throughout the quarter but never crossed two percent. What this tells us is simple: growth is healthy, capacity planning worked, and the next risk is storage. Disk usage rose by forty percent in one month, and if the trend continues, we will run out of space by July.',
    qs: [
      { q: 'By how much did traffic grow in the quarter?', o: ['Seventy-five percent', 'Thirty-five percent', 'Sixty percent'], a: 0, why: 'an increase of seventy-five percent.' },
      { q: 'What happened to response times after the campaign?', o: ['They rose sharply, peaked, then fell gradually', 'They stayed stable all quarter', 'They fell immediately'], a: 0, why: 'rose sharply ... peaking at nine hundred milliseconds ... fell gradually and levelled off.' },
      { q: 'How did error rates behave?', o: ['Fluctuated under two percent', 'Rose steadily', 'Peaked at five percent'], a: 0, why: 'Error rates fluctuated ... but never crossed two percent.' },
      { q: 'What is the next risk?', o: ['Running out of storage by July', 'Mobile traffic', 'Error rates'], a: 0, why: 'we will run out of space by July.' }
    ]
  },
  speak: ['Traffic rose sharply from twenty to thirty-five thousand.', 'Mobile users account for sixty percent of visits.', 'Errors peaked at midnight and then fell gradually.'],
  write: [{
    task: 'اكتب فقرة (6 جمل) توصف أرقام من شغلك أو تخيلها: استخدم from...to، by، account for، peak، level off.',
    must: ['from', 'to'], minWords: 45,
    sample: 'Our user base grew steadily this year, rising from five hundred to two thousand users. Mobile users account for seventy percent of traffic. Response times remained stable until May, then rose sharply and peaked at two seconds. After the upgrade, they fell gradually and levelled off at half a second. Storage use increased by thirty percent last month. What this tells us is that we need a bigger server soon.'
  }],
  dictate: ['Traffic rose sharply and then levelled off.', 'Errors peaked at midnight.', 'Mobile accounts for sixty percent of visits.'],
  recall: [
    { ar: 'الزيارات زادت من عشرين ألف لخمسة وثلاثين ألف.', en: 'Traffic rose from twenty thousand to thirty-five thousand.' },
    { ar: 'مستخدمين الموبايل بيمثلو ستين في المية من الزيارات.', en: 'Mobile users account for sixty percent of visits.' },
    { ar: 'الأخطاء وصلت للقمة في نص الليل.', en: 'Errors peaked at midnight.' }
  ]
});

window.LESSONS.push({
  id: 'b2-50', level: 'B2', unit: 'u12',
  title: 'Speaking at length: structuring a long answer',
  titleAr: 'الكلام الطويل المنظم',
  goalAr: 'تجاوب على سؤال مفتوح في انترفيو أو اجتماع بإجابة منظمة من دقيقة لدقيقتين، من غير ما تتلخبط.',
  explain: [
    'هيكل الإجابة الطويلة: <b>إجابة مباشرة → سبب → مثال → خلاصة</b>. <b>Do you prefer remote work? Generally, yes. The main reason is focus. For example, last month I finished a complex migration from home in two days, which would have taken a week in the office. So, on balance, remote wins for deep work.</b>',
    'أدوات كسب الوقت وهيكلة الكلام: <b>That is an interesting question. / Let me think. / There are two sides to this. / To give you an example... / What I mean is... / To sum up...</b>',
    'للمقارنة بين خيارين: <b>On the one hand... on the other hand... / The main difference is... / If I had to choose, I would say...</b>',
    'قاعدة الانترفيو: متجاوبش بكلمة واحدة، ومتسرحش. جاوب في 4-6 جمل، ولو السؤال كبير، قسّم إجابتك: <b>Let me break this into two parts.</b>'
  ],
  grammar: [
    { p: 'هيكل الإجابة', f: 'Generally/Overall + إجابة | The main reason is | For example/instance | So, on balance / To sum up', ex: ['Generally, I prefer small teams.', 'For instance, in my last project...', 'To sum up, it depends on the goal.'] }
  ],
  vocab: [
    { w: 'on the one hand', ar: 'من ناحية', pos: 'phrase', ex: 'On the one hand, it is fast.' },
    { w: 'on the other hand', ar: 'من ناحية تانية', pos: 'phrase', ex: 'On the other hand, it is expensive.' },
    { w: 'to give an example', ar: 'لإعطاء مثال', pos: 'phrase', ex: 'To give you an example, last week...' },
    { w: 'to sum up', ar: 'للتلخيص', pos: 'phrase', ex: 'To sum up, both options work.' },
    { w: 'on balance', ar: 'في الميزان / بشكل عام', pos: 'phrase', ex: 'On balance, the change was positive.' },
    { w: 'break down', ar: 'يقسم لأجزاء', pos: 'phrasal verb', ex: 'Let me break this down into two parts.' },
    { w: 'elaborate', ar: 'يتوسع في الشرح', pos: 'verb', ex: 'Could you elaborate on that point?' },
    { w: 'off the top of my head', ar: 'من على راسي / من الذاكرة', pos: 'phrase', ex: 'Off the top of my head, I would say three reasons.' },
    { w: 'come back to', ar: 'يرجع لنقطة', pos: 'phrasal verb', ex: 'Let me come back to your first question.' },
    { w: 'in the short term', ar: 'على المدى القصير', pos: 'phrase', ex: 'In the short term, we need a quick fix.' }
  ],
  listen: [
    { t: 'That is an interesting question. Let me break it down into two parts.', q: 'What is the speaker going to do?', o: ['Split the answer into two parts', 'Refuse to answer', 'Ask a question'], a: 0 },
    { t: 'On the one hand, the office is better for teamwork. On the other hand, home is better for focus.', q: 'What is the structure?', o: ['Comparing two sides', 'Giving one opinion', 'Telling a story'], a: 0 },
    { t: 'To sum up, I would say the project was a success, despite the slow start.', q: 'What is the final judgment?', o: ['Success', 'Failure', 'Too early to say'], a: 0 },
    { t: 'Off the top of my head, I can think of three reasons.', q: 'What does the speaker mean?', o: ['Answering from memory', 'Reading from notes', 'Refusing to guess'], a: 0 }
  ],
  read: {
    title: 'Answering "Tell me about yourself"',
    text: 'The most common interview question is also the most dangerous, because a weak answer sets the tone for everything that follows. The strong answer has a shape: present, past, future. "I am a DevOps engineer with three years of experience. In my current role, I manage the cloud infrastructure for a payment company, where I recently led a migration that cut costs by thirty percent. Before that, I worked in technical support, which taught me how users actually think. Now I am looking for a bigger system and a team that values automation." Notice what this does: it answers in four sentences, it gives one number, and it ends by looking forward. What it does not do is retell the whole CV or start from childhood. If the interviewer wants more, they will ask. A good rule is ninety seconds: long enough to show structure, short enough to keep attention. Practise this answer aloud until it sounds natural, because the first two minutes of an interview often decide the last two.',
    qs: [
      { q: 'What is the recommended structure?', o: ['Present, past, future', 'Childhood to today', 'Future plans only'], a: 0, why: 'The strong answer has a shape: present, past, future.' },
      { q: 'How many sentences does the example answer use?', o: ['Four', 'Ten', 'Two'], a: 0, why: 'it answers in four sentences.' },
      { q: 'What should the answer include?', o: ['One number', 'The full CV', 'Salary expectations'], a: 0, why: 'it gives one number.' },
      { q: 'What is the ninety-second rule about?', o: ['Balancing structure and attention', 'Speaking slowly', 'Timing the whole interview'], a: 0, why: 'long enough to show structure, short enough to keep attention.' }
    ]
  },
  speak: ['That is an interesting question. Let me think.', 'On the one hand, the office is better for teamwork.', 'To sum up, I would say it depends on the goal.'],
  write: [{
    task: 'اكتب إجابة منظمة (7-8 جمل) على سؤال: "Do you prefer working alone or in a team?" — استخدم On the one hand، مثال حقيقي، و To sum up.',
    must: ['on the one hand', 'to sum up'], minWords: 55,
    sample: 'On the one hand, I enjoy working alone on complex problems, because I can focus deeply for hours. For example, I once solved a difficult performance bug in one quiet evening. On the other hand, teams catch mistakes early and make work more fun. In my experience, the best weeks mix both: planning together, then building alone. To sum up, I prefer a team that respects quiet time.'
  }],
  dictate: ['Let me break this down into two parts.', 'On the other hand, home is better for focus.', 'To sum up, both options have advantages.'],
  recall: [
    { ar: 'من ناحية، المكتب أحسن للشغل الجماعي.', en: 'On the one hand, the office is better for teamwork.' },
    { ar: 'للتلخيص، أنا شايف إن المشروع نجح.', en: 'To sum up, I would say the project was a success.' },
    { ar: 'من على راسي، عندي ثلاث أسباب.', en: 'Off the top of my head, I can think of three reasons.' }
  ]
});

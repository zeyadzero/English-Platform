/* C1 · الوحدة 16 — الإنجليزي الأكاديمي والمهني المتقدم (دروس 63-66) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'c1-63', level: 'C1', unit: 'u16',
  title: 'Academic style: nominalisation and precision',
  titleAr: 'الأسلوب الأكاديمي',
  goalAr: 'تكتب بالأسلوب اللي بتحترمه الأبحاث والتقارير الكبيرة: أسماء بدل أفعال، ودقة بدل انفعال.',
  explain: [
    'الـ nominalisation: تحويل الفعل لاسم، وهو بصمة الكتابة الرسمية: <b>We analysed the data and decided...</b> (عادي) ← <b>An analysis of the data led to the decision...</b> (أكاديمي). <b>fail → failure, grow → growth, decide → decision, investigate → investigation</b>.',
    'الشكل ده بيخلي الجملة تبدأ بالفكرة مش بالشخص: <b>The rapid growth of traffic caused the failure of the old server.</b> مقارنة بـ <b>Traffic grew fast, so the old server failed.</b> الاتنين صح، لكن الأولى بتقراها في الأوراق البحثية.',
    'متزودهاش: جملة فيها 4 أسماء مجردة بتبقى ثقيلة حتى على المتخصصين. القاعدة: nominalisation واحدة أو اتنين في الجملة، والباقي أفعال حية.',
    'أدوات الربط الأكاديمية: <b>Furthermore / Consequently / Nevertheless / In light of / With respect to / It follows that</b>. <b>In light of these findings, it follows that the assumption was incorrect.</b>'
  ],
  grammar: [
    { p: 'Nominalisation', f: 'verb → noun: analyse→analysis, fail→failure, decide→decision, improve→improvement, migrate→migration', ex: ['We improved the system → The improvement of the system...', 'Costs rose → The rise in costs...'] }
  ],
  vocab: [
    { w: 'analysis', ar: 'تحليل', pos: 'noun', ex: 'An analysis of the logs revealed the cause.' },
    { w: 'failure', ar: 'فشل', pos: 'noun', ex: 'The failure of the backup went unnoticed.' },
    { w: 'assumption', ar: 'افتراض', pos: 'noun', ex: 'The design rests on one risky assumption.' },
    { w: 'in light of', ar: 'في ضوء', pos: 'phrase', ex: 'In light of recent events, we changed the plan.' },
    { w: 'it follows that', ar: 'ينتج عن ذلك أن', pos: 'phrase', ex: 'It follows that the theory was wrong.' },
    { w: 'with respect to', ar: 'فيما يتعلق بـ', pos: 'phrase', ex: 'With respect to costs, the plan is sound.' },
    { w: 'finding', ar: 'نتيجة بحثية', pos: 'noun', ex: 'The findings surprised the committee.' },
    { w: 'significant', ar: 'ذو دلالة', pos: 'adjective', ex: 'There was a significant drop in errors.' },
    { w: 'demonstrate', ar: 'يوضح بالدليل', pos: 'verb', ex: 'The data demonstrates a clear trend.' },
    { w: 'facilitate', ar: 'يسهّل (رسمي)', pos: 'verb', ex: 'The new tool facilitates collaboration.' }
  ],
  listen: [
    { t: 'An analysis of last quarter\'s data led to a revision of our assumptions.', q: 'What happened?', o: ['Analysis caused a change in assumptions', 'Data was deleted', 'The quarter ended'], a: 0 },
    { t: 'The rapid growth of traffic resulted in the failure of the old server.', q: 'What caused what?', o: ['Growth caused the server failure', 'The server caused growth', 'Traffic fell'], a: 0 },
    { t: 'In light of these findings, the decision to postpone was inevitable.', q: 'Why was the decision made?', o: ['Because of the findings', 'Despite the findings', 'Before the findings'], a: 0 },
    { t: 'The improvement in response times was significant, though the cost increase was not trivial.', q: 'What is the trade-off?', o: ['Better speed, higher cost', 'Worse speed, lower cost', 'Both improved'], a: 0 }
  ],
  read: {
    title: 'Why engineering reports sound the way they do',
    text: 'Consider two sentences. "We looked at the logs and found that the server was too small." "An examination of the logs revealed insufficient server capacity." The second is not merely longer; it does different work. By converting verbs into nouns — examination, capacity — the writer removes the person and installs the fact. This is nominalisation, and it is the single most recognisable feature of formal technical writing. Its power lies in focus: a sentence that begins with "The rapid growth of traffic" is a sentence about traffic, no matter who observed it. Its danger lies in density. "The implementation of the optimisation resulted in the facilitation of a reduction in response times" says, in plain words, "we made it faster." Experienced readers translate such sentences with effort, and some stop trying. The best technical writers therefore use nominalisation selectively: one at the start of a sentence to name the topic, plain verbs everywhere else. In light of these observations, the recommendation is simple. Write the first draft in human language, then upgrade the two or three sentences that carry the most weight. The improvement in clarity will be significant. Or rather: you will be clearer.',
    qs: [
      { q: 'What does nominalisation do to the writer?', o: ['Removes the person and installs the fact', 'Adds personality', 'Shortens sentences'], a: 0, why: 'the writer removes the person and installs the fact.' },
      { q: 'What is the danger of nominalisation?', o: ['Dense sentences that readers stop decoding', 'Informality', 'Shortage of nouns'], a: 0, why: 'Its danger lies in density.' },
      { q: 'What does the long example sentence actually say?', o: ['We made it faster', 'We bought a server', 'Response times rose'], a: 0, why: 'says, in plain words, "we made it faster."' },
      { q: 'What is the practical recommendation?', o: ['Draft plainly, then nominalise the heaviest sentences', 'Always write academically', 'Never use nouns'], a: 0, why: 'Write the first draft in human language, then upgrade the two or three sentences that carry the most weight.' }
    ]
  },
  speak: ['An analysis of the data revealed the cause.', 'The rapid growth of traffic caused the failure.', 'In light of these findings, we changed the plan.'],
  write: [{
    task: 'حوّل 3 جمل عادية لأسلوب أكاديمي بالـ nominalisation، واكتب جملتين ربط بـ In light of و Consequently.',
    must: ['in light of'], minWords: 40,
    sample: 'We analysed the logs → An analysis of the logs revealed the problem. Traffic grew quickly → The rapid growth of traffic caused instability. We decided to wait → The decision to postpone was made after the review. In light of these findings, the design was revised. Consequently, the launch was delayed by one month.'
  }],
  dictate: ['An analysis of the logs revealed the cause.', 'In light of these findings, the plan changed.', 'The improvement in response times was significant.'],
  recall: [
    { ar: 'تحليل اللوجز كشف السبب.', en: 'An analysis of the logs revealed the cause.' },
    { ar: 'في ضوء النتايج دي، غيرنا الخطة.', en: 'In light of these findings, we changed the plan.' },
    { ar: 'النمو السريع في الزيارات سبب فشل السيرفر القديم.', en: 'The rapid growth of traffic caused the failure of the old server.' }
  ]
});

window.LESSONS.push({
  id: 'c1-64', level: 'C1', unit: 'u16',
  title: 'Complex syntax: participle and reduced clauses',
  titleAr: 'التراكيب المعقدة',
  goalAr: 'تقرأ وتكتب الجمل الطويلة المركبة اللي بتتشال منها الكلمات الزيادة — ستايل الأدب والتقارير الكبيرة.',
  explain: [
    'الـ participle clause بيشيل الفاعل المكرر والرابط: <b>When the disk is full, the service stops.</b> ← <b>Being full, the disk caused the service to stop.</b> أو: <b>Having finished the tests, we deployed.</b> (بعد ما خلصنا).',
    '<b>Having + تصريف ثالث</b> = حدث قبل التاني: <b>Having identified the cause, the team fixed it in an hour.</b> الترتيب الزمني واضح من غير كلمة after.',
    'الـ reduced relative: <b>The server that is located in Cairo... </b> ← <b>The server located in Cairo...</b> · <b>The engineer who was responsible...</b> ← <b>The engineer responsible...</b> · <b>Anyone wanting access should ask.</b>',
    'ليه الموضوع مهم؟ لأن النصوص الاحترافية مليانة بيه، وقارئه بيختصر 30% من وقت القراءة. وكاتبه بيبان مستواه فوراً. جرّب تقرأ الجملة دي: <b>Designed in a hurry, maintained by nobody, and trusted by everyone, the old server was a disaster waiting to happen.</b>'
  ],
  grammar: [
    { p: 'Participle clauses', f: '-ing clause (حدث متزامن/سبب) | Having + pp (حدث سابق) | past participle clause (مجهول)', ex: ['Running out of memory, the service crashed.', 'Having finished, we left.', 'Built in 2010, the system is old.'] },
    { p: 'Reduced relative', f: 'noun + past participle | noun + adjective | noun + -ing', ex: ['The server located in Cairo is fast.', 'The engineer responsible is away.', 'Anyone needing help can ask.'] }
  ],
  vocab: [
    { w: 'having said that', ar: 'وقيل كده / مع قول ذلك', pos: 'phrase', ex: 'Having said that, the plan might still work.' },
    { w: 'located', ar: 'موجود في (مكان)', pos: 'adjective', ex: 'The servers located abroad are slower for us.' },
    { w: 'responsible', ar: 'مسؤول عن', pos: 'adjective', ex: 'The engineer responsible is on holiday.' },
    { w: 'provided', ar: 'بشرط أن', pos: 'conjunction', ex: 'You can deploy, provided the tests pass.' },
    { w: 'assuming', ar: 'على افتراض أن', pos: 'conjunction', ex: 'Assuming the data is correct, the plan works.' },
    { w: 'given', ar: 'بالنظر إلى / بافتراض', pos: 'preposition', ex: 'Given the deadline, we should start now.' },
    { w: 'judging by', ar: 'بالحكم من خلال', pos: 'phrase', ex: 'Judging by the logs, the problem is old.' },
    { w: 'generally speaking', ar: 'بشكل عام', pos: 'phrase', ex: 'Generally speaking, simple systems last longer.' },
    { w: 'all things considered', ar: 'بعد النظر في كل شيء', pos: 'phrase', ex: 'All things considered, the launch went well.' },
    { w: 'strictly speaking', ar: 'بالمعنى الدقيق', pos: 'phrase', ex: 'Strictly speaking, it is a cache, not a database.' }
  ],
  listen: [
    { t: 'Having finished the migration, the team took a well-earned break.', q: 'What happened first?', o: ['The migration finished', 'The break happened', 'Both together'], a: 0 },
    { t: 'The server located in the Frankfurt data centre handles European traffic.', q: 'Which server handles European traffic?', o: ['The one in Frankfurt', 'All servers', 'The local one'], a: 0 },
    { t: 'You can start the rollout, provided the staging tests all pass.', q: 'What is the condition?', o: ['Staging tests must pass', 'The rollout starts first', 'No condition'], a: 0 },
    { t: 'Judging by the logs, the problem started long before we noticed.', q: 'What does the speaker conclude?', o: ['The problem is older than we thought', 'The logs are wrong', 'The problem is new'], a: 0 }
  ],
  read: {
    title: 'A system biography',
    text: 'Designed in a hurry during the startup\'s first year, the billing system entered service with no documentation and one maintainer. Having survived two funding rounds and three office moves, it acquired a reputation for immortality. Nobody dared to touch it. The engineer responsible, hired in 2019 and promoted twice since, became the documentation. Colleagues needing answers visited his desk; managers wanting changes visited twice. Running on hardware installed a decade ago, the machine hosting the system generated heat, noise and loyalty in equal measure. When he announced his resignation, the company finally looked at what it had been avoiding. Auditing the code, consultants found elegance, horror and comments in three languages. "Assuming nothing breaks," the new plan began, "migration will take six months." Given the system\'s history, nobody believed the assumption. All things considered, the migration took eleven. Judging by the final invoice, the lesson was expensive: a system maintained by one person is not maintained at all. Having said that, the old server still runs in a corner of the office, refusing — strictly speaking, being refused — retirement.',
    qs: [
      { q: 'What does "became the documentation" mean?', o: ['All knowledge lived in the engineer\'s head', 'He wrote manuals', 'He deleted files'], a: 0, why: 'Colleagues needing answers visited his desk.' },
      { q: 'What does "Having survived two funding rounds..." tell us?', o: ['These events happened before the reputation', 'They happened after', 'They never happened'], a: 0, why: 'Having + past participle marks earlier events.' },
      { q: 'Why did nobody believe "assuming nothing breaks"?', o: ['Given the system\'s history, things always broke', 'The consultants were wrong', 'The plan was in three languages'], a: 0, why: 'Given the system\'s history, nobody believed the assumption.' },
      { q: 'What is the expensive lesson?', o: ['A system with one maintainer is not maintained', 'Migration always takes six months', 'Consultants are slow'], a: 0, why: 'a system maintained by one person is not maintained at all.' }
    ]
  },
  speak: ['Having finished the tests, we deployed.', 'The server located in Frankfurt handles Europe.', 'Given the deadline, we should start now.'],
  write: [{
    task: 'اكتب 6 جمل بتراكيب الدرس: 2 بـ Having + pp، واحدة reduced relative، واحدة تبدأ بـ participle clause، وجملة بـ provided أو given.',
    must: ['having', 'located'], minWords: 45,
    sample: 'Having identified the bug, we fixed it in an hour. Having deployed on Friday, we spent the weekend watching dashboards. The server located in Cairo handles local traffic. Running low on memory, the service restarted itself. Given the traffic, we need two more servers. You can proceed, provided the tests pass.'
  }],
  dictate: ['Having finished the tests, we deployed.', 'The server located in Cairo is fast.', 'Given the deadline, we should start now.'],
  recall: [
    { ar: 'بعد ما خلصنا الاختبارات، عملنا deploy.', en: 'Having finished the tests, we deployed.' },
    { ar: 'السيرفر الموجود في القاهرة سريع.', en: 'The server located in Cairo is fast.' },
    { ar: 'بالنظر للموعد النهائي، لازم نبدأ دلوقتي.', en: 'Given the deadline, we should start now.' }
  ]
});

window.LESSONS.push({
  id: 'c1-65', level: 'C1', unit: 'u16',
  title: 'Negotiating and persuading at a senior level',
  titleAr: 'التفاوض والإقناع',
  goalAr: 'تتفاوض على مرتب، سعر، أو قرار تقني بثقة: تفتح عالي، تتنازل بذكاء، وتوصل لاتفاق الكل مبسوط منه.',
  explain: [
    'الافتتاح: اطلب أكتر من اللي تقبله بشوية، لكن برقم مبرر: <b>Based on the scope, we were thinking of around forty thousand.</b> الرقم من غير مبرر = مغامرة.',
    'التنازل المشروط — أهم جملة في التفاوض: <b>If you..., then we could...</b> متتنازلش بلاش: <b>If you can sign this month, we could offer ten percent off.</b> · <b>If we drop that feature, the price works.</b>',
    'الرد على الضغط: <b>I understand the budget is tight. Let me see what I can do.</b> · <b>That is below our cost — what I can offer instead is...</b> · <b>Can you meet us halfway?</b>',
    'الإغلاق: <b>So, to confirm: delivery in six weeks, payment in two instalments, and support for a year. Are we agreed?</b> لخص كل نقطة وخد الموافقة على المجموع، مش نقطة نقطة من الذاكرة.'
  ],
  grammar: [
    { p: 'العرض المشروط', f: 'If you + حاضر , we could + فعل | We would be prepared to + فعل , if...', ex: ['If you sign this week, we could add free training.', 'We would be prepared to lower the price, if the contract is for two years.'] }
  ],
  vocab: [
    { w: 'negotiate', ar: 'يفاوض', pos: 'verb', ex: 'We negotiated for two weeks before signing.' },
    { w: 'concession', ar: 'تنازل', pos: 'noun', ex: 'Every concession should buy something.' },
    { w: 'instalment', ar: 'قسط', pos: 'noun', ex: 'Payment in three instalments.' },
    { w: 'meet halfway', ar: 'يتقابل في النص', pos: 'phrase', ex: 'Can you meet us halfway on the price?' },
    { w: 'bottom line', ar: 'الحد الأدنى / المحصلة', pos: 'phrase', ex: 'Our bottom line is thirty thousand.' },
    { w: 'walk away', ar: 'ينسحب من الصفقة', pos: 'phrasal verb', ex: 'Be ready to walk away.' },
    { w: 'leverage', ar: 'قوة تفاوضية', pos: 'noun', ex: 'Their deadline gives us leverage.' },
    { w: 'scope', ar: 'نطاق العمل', pos: 'noun', ex: 'The price depends on the scope.' },
    { w: 'counter-offer', ar: 'عرض مضاد', pos: 'noun', ex: 'They made a counter-offer of thirty-five.' },
    { w: 'deal-breaker', ar: 'شرط لا يقبل التفاوض', pos: 'noun', ex: 'A six-month payment delay is a deal-breaker.' }
  ],
  listen: [
    { t: 'If you can commit to twelve months, we could offer fifteen percent off.', q: 'What is the condition for the discount?', o: ['A twelve-month commitment', 'Paying cash', 'Signing today'], a: 0 },
    { t: 'That is below our cost. What I can offer instead is extended support.', q: 'What does the speaker do?', o: ['Refuses the price, offers something else', 'Accepts the price', 'Ends the negotiation'], a: 0 },
    { t: 'Our bottom line is thirty thousand — anything less and we walk away.', q: 'What happens below thirty thousand?', o: ['They leave the deal', 'They accept', 'They negotiate more'], a: 0 },
    { t: 'So, to confirm: six weeks, two instalments, one year of support. Are we agreed?', q: 'What is happening?', o: ['Summarising the final deal', 'Starting the negotiation', 'Rejecting an offer'], a: 0 }
  ],
  read: {
    title: 'The negotiation that almost failed',
    text: 'The client opened low: twenty-five thousand for a project we had scoped at forty. Our first instinct was offence; our second was strategy. "I understand the budget is tight," our manager said. "Let me see what I can do." He did not touch the price. Instead, he asked about their deadline, and found their weakness: they needed the system live before a conference in June. Their deadline was our leverage. "If we deliver before June," he said, "we would need the full scope at thirty-eight." Their counter-offer was thirty, with payment in one instalment. Now the dance: "If you can sign this week, we could meet you at thirty-five, in two instalments." They pushed on support; we gave six months free — cheap for us, valuable for them. Every concession bought something. At thirty-four, with a June deadline and a year of support, they agreed. The lesson our manager repeated afterwards: the person who can walk away owns the room, and the best deals are the ones both sides describe as a win. The client got their conference; we got almost our number. Nobody got everything, which is precisely what agreed means.',
    qs: [
      { q: 'What was the client\'s weakness?', o: ['Their June deadline', 'Their budget', 'Their team size'], a: 0, why: 'they needed the system live before a conference in June. Their deadline was our leverage.' },
      { q: 'What did the manager offer for signing this week?', o: ['Meeting at thirty-five in two instalments', 'Free support', 'A June deadline'], a: 0, why: 'If you can sign this week, we could meet you at thirty-five, in two instalments.' },
      { q: 'What principle guided the concessions?', o: ['Every concession buys something', 'Give cheap things only', 'Never concede'], a: 0, why: 'Every concession bought something.' },
      { q: 'What does "agreed" mean according to the text?', o: ['Nobody got everything', 'One side won', 'The price was full'], a: 0, why: 'Nobody got everything, which is precisely what agreed means.' }
    ]
  },
  speak: ['If you sign this month, we could offer ten percent off.', 'That is below our cost, but let me see what I can do.', 'So, to confirm: are we agreed?'],
  write: [{
    task: 'اكتب حوار تفاوض قصير (8 جمل) بينك وبين عميل: افتتاح، عرض مشروط بـ If...could، رد على ضغط، وإغلاق بتلخيص الاتفاق.',
    must: ['if you', 'to confirm'], minWords: 55,
    sample: 'Client: Your price of forty thousand is too high for us. Me: I understand the budget is tight. Let me see what I can do. If you can commit to a one-year contract, we could offer fifteen percent off. Client: We also need faster delivery. Me: If we reduce the scope slightly, we could deliver in four weeks. Client: That sounds fair. Me: So, to confirm: thirty-four thousand, one year, delivery in four weeks. Are we agreed? Client: Agreed.'
  }],
  dictate: ['If you sign this week, we could offer a discount.', 'Can you meet us halfway on the price?', 'So, to confirm: are we agreed?'],
  recall: [
    { ar: 'لو تقدر توقع الأسبوع ده، ممكن نعمل خصم.', en: 'If you can sign this week, we could offer a discount.' },
    { ar: 'ده أقل من تكلفتنا، بس شوف أقدر أعمل إيه.', en: 'That is below our cost, but let me see what I can do.' },
    { ar: 'كل تنازل المفروض يشتري حاجة.', en: 'Every concession should buy something.' }
  ]
});

window.LESSONS.push({
  id: 'c1-66', level: 'C1', unit: 'u16',
  title: 'Capstone: the long read and integrated writing',
  titleAr: 'الخاتمة: قراءة طويلة وكتابة مركبة',
  goalAr: 'تقرأ نص طويل عن الذكاء الاصطناعي والشغل، تستخرج حججه، وتكتب رد منظم بكل اللي اتعلمته من C1.',
  explain: [
    'دي آخر درس في المنصة — وفيه كل حاجة بتتجمع: قراءة طويلة، فهم ضمني، كتابة رأي بأسلوب احترافي. مفيش قواعد جديدة النهاردة؛ بس تطبيق.',
    'خطة القراءة: skim الأول (عناوين وأول جمل الفقرات)، وبعدين قراءة كاملة، وبعدين سؤال: إيه الحجة الأساسية؟ وإيه أقوى دليل؟ وإيه أضعف نقطة؟',
    'خطة الكتابة: فقرة تلخيص محايد للنص (According to...)، فقرة رأيك مدعوم (Admittedly... Nevertheless...)، فقرة ختامية بمبدأ عام (Tools should follow problems...).',
    'بعد الدرس ده، الطريق مستمر: اقرأ بالإنجليزي كل يوم (توثيق، أخبار تقنية، كتب)، واكتب ملخصات، وراجع كروتك. الطلاقة مش مستوى بيتدرس، ده عادة بتتعاش.'
  ],
  grammar: [
    { p: 'مراجعة شاملة', f: 'كل تراكيب C1: hedging, clefts, participle clauses, register, modal nuance', ex: ['Having reviewed the evidence, one might well conclude that...', 'It is not the tools that matter, but the habits.'] }
  ],
  vocab: [
    { w: 'capstone', ar: 'حجر الخاتمة', pos: 'noun', ex: 'This project is the capstone of the course.' },
    { w: 'takeaway', ar: 'الخلاصة المستفادة', pos: 'noun', ex: 'The main takeaway is to start small.' },
    { w: 'nuanced', ar: 'دقيق ومتعدد الجوانب', pos: 'adjective', ex: 'A nuanced view avoids simple answers.' },
    { w: 'unprecedented', ar: 'غير مسبوق', pos: 'adjective', ex: 'The change is unprecedented in scale.' },
    { w: 'disruption', ar: 'اضطراب / تغيير جذري', pos: 'noun', ex: 'Every industry fears disruption.' },
    { w: 'adapt', ar: 'يتأقلم', pos: 'verb', ex: 'Engineers who adapt survive every wave.' },
    { w: 'complement', ar: 'يكمّل', pos: 'verb', ex: 'The tool complements the team; it does not replace it.' },
    { w: 'overhyped', ar: 'مبالغ فيه', pos: 'adjective', ex: 'The technology is useful but overhyped.' },
    { w: 'here to stay', ar: 'جاي يفضل', pos: 'idiom', ex: 'Remote work is here to stay.' },
    { w: 'the jury is still out', ar: 'الحكم لسه مبكر', pos: 'idiom', ex: 'The jury is still out on the long-term effects.' }
  ],
  listen: [
    { t: 'The technology is genuinely useful, though arguably overhyped at the moment.', q: 'What is the speaker\'s position?', o: ['Useful but exaggerated', 'Useless', 'Perfect'], a: 0 },
    { t: 'The jury is still out on whether these tools actually save time in the long run.', q: 'What does this mean?', o: ['It is too early to know', 'They save time', 'They waste time'], a: 0 },
    { t: 'Automation will not replace engineers, but engineers who use it will replace those who do not.', q: 'What is the prediction?', o: ['Users of automation win', 'Everyone is replaced', 'Nothing changes'], a: 0 },
    { t: 'The main takeaway is that habits beat tools every single time.', q: 'What is the takeaway?', o: ['Habits matter more than tools', 'Buy better tools', 'Tools are useless'], a: 0 }
  ],
  read: {
    title: 'Will AI take the engineer\'s job?',
    text: 'Every few decades, a technology arrives that promises to end a profession, and every few decades, the profession quietly changes shape instead. The printing press did not end writing; it ended copying. Calculators did not end mathematics; they ended arithmetic as a job description. Whether artificial intelligence follows this pattern or breaks it is, at present, an open question — the jury is still out. The optimists argue that AI tools complement engineers: they draft the boring code, write the first version of documentation, and free human attention for design and judgment. The pessimists reply that this time is different, because the machine is learning the judgment part too. Both sides have evidence, and both have an interest in being believed. What history suggests, admittedly with no guarantee, is that the unit of survival is not the profession but the skill. Engineers who treated the calculator as a rival suffered; those who treated it as a lever thrived. Having said that, the transition periods are brutal for individuals even when they are kind to professions, and no honest writer should pretend otherwise. The nuanced position, then, is neither panic nor comfort. It is preparation: learn the tools early, keep the fundamentals sharp, and remember that every previous wave rewarded the people who adapted first. Change of this scale is unprecedented, but so was every change before it. The one safe prediction is that the tools are here to stay. What remains undecided — and this, perhaps, is the real question — is what we choose to do with the time they give back.',
    qs: [
      { q: 'What pattern does history suggest about new technology?', o: ['Professions change shape rather than end', 'Professions always end', 'Nothing changes'], a: 0, why: 'the profession quietly changes shape instead.' },
      { q: 'What do the optimists claim?', o: ['AI complements engineers and frees attention for judgment', 'AI replaces engineers', 'AI is a fad'], a: 0, why: 'AI tools complement engineers: they draft the boring code...' },
      { q: 'What caution does the writer add about transitions?', o: ['They are brutal for individuals even when kind to professions', 'They are easy', 'They are fast'], a: 0, why: 'the transition periods are brutal for individuals even when they are kind to professions.' },
      { q: 'What is the writer\'s recommended position?', o: ['Preparation: learn tools, keep fundamentals', 'Panic', 'Ignore the change'], a: 0, why: 'It is preparation: learn the tools early, keep the fundamentals sharp.' }
    ]
  },
  speak: ['The jury is still out on the long-term effects.', 'The tools complement the team; they do not replace it.', 'These tools are here to stay.'],
  write: [{
    task: 'اكتب ردك على المقال (3 فقرات): تلخيص محايد يبدأ بـ According to the article، رأيك المدعوم بـ Admittedly و Nevertheless، وخاتمة بمبدأ عام. استخدم على الأقل: nominalisation وحدة، وجملة Having + pp.',
    must: ['according to', 'nevertheless'], minWords: 80,
    sample: 'According to the article, new technologies rarely end professions; instead, they change what professionals do, and the unit of survival is the skill, not the job title. Admittedly, the current wave feels unprecedented in speed. Nevertheless, the historical pattern deserves respect: the automation of routine tasks has always raised, not lowered, the value of judgment. Having watched two such transitions in my own field, I find this argument convincing. The adoption of new tools by curious engineers has consistently outperformed resistance. In conclusion, the question is not whether the tools will stay — they will — but whether we will be among those who learn them early. Tools follow problems, and careers follow habits.'
  }],
  dictate: ['The jury is still out on the long-term effects.', 'These tools are here to stay.', 'The nuanced view avoids simple answers.'],
  recall: [
    { ar: 'الحكم لسه مبكر على التأثيرات بعيدة المدى.', en: 'The jury is still out on the long-term effects.' },
    { ar: 'الأدوات دي جاية تفضل.', en: 'These tools are here to stay.' },
    { ar: 'الأدوات بتكمّل الفريق، مش بتستبدله.', en: 'The tools complement the team; they do not replace it.' }
  ]
});

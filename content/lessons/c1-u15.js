/* C1 · الوحدة 15 — السجل والفروق الدقيقة (دروس 59-62) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'c1-59', level: 'C1', unit: 'u15',
  title: 'Register: formal, neutral and informal',
  titleAr: 'مستويات اللغة: رسمي ومحايد وعادي',
  goalAr: 'تقول نفس الفكرة بثلاث مستويات لغة، وتختار المستوى الصح لكل موقف.',
  explain: [
    'نفس الطلب بثلاث نسخ: عادي: <b>Can you send it today?</b> · محايد: <b>Could you send it today, please?</b> · رسمي: <b>I would be grateful if you could send it at your earliest convenience.</b>',
    'علامات الرسمي: مفردات لاتينية الأصل (<b>request, require, assist, purchase, inform</b> بدل ask, need, help, buy, tell) · مبني للمجهول · لا اختصارات · جمل أطول. علامات العادي: phrasal verbs، اختصارات، جمل قصيرة.',
    'الترقية والتهدئة: الرسمي الزيادة بيبعدك عن الناس، والعادي الزيادة بيقلل احترامهم. <b>Per my last email</b> فيها رائحة عصبية؛ <b>As mentioned in my previous email</b> أهدى وأرقى.',
    'الدبلوماسية = رسمي + تخفيف: بدل <b>You are wrong</b>: <b>I am not sure that is quite right.</b> بدل <b>Your report is late</b>: <b>I have not received the report yet — has it been sent?</b>'
  ],
  grammar: [
    { p: 'تحويل السجل', f: 'عادي → رسمي: ask→request, need→require, help→assist, get→receive/obtain, but→however, so→therefore', ex: ['We need help → We require assistance.', 'We got the file → We have received the file.'] }
  ],
  vocab: [
    { w: 'request', ar: 'طلب (رسمي)', pos: 'verb', ex: 'We request access to the system.' },
    { w: 'require', ar: 'يتطلب (رسمي)', pos: 'verb', ex: 'The role requires three years of experience.' },
    { w: 'assist', ar: 'يساعد (رسمي)', pos: 'verb', ex: 'I would be happy to assist.' },
    { w: 'purchase', ar: 'شراء (رسمي)', pos: 'verb', ex: 'The licence was purchased last year.' },
    { w: 'furthermore', ar: 'وعلاوة على (رسمي)', pos: 'adverb', ex: 'Furthermore, the price increased.' },
    { w: 'consequently', ar: 'وبالتالي (رسمي)', pos: 'adverb', ex: 'Consequently, the launch was delayed.' },
    { w: 'at your earliest convenience', ar: 'في أقرب وقت مناسب', pos: 'phrase', ex: 'Please reply at your earliest convenience.' },
    { w: 'as mentioned', ar: 'كما اتذكر سابقاً', pos: 'phrase', ex: 'As mentioned in my last email, the deadline is Friday.' },
    { w: 'I am not sure that is quite right', ar: 'مش متأكد إن ده صح (دبلوماسي)', pos: 'phrase', ex: 'I am not sure that is quite right — the logs say otherwise.' },
    { w: 'just a gentle reminder', ar: 'مجرد تذكير لطيف', pos: 'phrase', ex: 'Just a gentle reminder about tomorrow\'s deadline.' }
  ],
  listen: [
    { t: 'I would be grateful if you could review the document at your earliest convenience.', q: 'What is the register?', o: ['Formal', 'Informal', 'Angry'], a: 0 },
    { t: 'Just a gentle reminder that the invoice is due on Friday.', q: 'What is this?', o: ['A polite reminder', 'A threat', 'A first request'], a: 0 },
    { t: 'I am not sure that is quite right. The dashboard shows a different number.', q: 'What is the speaker doing?', o: ['Disagreeing diplomatically', 'Agreeing', 'Asking for a dashboard'], a: 0 },
    { t: 'As mentioned in my previous email, we need the signed contract before work begins.', q: 'Why does the speaker refer to the previous email?', o: ['To point out the information was already sent', 'To apologise', 'To say hello'], a: 0 }
  ],
  read: {
    title: 'One message, three versions',
    text: 'Informal, to a teammate: "Hey Karim, any chance you can check the logs today? The client is asking." Neutral, to another department: "Hello, could you please check the logs when you have a moment? We need them for a client request. Thank you." Formal, to a vendor: "Dear Support Team, I am writing to request the server logs for the period of 3 to 5 May. We require these logs to complete a client report, and I would be grateful if you could provide them at your earliest convenience. Please do not hesitate to contact me should you require any further information. Kind regards." The content is identical; only the register changes. Notice what the formal version adds: complete sentences, no contractions, Latin-root vocabulary (request, require, provide, contact), passive politeness ("should you require"), and a sign-off. None of this is decoration — each choice signals the relationship. Choosing the wrong register sends a message you did not intend: overly formal to a teammate reads as cold or even angry, while overly casual to a vendor reads as careless. Skilled writers decide the relationship first, then choose the words.',
    qs: [
      { q: 'What stays the same across the three versions?', o: ['The content', 'The vocabulary', 'The length'], a: 0, why: 'The content is identical; only the register changes.' },
      { q: 'Which features mark the formal version?', o: ['Latin-root words and no contractions', 'Phrasal verbs', 'Short sentences'], a: 0, why: 'complete sentences, no contractions, Latin-root vocabulary.' },
      { q: 'How does overly formal language read to a teammate?', o: ['Cold or even angry', 'Friendly', 'Impressive'], a: 0, why: 'overly formal to a teammate reads as cold or even angry.' },
      { q: 'What comes first according to the writer?', o: ['Deciding the relationship', 'Choosing the words', 'Writing the sign-off'], a: 0, why: 'Skilled writers decide the relationship first, then choose the words.' }
    ]
  },
  speak: ['I would be grateful if you could send it today.', 'I am not sure that is quite right.', 'Just a gentle reminder about the deadline.'],
  write: [{
    task: 'اكتب نفس الطلب (مراجعة تقرير قبل الخميس) بثلاث نسخ: informal لزميل، neutral لقسم تاني، formal لعميل.',
    must: ['could you', 'grateful'], minWords: 55,
    sample: 'Informal: Hey, can you check the report before Thursday? Need it for the client. Neutral: Hello, could you please review the report before Thursday? We need it for a client meeting. Thank you. Formal: Dear Mr Adel, I am writing to request your review of the attached report. I would be grateful if you could complete this before Thursday, as it is required for a client meeting. Kind regards.'
  }],
  dictate: ['I would be grateful if you could send it today.', 'Just a gentle reminder about the deadline.', 'As mentioned in my previous email.'],
  recall: [
    { ar: 'هبقى ممتن لو تقدر تبعته النهاردة.', en: 'I would be grateful if you could send it today.' },
    { ar: 'مش متأكد إن ده صح بالظبط.', en: 'I am not sure that is quite right.' },
    { ar: 'مجرد تذكير لطيف بالموعد النهائي.', en: 'Just a gentle reminder about the deadline.' }
  ]
});

window.LESSONS.push({
  id: 'c1-60', level: 'C1', unit: 'u15',
  title: 'Connotation and precise word choice',
  titleAr: 'ظلال المعنى واختيار الكلمة',
  goalAr: 'تفرق بين كلمات معناها واحد لكن إحساسها مختلف، وتختار الكلمة اللي بتقول اللي تقصده بالظبط.',
  explain: [
    'نفس الصفة، إحساس مختلف: <b>cheap</b> (رخيص، إحساس سلبي) · <b>inexpensive</b> (سعره منخفض، محايد) · <b>affordable</b> (في المتناول، إيجابي) · <b>economical</b> (موفر). وصف منتجك بـ cheap يقلل قيمته.',
    'عائلة الوصف للناس: <b>frugal</b> (مقتصد بذكاء، مدح) · <b>stingy</b> (بخيل، ذم) · <b>thrifty</b> (حريص على الفلوس، إيجابي). وعائلة الثقة: <b>confident</b> → <b>assertive</b> → <b>arrogant</b> نفس السلوك، ثلاث أحكام.',
    'في كتابة الشغل دي أسلحة: <b>legacy system</b> (محايد) ضد <b>outdated system</b> (هجوم) ضد <b>established system</b> (محترم). وصف نفس النظام بالتلاتة بيغير مزاج القارئ.',
    'قاموسك الجديد هو السؤال: الكلمة دي هتخلي القارئ يحس بإيه؟ <b>We identified an issue</b> (هدوء) ضد <b>We discovered a disaster</b> (دراما). اختار حسب اللي الموقف محتاجه.'
  ],
  grammar: [
    { p: 'المدح والذم لنفس الفكرة', f: 'slim/skinny/thin | curious/nosy | persistent/pushy | cautious/cowardly', ex: ['She is persistent (مدح) vs She is pushy (ذم).', 'He is frugal, not stingy.'] }
  ],
  vocab: [
    { w: 'inexpensive', ar: 'سعره منخفض (محايد)', pos: 'adjective', ex: 'It is an inexpensive tool that works well.' },
    { w: 'affordable', ar: 'في المتناول', pos: 'adjective', ex: 'The plan is affordable for small teams.' },
    { w: 'frugal', ar: 'مقتصد بذكاء', pos: 'adjective', ex: 'A frugal engineer reuses what works.' },
    { w: 'stingy', ar: 'بخيل', pos: 'adjective', ex: 'The company is stingy with training budgets.' },
    { w: 'assertive', ar: 'واثق وحاسم', pos: 'adjective', ex: 'She is assertive in meetings without being rude.' },
    { w: 'arrogant', ar: 'متكبر', pos: 'adjective', ex: 'He sounded arrogant in the interview.' },
    { w: 'legacy', ar: 'قديم لكن شغال (محايد)', pos: 'adjective', ex: 'The legacy system still handles payments.' },
    { w: 'outdated', ar: 'عفا عليه الزمن (سلبي)', pos: 'adjective', ex: 'The documentation is outdated.' },
    { w: 'persistent', ar: 'مثابر', pos: 'adjective', ex: 'A persistent engineer does not give up on a bug.' },
    { w: 'pushy', ar: 'لحوح / مزعج في الإصرار', pos: 'adjective', ex: 'The salesperson was too pushy.' }
  ],
  listen: [
    { t: 'It is an inexpensive solution, and it has served us well for years.', q: 'What is the tone?', o: ['Positive about a low-cost tool', 'Negative about quality', 'Neutral complaint'], a: 0 },
    { t: 'She is assertive in negotiations but never arrogant.', q: 'How is she described?', o: ['Positively', 'Negatively', 'Mixed'], a: 0 },
    { t: 'The vendor keeps calling — honestly, he is a bit pushy.', q: 'What does pushy mean here?', o: ['Annoyingly insistent', 'Very helpful', 'Professional'], a: 0 },
    { t: 'Our legacy system handles payments, while the new one handles everything else.', q: 'What is the attitude toward the old system?', o: ['Neutral and factual', 'Contempt', 'Praise'], a: 0 }
  ],
  read: {
    title: 'The cheapest word is expensive',
    text: 'A marketing team once described a product as "cheap" in a campaign, and sales fell. The product had not changed; the word had. "Cheap" does not only describe price — it whispers low quality, temporary, slightly embarrassing. The following month, the same product was called "affordable", and sales recovered. Nothing was cheaper, in money, than that rewrite. The same physics operates inside companies. A "frugal" engineering team sounds admirable; a "stingy" one sounds broken, though both spend little. An "assertive" manager is praised; a "pushy" one is tolerated, though both insist. "Legacy system" invites respect for something that still works; "outdated system" invites a budget for its funeral. Precise writers exploit this deliberately. In a proposal, your plan is "ambitious but realistic"; in a rival\'s review, the same plan is "aggressive and risky". Neither writer lied. They simply reached for different shelves of the same word family. When you write, ask what the word will make the reader feel, and when you read, ask what the writer wanted you to feel. Vocabulary at this level is not about knowing more words. It is about seeing the strings attached to the ones you already know.',
    qs: [
      { q: 'What happened when the product was called cheap?', o: ['Sales fell', 'Sales rose', 'Nothing changed'], a: 0, why: 'described a product as "cheap" ... and sales fell.' },
      { q: 'What do frugal and stingy have in common?', o: ['Both describe spending little', 'Both are compliments', 'Both describe quality'], a: 0, why: 'both spend little.' },
      { q: 'How do the proposal and the review differ?', o: ['Same plan, different word choices', 'Different plans', 'One is lying'], a: 0, why: 'Neither writer lied. They simply reached for different shelves of the same word family.' },
      { q: 'What is the article\'s definition of advanced vocabulary?', o: ['Seeing the strings attached to words you know', 'Knowing rare words', 'Using long words'], a: 0, why: 'It is about seeing the strings attached to the ones you already know.' }
    ]
  },
  speak: ['It is an affordable solution for small teams.', 'She is assertive without being arrogant.', 'The legacy system still handles payments.'],
  write: [{
    task: 'اكتب 6 جمل: اوصف نفس الموقف مرتين بكلمات مختلفة الظلال (مثال: cheap ضد affordable في وصف منتج، pushy ضد persistent في وصف شخص).',
    must: ['affordable'], minWords: 45,
    sample: 'The old tool is cheap, but it breaks often. Our tool is affordable and reliable. My colleague is persistent; he follows up until the task is done. The salesperson was pushy and called five times a day. We run a frugal operation and waste nothing. The manager called us stingy, but we simply respect the budget.'
  }],
  dictate: ['It is an inexpensive tool that works well.', 'She is assertive, not arrogant.', 'The legacy system still handles payments.'],
  recall: [
    { ar: 'الخطة في متناول الفرق الصغيرة.', en: 'The plan is affordable for small teams.' },
    { ar: 'هي حاسمة من غير ما تبقى متكبرة.', en: 'She is assertive without being arrogant.' },
    { ar: 'النظام القديم لسه بيدير المدفوعات.', en: 'The legacy system still handles payments.' }
  ]
});

window.LESSONS.push({
  id: 'c1-61', level: 'C1', unit: 'u15',
  title: 'Modal nuance: certainty, deduction and tact',
  titleAr: 'دقة الأفعال الناقصة',
  goalAr: 'تستخدم أفعال الاستنتاج والتخمين بدرجاتها الدقيقة: من الشك لليقين، ومن الحاضر للماضي.',
  explain: [
    'سلم اليقين عن الحاضر: <b>must be</b> (أكيد، استنتاج قوي) → <b>should be</b> (المفروض) → <b>may/might/could be</b> (ممكن) → <b>can\'t be</b> (مستحيل). <b>He must be in a meeting — he is not answering.</b> · <b>That can\'t be the right file; it is too small.</b>',
    'نفس السلم عن الماضي: <b>must have + تصريف ثالث</b> · <b>might have</b> · <b>can\'t have</b>. <b>The deploy must have failed at night.</b> · <b>She can\'t have received my email — she always replies.</b>',
    'الدقة الأدبية: <b>would have thought</b>: <b>I would have thought the tests would catch that.</b> (كنت هتوقع) · <b>might well</b>: <b>He might well be right.</b> (غالباً صح) · <b>couldn\'t possibly</b>: <b>They couldn\'t possibly finish today.</b>',
    '<b>should have</b> للوم والندم: <b>You should have tested it first.</b> ورده المهذب: <b>You might have warned me.</b> (لوم خفيف من غير صدام).'
  ],
  grammar: [
    { p: 'استنتاج الماضي', f: 'must have + pp (أكيد حصل) | might/may have + pp (ممكن حصل) | can\'t have + pp (مستحيل حصل)', ex: ['He must have forgotten.', 'They might have missed the alert.', 'She can\'t have known.'] },
    { p: 'دقائق', f: 'I would have thought... | might well | couldn\'t possibly | might have + pp (لوم خفيف)', ex: ['I would have thought he knew.', 'It might well rain.', 'You might have told me.'] }
  ],
  vocab: [
    { w: 'must have', ar: 'أكيد (استنتاج ماضي)', pos: 'modal', ex: 'The server must have crashed at night.' },
    { w: 'can\'t have', ar: 'مستحيل يكون (ماضي)', pos: 'modal', ex: 'He can\'t have seen my message.' },
    { w: 'might well', ar: 'غالباً جداً', pos: 'phrase', ex: 'The problem might well be the cache.' },
    { w: 'I would have thought', ar: 'كنت هتوقع', pos: 'phrase', ex: 'I would have thought the backup ran automatically.' },
    { w: 'couldn\'t possibly', ar: 'مستحيل تماماً', pos: 'phrase', ex: 'We couldn\'t possibly migrate in one day.' },
    { w: 'should have', ar: 'كان المفروض', pos: 'modal', ex: 'You should have tested it first.' },
    { w: 'You might have told me', ar: 'كان ممكن تقولي (لوم خفيف)', pos: 'phrase', ex: 'You might have warned me about the change.' },
    { w: 'bound to', ar: 'أكيد هيحصل', pos: 'phrase', ex: 'With no tests, bugs are bound to appear.' },
    { w: 'supposed to', ar: 'المفروض / المفترض', pos: 'phrase', ex: 'The alert is supposed to fire automatically.' },
    { w: 'no way', ar: 'مستحيل (عامي)', pos: 'phrase', ex: 'There is no way he finished that fast.' }
  ],
  listen: [
    { t: 'He can\'t have received my email — he always replies within an hour.', q: 'What does the speaker conclude?', o: ['The email was not received', 'The email was read', 'The man is slow'], a: 0 },
    { t: 'The problem might well be the old library. It has caused trouble before.', q: 'How likely is the old library to be the cause?', o: ['Quite likely', 'Impossible', 'Certain'], a: 0 },
    { t: 'I would have thought the staging tests would catch something like this.', q: 'What is the tone?', o: ['Surprised disappointment', 'Praise', 'Certainty'], a: 0 },
    { t: 'You might have mentioned that you changed the config.', q: 'What is this sentence?', o: ['A gentle complaint', 'A question', 'Thanks'], a: 0 }
  ],
  read: {
    title: 'The detective work of debugging',
    text: 'Debugging is deduction, and deduction has a grammar. When the site went down at noon, the senior engineer said only: "It must be the certificate." How did she know? The site was serving old content on one domain only, and users on other domains were fine. The certificate for that domain was supposed to renew automatically; it must have failed silently, and the monitoring can\'t have checked it, because no alert fired. A junior engineer suggested a DNS problem. "It can\'t be DNS," she replied, "the other domains would be down too." That single sentence eliminated a hundred possible causes. By 12:20 the certificate was renewed and the site recovered. Afterwards she explained her method: every observation strengthens or kills a theory. "He always replies quickly, and he hasn\'t — so he must be on holiday" is the same logic as "the other domains work, so it can\'t be DNS." You might have thought debugging was about tools. It is, partly. But the best debuggers I know are simply precise about certainty. They say "must" when the evidence forces it, "might" when it suggests, and "can\'t" when a theory dies. Their language is their logic, spoken aloud.',
    qs: [
      { q: 'How did the senior engineer know it was the certificate?', o: ['Only one domain served old content while others were fine', 'She guessed', 'The alert said so'], a: 0, why: 'The site was serving old content on one domain only, and users on other domains were fine.' },
      { q: 'Why did she reject the DNS theory?', o: ['Other domains would also be down', 'DNS never fails', 'The vendor confirmed it'], a: 0, why: 'It can\'t be DNS, the other domains would be down too.' },
      { q: 'What is her debugging method?', o: ['Each observation strengthens or kills a theory', 'Try random fixes', 'Restart everything'], a: 0, why: 'every observation strengthens or kills a theory.' },
      { q: 'What connects language and logic in the conclusion?', o: ['Modal verbs express precise degrees of certainty', 'English has many words', 'Tools matter most'], a: 0, why: 'They say "must" when the evidence forces it, "might" when it suggests, and "can\'t" when a theory dies.' }
    ]
  },
  speak: ['He must be in a meeting.', 'She can\'t have received my email.', 'I would have thought the tests would catch that.'],
  write: [{
    task: 'اكتب 6 جمل تحقيق في مشكلة: استخدم must have, can\'t have, might well, would have thought, should have, might have (لللوم الخفيف).',
    must: ['must have', "can't have"], minWords: 45,
    sample: 'The database must have run out of connections during the night. It can\'t have been the network, because the other services worked fine. The old driver might well be the cause. I would have thought the pool settings prevented this. We should have added an alert on connection counts. And you might have mentioned the new driver version earlier.'
  }],
  dictate: ['He must have forgotten the meeting.', 'She can\'t have seen my message.', 'You might have told me earlier.'],
  recall: [
    { ar: 'أكيد السيرفر وقع بالليل.', en: 'The server must have crashed at night.' },
    { ar: 'مستحيل يكون شاف إيميلي.', en: 'He can\'t have seen my email.' },
    { ar: 'كان ممكن تحذرني من التغيير.', en: 'You might have warned me about the change.' }
  ]
});

window.LESSONS.push({
  id: 'c1-62', level: 'C1', unit: 'u15',
  title: 'Implied meaning: reading between the lines',
  titleAr: 'المعنى الضمني',
  goalAr: 'تلتقط الرسائل غير المباشرة في الإيميلات والاجتماعات: اللي اتقال من غير ما يتقال.',
  explain: [
    'الإنجليزي المهني بيفضل الإيحاء على التصريح: <b>That is an interesting idea.</b> غالباً = مش مقتنع · <b>I will take it under advisement.</b> = هتجاهلها · <b>Let us revisit this later.</b> = لأ، بأدب.',
    'إشارات الرفض الناعم: <b>I hear what you are saying, but... / That could work, although... / We will keep that in mind.</b> الجزء اللي بعد but هو الحقيقة؛ اللي قبله حفاوة.',
    'الإيميل الرسمي بيخبي الأوامر في صيغة اقتراحات: <b>It might be worth checking...</b> = افحص · <b>Perhaps we could reconsider...</b> = ده غلط · <b>I was under the impression that...</b> = إنت وعدت ومأديتش.',
    'إزاي تتدرب: بعد كل إيميل مهم، اسأل: إيه اللي الكاتب عايزه يحصل فعلاً؟ وإيه اللي مش بيقوله؟ الرد على المعنى الضمني مش الكلمات: <b>It might be worth checking the logs</b> → ترد: <b>I checked the logs; here is what I found.</b>'
  ],
  grammar: [
    { p: 'أوامر في زي اقتراحات', f: 'It might be worth + ing | Perhaps we could | I was under the impression that | Would it not be better to', ex: ['It might be worth testing first.', 'Perhaps we could reconsider the deadline.'] }
  ],
  vocab: [
    { w: 'imply', ar: 'يلمح / يوحي', pos: 'verb', ex: 'His tone implied dissatisfaction.' },
    { w: 'between the lines', ar: 'بين السطور', pos: 'phrase', ex: 'You have to read between the lines.' },
    { w: 'keep it in mind', ar: 'هنفتكرها (رفض ناعم)', pos: 'phrase', ex: 'We will keep that in mind for next quarter.' },
    { w: 'revisit', ar: 'يرجع لموضوع لاحقاً', pos: 'verb', ex: 'Let us revisit this after the launch.' },
    { w: 'take under advisement', ar: 'هأخده في الاعتبار (غالباً لأ)', pos: 'phrase', ex: 'The board took the proposal under advisement.' },
    { w: 'I was under the impression', ar: 'كنت فاهم إن (توبيخ ناعم)', pos: 'phrase', ex: 'I was under the impression that the tests were done.' },
    { w: 'it might be worth', ar: 'ممكن يكون مفيد (أمر ناعم)', pos: 'phrase', ex: 'It might be worth calling the client.' },
    { w: 'with all due respect', ar: 'مع كل الاحترام (قبل اعتراض)', pos: 'phrase', ex: 'With all due respect, that will not work.' },
    { w: 'noted', ar: 'اتسجل / وصل (بارد أحياناً)', pos: 'interjection', ex: 'Noted. We will proceed as planned.' },
    { w: 'diplomatic', ar: 'دبلوماسي', pos: 'adjective', ex: 'Her reply was diplomatic but firm.' }
  ],
  listen: [
    { t: 'That is an interesting idea. Let us revisit it after the launch.', q: 'What does the speaker probably mean?', o: ['No, politely', 'Yes, excitedly', 'Let us do it now'], a: 0 },
    { t: 'I was under the impression that the report was due yesterday.', q: 'What is the real message?', o: ['You are late with the report', 'Asking about the date', 'Cancelling the report'], a: 0 },
    { t: 'It might be worth testing on a copy of the database first.', q: 'What should the listener do?', o: ['Test on a copy first', 'Test on production', 'Skip testing'], a: 0 },
    { t: 'We will keep your suggestion in mind.', q: 'What will probably happen to the suggestion?', o: ['Nothing', 'Immediate implementation', 'A meeting about it'], a: 0 }
  ],
  read: {
    title: 'The email that said nothing and meant everything',
    text: 'Dear Team, Thank you for the update on the new release process. The effort everyone has put in is clear, and the documentation is certainly thorough. I was under the impression that we had agreed to involve the operations team before finalising the schedule, and it might be worth checking whether their concerns from March have been addressed. Perhaps we could also reconsider the Friday timing, given what happened in April. There is no need to rush this; the date has already moved twice. Let us revisit the plan on Thursday\'s call. Best regards, The Director. --- A learner reads this and sees a friendly email. An experienced engineer reads a stop order. "I was under the impression" means an agreement was broken. "It might be worth checking" means the March concerns were ignored. "Perhaps we could reconsider" means Friday is cancelled. And "no need to rush" after two delays is not patience; it is a warning about credibility. Nothing in the email is rude, and nothing can be quoted as an order — which is exactly the point. Formal English carries its sharpest messages on the softest words. The reply should answer the meaning, not the words: confirm that operations will be consulted, the March concerns addressed, and the Friday date dropped.',
    qs: [
      { q: 'What does "I was under the impression" signal here?', o: ['An agreement was broken', 'A memory problem', 'Praise'], a: 0, why: '"I was under the impression" means an agreement was broken.' },
      { q: 'What does "Perhaps we could reconsider the Friday timing" really mean?', o: ['Friday is cancelled', 'Friday is confirmed', 'A question about calendars'], a: 0, why: '"Perhaps we could reconsider" means Friday is cancelled.' },
      { q: 'Why is nothing in the email quotable as an order?', o: ['Formal English hides sharp messages in soft words', 'The director forgot', 'Orders are illegal'], a: 0, why: 'nothing can be quoted as an order — which is exactly the point.' },
      { q: 'What should the reply do?', o: ['Answer the meaning: consult operations, drop Friday', 'Thank the director politely', 'Ask what the director meant'], a: 0, why: 'confirm that operations will be consulted, the March concerns addressed, and the Friday date dropped.' }
    ]
  },
  speak: ['I was under the impression that the tests were done.', 'It might be worth checking the logs first.', 'Let us revisit this after the launch.'],
  write: [{
    task: 'اكتب إيميل رسمي قصير (5-6 جمل) لمديرك فيه رسالتين ضمنيتين: ملاحظة إن اتفاق ما حصلش، واقتراح ناعم = أمر. تحته اكتب بالعربي إيه المعنى الحقيقي لكل سطر.',
    must: ['impression', 'worth'], minWords: 45,
    sample: 'Dear Ahmed, Thank you for the update on the server migration. I was under the impression that we had agreed to notify clients before any downtime. It might be worth sending the notification emails today. Perhaps we could also reconsider doing this during business hours. Let us discuss on our call. Best regards. (المعنى: إنت ما بعتتش الإيميلات زي ما اتفقنا، ابعتهم النهاردة، ومش هنعمل كده في وقت الشغل.)'
  }],
  dictate: ['I was under the impression that the tests were done.', 'It might be worth calling the client.', 'Let us revisit this on Thursday.'],
  recall: [
    { ar: 'كنت فاهم إن الاختبارات خلصت.', en: 'I was under the impression that the tests were done.' },
    { ar: 'ممكن يكون مفيد إننا نكلم العميل.', en: 'It might be worth calling the client.' },
    { ar: 'هنرجع للموضوع ده بعد الإطلاق.', en: 'Let us revisit this after the launch.' }
  ]
});

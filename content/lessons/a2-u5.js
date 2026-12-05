/* A2 · الوحدة 5 — التواصل (دروس 15-18) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'a2-15', level: 'A2', unit: 'u5',
  title: 'Present continuous vs present simple',
  titleAr: 'المضارع المستمر ضد المضارع البسيط',
  goalAr: 'تفرّق بين حاجة بتحصل دلوقتي وحاجة عادة، وتستخدم الاتنين في نفس المحادثة.',
  explain: [
    'المضارع المستمر للحاجة اللي بتحصل <b>دلوقتي</b> أو في الفترة دي: <b>I\'m working on a bug.</b> الشكل: am/is/are + فعل + ing. والبسيط للعادة: <b>I work from home on Sunday.</b>',
    'أفعال مش بتاخد ing في المعنى المستمر: <b>know, like, want, need, understand, believe, have</b> (بمعنى يملك). بنقول <b>I know the answer</b> مش I am knowing.',
    'السؤال في المستمر: <b>Are you working now?</b> والنفي <b>I\'m not working now.</b> ودي الطريقة اللي بتسأل بيها حد "بتعمل إيه دلوقتي" من غير ما تقاطع: <b>What are you working on?</b>',
    'كلمات بتفرق: <b>now, at the moment, today, this week</b> مع المستمر، و<b>every day, usually, always</b> مع البسيط. ولاحظ الفرق في المعنى: <b>She works in Cairo</b> (شغلها هناك) ضد <b>She is working in Cairo this month</b> (مؤقت).'
  ],
  grammar: [
    { p: 'المستمر', f: 'am/is/are + فعل + ing', ex: ['I am writing a report now.', 'They are not working today.', 'Are you listening?'] }
  ],
  vocab: [
    { w: 'at the moment', ar: 'دلوقتي / في اللحظة دي', pos: 'phrase', ex: 'I am busy at the moment.' },
    { w: 'currently', ar: 'حالياً', pos: 'adverb', ex: 'I am currently learning English.' },
    { w: 'work on', ar: 'يشتغل على', pos: 'phrase', ex: 'I am working on a new feature.' },
    { w: 'listen', ar: 'يسمع', pos: 'verb', ex: 'Are you listening to me?' },
    { w: 'wait', ar: 'يستنى', pos: 'verb', ex: 'I am waiting for the build.' },
    { w: 'happen', ar: 'يحصل', pos: 'verb', ex: 'What is happening?' },
    { w: 'temporary', ar: 'مؤقت', pos: 'adjective', ex: 'This is a temporary problem.' },
    { w: 'permanent', ar: 'دائم', pos: 'adjective', ex: 'She has a permanent job.' },
    { w: 'meeting', ar: 'اجتماع', pos: 'noun', ex: 'I am in a meeting now.' },
    { w: 'busy', ar: 'مشغول', pos: 'adjective', ex: 'He is busy this week.' }
  ],
  listen: [
    { t: 'I am working on a report at the moment.', q: 'What is the speaker doing now?', o: ['Writing a report', 'Having lunch', 'In a meeting'], a: 0 },
    { t: 'She usually works in Cairo, but this month she is working in Dubai.', q: 'Where is she working this month?', o: ['Cairo', 'Dubai', 'Alexandria'], a: 1 },
    { t: 'Are you listening to me? Sorry, I am reading an email.', q: 'Why is the person not listening?', o: ['He is reading an email', 'He is in a meeting', 'He is tired'], a: 0 },
    { t: 'We are not working today because it is a holiday.', q: 'Why are they not working?', o: ['It is a holiday', 'They are sick', 'The office is closed for repairs'], a: 0 }
  ],
  read: {
    title: 'A normal Monday, a strange Monday',
    text: 'I usually start work at nine o\'clock. I check my email, then I write code. Today is different. I am not writing code because the server is down. I am waiting for the network team. My colleague Sara is on the phone with a client, and my manager is reading a long report. We are all a little stressed, but nobody is shouting. At eleven the server comes back, and we start our normal work again. On a normal Monday, the office is quiet in the morning. Today it is not quiet at all.',
    qs: [
      { q: 'What does the writer usually do after checking email?', o: ['Writes code', 'Calls clients', 'Reads reports'], a: 0, why: 'I check my email, then I write code.' },
      { q: 'Why is the writer not writing code today?', o: ['The server is down', 'He is in a meeting', 'He is on holiday'], a: 0, why: 'because the server is down.' },
      { q: 'What is Sara doing?', o: ['On the phone with a client', 'Reading a report', 'Waiting for the network team'], a: 0, why: 'Sara is on the phone with a client.' },
      { q: 'How is today different from a normal Monday?', o: ['The office is not quiet', 'The office is empty', 'Everyone is on holiday'], a: 0, why: 'On a normal Monday, the office is quiet. Today it is not quiet at all.' }
    ]
  },
  speak: ['I am working on a report at the moment.', 'I usually start work at nine.', 'What are you working on?'],
  write: [{
    task: 'اكتب 4 جمل: جملتين عن عاداتك بـ present simple، وجملتين عن اللي بتعمله دلوقتي في اليومين دول بـ present continuous.',
    must: ['usually', 'am'], minWords: 16,
    sample: 'I usually start work at nine. I check my email every morning. This week I am learning English. I am also working on a new project.'
  }],
  dictate: ['I am working on a report at the moment.', 'She usually works in Cairo.', 'What are you doing now?'],
  recall: [
    { ar: 'أنا بشتغل على تقرير دلوقتي.', en: 'I am working on a report at the moment.' },
    { ar: 'هي عادةً بتشتغل في القاهرة.', en: 'She usually works in Cairo.' },
    { ar: 'بتعمل إيه دلوقتي؟', en: 'What are you doing now?' }
  ]
});

window.LESSONS.push({
  id: 'a2-16', level: 'A2', unit: 'u5',
  title: 'Comparatives and superlatives',
  titleAr: 'المقارنة والتفضيل',
  goalAr: 'تقارن بين حاجتين وتقول الأفضل أو الأسرع، وتشرح ليه اخترت حاجة.',
  explain: [
    'الصفة القصيرة بتاخد <b>er</b> للمقارنة و<b>est</b> للتفضيل: fast → <b>faster</b> → <b>the fastest</b>. وممكن تضيف <b>than</b>: <b>This laptop is faster than that one.</b>',
    'الصفة الطويلة بتاخد <b>more / the most</b>: <b>more expensive</b> · <b>the most expensive</b>. متجمعش الاتنين: <b>more cheaper</b> غلط.',
    'شواذ لازم تتحفظ: <b>good → better → the best</b> · <b>bad → worse → the worst</b> · <b>far → further → the furthest</b>. و<b>less</b> عكس more: <b>less expensive</b>.',
    'للتساوي <b>as ... as</b>: <b>This one is as fast as that one.</b> والنفي <b>not as fast as</b> = أبطأ منه. ولما تسأل: <b>Which one is better?</b> · <b>What is the cheapest option?</b>'
  ],
  grammar: [
    { p: 'المقارنة', f: 'صفة قصيرة + er + than | more + صفة طويلة + than', ex: ['Cairo is bigger than Giza.', 'This plan is more expensive than that one.'] },
    { p: 'التفضيل', f: 'the + صفة + est | the most + صفة طويلة', ex: ['It is the fastest server we have.', 'That was the most difficult task.'] }
  ],
  vocab: [
    { w: 'faster', ar: 'أسرع', pos: 'adjective', ex: 'This server is faster than the old one.' },
    { w: 'cheaper', ar: 'أرخص', pos: 'adjective', ex: 'The smaller laptop is cheaper.' },
    { w: 'expensive', ar: 'غالي', pos: 'adjective', ex: 'It is more expensive than I thought.' },
    { w: 'better', ar: 'أفضل', pos: 'adjective', ex: 'This solution is better.' },
    { w: 'worse', ar: 'أسوأ', pos: 'adjective', ex: 'The problem is worse today.' },
    { w: 'the best', ar: 'الأفضل', pos: 'adjective', ex: 'It is the best option for us.' },
    { w: 'difficult', ar: 'صعب', pos: 'adjective', ex: 'English is difficult at the start.' },
    { w: 'reliable', ar: 'موثوق', pos: 'adjective', ex: 'We need a more reliable service.' },
    { w: 'option', ar: 'خيار', pos: 'noun', ex: 'What is the cheapest option?' },
    { w: 'as ... as', ar: 'زي ... زي', pos: 'phrase', ex: 'This one is as fast as that one.' }
  ],
  listen: [
    { t: 'This laptop is faster but more expensive than the old one.', q: 'What is true about the new laptop?', o: ['Faster and cheaper', 'Faster but more expensive', 'Slower but cheaper'], a: 1 },
    { t: 'The cheapest option is not always the best.', q: 'What does the speaker say?', o: ['Cheap is always better', 'The cheapest is not always best', 'The best is the cheapest'], a: 1 },
    { t: 'My new phone is better than my old phone.', q: 'Which phone is better?', o: ['The new one', 'The old one', 'They are the same'], a: 0 },
    { t: 'Today is worse than yesterday. The server is down again.', q: 'How is today?', o: ['Better', 'Worse', 'The same'], a: 1 }
  ],
  read: {
    title: 'Choosing a cloud server',
    text: 'We need a new server for our application. We have three options. The first option is the cheapest, but it is also the slowest. The second option is faster than the first, and it costs about twice as much. The third option is the most expensive, but it is the most reliable. My manager says, "The cheapest option is not always the best. Our users need a fast and stable service." In the end we choose the second option, because it is as fast as the third one in our tests, but it is cheaper. It is the best choice for a small team.',
    qs: [
      { q: 'Which option is the slowest?', o: ['The first', 'The second', 'The third'], a: 0, why: 'The first option is the cheapest, but it is also the slowest.' },
      { q: 'Which option is the most reliable?', o: ['The first', 'The second', 'The third'], a: 2, why: 'The third option is the most expensive, but it is the most reliable.' },
      { q: 'Why do they choose the second option?', o: ['It is the cheapest', 'It is as fast as the third but cheaper', 'It is the most reliable'], a: 1, why: 'it is as fast as the third one in our tests, but it is cheaper.' },
      { q: 'What does the manager say?', o: ['The cheapest is always best', 'The cheapest is not always the best', 'We need no server'], a: 1, why: 'The cheapest option is not always the best.' }
    ]
  },
  speak: ['This laptop is faster than that one.', 'It is the best option for us.', 'The cheapest option is not always the best.'],
  write: [{
    task: 'قارن بين حاجتين بتستخدمهم (لابتوبين، موبايلين، شغلتين) في 4 جمل: استخدم comparative مرتين و superlative مرة.',
    must: ['than'], minWords: 14,
    sample: 'My new laptop is faster than my old laptop. It is more expensive, but it is more reliable. It is the best laptop I have used. The old one is cheaper, but it is slower.'
  }],
  dictate: ['This laptop is faster than that one.', 'It is the best option.', 'The cheapest is not always the best.'],
  recall: [
    { ar: 'اللابتوب ده أسرع من ده.', en: 'This laptop is faster than that one.' },
    { ar: 'ده أفضل خيار عندنا.', en: 'It is the best option for us.' },
    { ar: 'أرخص حاجة مش دايماً أحسن حاجة.', en: 'The cheapest is not always the best.' }
  ]
});

window.LESSONS.push({
  id: 'a2-17', level: 'A2', unit: 'u5',
  title: 'Past continuous and while / when',
  titleAr: 'الماضي المستمر مع while و when',
  goalAr: 'تحكي قصة: حاجة كانت بتحصل وحاجة قطعتها، وتوصف مشهد في وقت فات.',
  explain: [
    'الماضي المستمر بيوصف حاجة <b>كانت شغالة</b> في وقت معين في الماضي: <b>I was working at nine.</b> الشكل: was/were + فعل + ing.',
    'لما حاجة قطعت حاجة: الحاجة الطويلة بـ <b>was/were + ing</b>، والحاجة القصيرة بـ past simple. <b>I was working when the phone rang.</b> · <b>While I was waiting, the build failed.</b>',
    'الفرق بين while و when: <b>while</b> بتيجي مع الفعل المستمر (while I was working)، و<b>when</b> مع الحدث القصير (when the phone rang). في الكلام العادي ممكن تسمع الاتنين في المكانين، بس القاعدة دي أأمن.',
    'بنستخدمه كمان لوصف الخلفية: <b>It was raining and the streets were empty.</b> وبنفرّق بينه وبين البسيط: <b>I worked</b> (خلّصت) ضد <b>I was working</b> (كنت في النص).'
  ],
  grammar: [
    { p: 'الماضي المستمر', f: 'was/were + فعل + ing', ex: ['I was working at nine.', 'They were not listening.', 'What were you doing?'] }
  ],
  vocab: [
    { w: 'while', ar: 'بينما', pos: 'conjunction', ex: 'While I was waiting, the phone rang.' },
    { w: 'when', ar: 'لما', pos: 'conjunction', ex: 'I was cooking when you called.' },
    { w: 'ring', ar: 'يرن', pos: 'verb', ex: 'The phone rang during the meeting.' },
    { w: 'crash', ar: 'يتعطل / يقع', pos: 'verb', ex: 'The server crashed at midnight.' },
    { w: 'suddenly', ar: 'فجأة', pos: 'adverb', ex: 'Suddenly, the lights went off.' },
    { w: 'at that time', ar: 'في الوقت ده', pos: 'phrase', ex: 'At that time I was living in Giza.' },
    { w: 'interrupt', ar: 'يقاطع', pos: 'verb', ex: 'Sorry to interrupt you.' },
    { w: 'notice', ar: 'يلاحظ', pos: 'verb', ex: 'I noticed a small error.' },
    { w: 'happen', ar: 'يحصل', pos: 'verb', ex: 'What happened at nine?' },
    { w: 'already', ar: 'خلاص / بالفعل', pos: 'adverb', ex: 'He was already at home.' }
  ],
  listen: [
    { t: 'I was working when the server crashed.', q: 'What happened while he was working?', o: ['The server crashed', 'The phone rang', 'The lights went off'], a: 0 },
    { t: 'While she was cooking, the phone rang.', q: 'What was she doing?', o: ['Cooking', 'Working', 'Sleeping'], a: 0 },
    { t: 'At nine o\'clock I was waiting for the bus.', q: 'What was he doing at nine?', o: ['Waiting for the bus', 'Driving', 'At work'], a: 0 },
    { t: 'We were not listening, so we did not hear the question.', q: 'Why did they not hear the question?', o: ['They were not listening', 'The room was noisy', 'They left'], a: 0 }
  ],
  read: {
    title: 'The night the server died',
    text: 'It was eleven o\'clock on Friday night. I was watching a film when my phone rang. It was my manager. He said, "The main server is down. I need you now." While I was opening my laptop, I was thinking about the problem. At that time, two other engineers were already working on it. One was checking the logs, and the other was calling the hosting company. I joined the call and we worked for two hours. At one o\'clock the server was back. I was very tired, but I was also happy, because our users did not notice anything.',
    qs: [
      { q: 'What was the writer doing when the phone rang?', o: ['Watching a film', 'Working', 'Sleeping'], a: 0, why: 'I was watching a film when my phone rang.' },
      { q: 'Who called?', o: ['His manager', 'A client', 'The hosting company'], a: 0, why: 'It was my manager.' },
      { q: 'What was the second engineer doing?', o: ['Checking the logs', 'Calling the hosting company', 'Writing a report'], a: 1, why: 'the other was calling the hosting company.' },
      { q: 'Why was the writer happy at the end?', o: ['The users did not notice', 'He finished early', 'He got a bonus'], a: 0, why: 'because our users did not notice anything.' }
    ]
  },
  speak: ['I was working when the server crashed.', 'While I was waiting, the phone rang.', 'What were you doing at nine?'],
  write: [{
    task: 'احكي موقف حصل لك في 4 جمل: كنت بتعمل إيه، إيه اللي قطعك، عملت إيه، والنتيجة كانت إيه. استخدم was/were + ing و when أو while.',
    must: ['was', 'when'], minWords: 16,
    sample: 'Last Friday I was working late when my laptop crashed. While I was restarting it, I called my manager. He helped me and we fixed the problem. It was a long night.'
  }],
  dictate: ['I was working when the phone rang.', 'While she was cooking, the phone rang.', 'The server crashed at midnight.'],
  recall: [
    { ar: 'كنت بشتغل لما التليفون رن.', en: 'I was working when the phone rang.' },
    { ar: 'بينما هي كانت بتطبخ، التليفون رن.', en: 'While she was cooking, the phone rang.' },
    { ar: 'السيرفر وقع الساعة نص الليل.', en: 'The server crashed at midnight.' }
  ]
});

window.LESSONS.push({
  id: 'a2-18', level: 'A2', unit: 'u5',
  title: 'Present perfect: experiences with ever and never',
  titleAr: 'Present perfect: التجارب بـ ever و never',
  goalAr: 'تحكي عن تجارب في حياتك من غير ما تقول امتى بالظبط، وتسأل حد عمل حاجة قبل كده ولا لأ.',
  explain: [
    'الـ present perfect للخبرة في الحياة: <b>I have been to Dubai.</b> · <b>She has never eaten sushi.</b> الشكل: have/has + التصريف التالت (been, seen, done, worked).',
    'مش بنحدد الوقت: <b>I have seen this film</b> (في أي وقت). لو حددت الوقت، بنروح للماضي البسيط: <b>I saw it yesterday.</b> ودي أهم نقطة في الفرق بينهم.',
    '<b>ever</b> في السؤال معناها "في حياتك": <b>Have you ever worked with Docker?</b> و<b>never</b> في النفي: <b>I have never worked with it.</b> ومتجمعهاش: <b>haven\'t never</b> غلط.',
    '<b>been</b> و<b>gone</b> مختلفين: <b>She has been to London</b> (راحت ورجعت)، <b>She has gone to London</b> (راحت ولسه هناك). و<b>just</b> معناها لسه: <b>I have just finished.</b>'
  ],
  grammar: [
    { p: 'Present perfect للخبرة', f: 'have/has + التصريف الثالث', ex: ['I have worked with Linux for five years.', 'Have you ever used AWS?', 'He has never spoken English at work.'] }
  ],
  vocab: [
    { w: 'ever', ar: 'في حياتك (في السؤال)', pos: 'adverb', ex: 'Have you ever been to London?' },
    { w: 'never', ar: 'أبداً', pos: 'adverb', ex: 'I have never used this tool.' },
    { w: 'been', ar: 'كان / راح ورجع', pos: 'verb', ex: 'I have been to Alexandria twice.' },
    { w: 'done', ar: 'عمل (تصريف ثالث)', pos: 'verb', ex: 'I have done this task before.' },
    { w: 'experience', ar: 'خبرة', pos: 'noun', ex: 'Do you have experience with Kubernetes?' },
    { w: 'already', ar: 'خلاص', pos: 'adverb', ex: 'I have already sent the email.' },
    { w: 'yet', ar: 'لسه (في النفي والسؤال)', pos: 'adverb', ex: 'I have not finished yet.' },
    { w: 'just', ar: 'لسه حالاً', pos: 'adverb', ex: 'She has just called.' },
    { w: 'twice', ar: 'مرتين', pos: 'adverb', ex: 'I have read this book twice.' },
    { w: 'abroad', ar: 'بره البلد', pos: 'adverb', ex: 'Have you ever worked abroad?' }
  ],
  listen: [
    { t: 'Have you ever worked with Docker? Yes, I have.', q: 'Has the person used Docker?', o: ['Yes', 'No', 'Only once'], a: 0 },
    { t: 'I have never been to London.', q: 'Has the speaker been to London?', o: ['Yes, twice', 'No, never', 'Once'], a: 1 },
    { t: 'I have just finished the report.', q: 'When did the speaker finish?', o: ['Just now', 'Yesterday', 'Last week'], a: 0 },
    { t: 'She has already sent the email.', q: 'Has she sent the email?', o: ['Yes', 'No', 'Not yet'], a: 0 }
  ],
  read: {
    title: 'A new colleague',
    text: 'We have a new colleague in our team. His name is Adel. He has worked in three companies, and he has lived in two countries. He has never worked with Kubernetes, but he has used Docker for four years. He has already finished his first task, and he has not made any mistakes yet. Yesterday I asked him, "Have you ever worked in a big team?" He said, "Yes, I have. I worked in a team of twenty people." He has a lot of experience, and he is very calm.',
    qs: [
      { q: 'How many companies has Adel worked in?', o: ['Two', 'Three', 'Four'], a: 1, why: 'He has worked in three companies.' },
      { q: 'What has he never worked with?', o: ['Docker', 'Kubernetes', 'Linux'], a: 1, why: 'He has never worked with Kubernetes.' },
      { q: 'How long has he used Docker?', o: ['Two years', 'Four years', 'One year'], a: 1, why: 'he has used Docker for four years.' },
      { q: 'How big was his old team?', o: ['Ten people', 'Twenty people', 'Three people'], a: 1, why: 'I worked in a team of twenty people.' }
    ]
  },
  speak: ['Have you ever worked with Docker?', 'I have never been to London.', 'I have just finished the report.'],
  write: [{
    task: 'اكتب 4 جمل عن تجاربك: حاجة عملتها في حياتك، حاجة عمرك عملتها، وحاجة لسه معمولتهاش. استخدم present perfect.',
    must: ['have'], minWords: 14,
    sample: 'I have worked with Linux for five years. I have been to Dubai twice. I have never used Kubernetes in production. I have not finished my English course yet.'
  }],
  dictate: ['Have you ever worked with Docker?', 'I have never been to London.', 'I have just finished the report.'],
  recall: [
    { ar: 'عمري ما رحت لندن.', en: 'I have never been to London.' },
    { ar: 'اشتغلت بـ Docker قبل كده؟', en: 'Have you ever worked with Docker?' },
    { ar: 'أنا خلصت التقرير حالاً.', en: 'I have just finished the report.' }
  ]
});

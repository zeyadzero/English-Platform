/* A2 · الوحدة 7 (أ) — السفر والتخطيط (دروس 23-25) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'a2-23', level: 'A2', unit: 'u7',
  title: 'Future arrangements: present continuous',
  titleAr: 'الترتيبات المستقبلية بالمضارع المستمر',
  goalAr: 'تحكي عن مواعيد متفق عليها، وتفرّق بين ترتيب مؤكد وخطة عامة وجدول.',
  explain: [
    'لو الميعاد متفق عليه مع حد بالفعل، بنستخدم <b>present continuous</b>: <b>I\'m meeting Ahmed at three.</b> · <b>We\'re flying to Dubai on Monday.</b> ده مش "باحصل دلوقتي"، ده ترتيب مؤكد.',
    'الفرق بين التلاتة: <b>going to</b> = نية/خطة شخصية (<b>I\'m going to study tonight</b>)، <b>present continuous</b> = موعد متفق عليه (<b>I\'m seeing the doctor at five</b>)، <b>present simple</b> = جدول ثابت (<b>The train leaves at 7</b>).',
    'الجدول الثابت بيستخدم present simple حتى لو في المستقبل: <b>The flight departs at 6:40.</b> · <b>The meeting starts at nine.</b> ودي الحالة الوحيدة اللي المضارع البسيط بيعني بيها المستقبل.',
    'السؤال عن الخطط: <b>What are you doing tomorrow?</b> · <b>Are you free on Thursday?</b> والرد <b>I\'m afraid I\'m busy. I\'m having lunch with a client.</b>'
  ],
  grammar: [
    { p: 'ترتيبات مؤكدة', f: 'am/is/are + فعل + ing + وقت مستقبلي', ex: ['I am meeting the client at four.', 'We are travelling on Sunday.'] }
  ],
  vocab: [
    { w: 'arrangement', ar: 'ترتيب / اتفاق', pos: 'noun', ex: 'I have an arrangement with the client.' },
    { w: 'appointment', ar: 'ميعاد', pos: 'noun', ex: 'I have an appointment at five.' },
    { w: 'free', ar: 'فاضي', pos: 'adjective', ex: 'Are you free on Thursday?' },
    { w: 'schedule', ar: 'جدول', pos: 'noun', ex: 'The schedule changed.' },
    { w: 'cancel', ar: 'يلغي', pos: 'verb', ex: 'I had to cancel the meeting.' },
    { w: 'postpone', ar: 'يأجل', pos: 'verb', ex: 'We postponed the call to Monday.' },
    { w: 'depart', ar: 'يقلع / يغادر', pos: 'verb', ex: 'The flight departs at 6:40.' },
    { w: 'book', ar: 'يحجز', pos: 'verb', ex: 'I booked a table for two.' },
    { w: 'on time', ar: 'في الميعاد', pos: 'phrase', ex: 'The train was on time.' },
    { w: 'busy', ar: 'مشغول', pos: 'adjective', ex: 'I am busy tomorrow morning.' }
  ],
  listen: [
    { t: 'I am meeting the client at four on Thursday.', q: 'When is the meeting?', o: ['Thursday at four', 'Friday at four', 'Thursday at five'], a: 0 },
    { t: 'We are flying to Dubai on Monday.', q: 'Where are they going?', o: ['Dubai', 'Cairo', 'Riyadh'], a: 0 },
    { t: 'The train leaves at seven thirty.', q: 'When does the train leave?', o: ['7:00', '7:30', '8:30'], a: 1 },
    { t: 'I am afraid I am busy. I am having lunch with a client.', q: 'Why is the person busy?', o: ['Lunch with a client', 'A holiday', 'A doctor appointment'], a: 0 }
  ],
  read: {
    title: 'A busy week',
    text: 'Next week is very busy for me. On Monday I am flying to Dubai for a short meeting. The flight departs at six forty in the morning, so I am leaving home at four thirty. On Tuesday I am meeting two clients, and on Wednesday I am presenting our new system. I am coming back to Cairo on Thursday evening. On Friday I am not working, because I am visiting my parents. I have already booked the hotel and the flights.',
    qs: [
      { q: 'When does the flight depart?', o: ['6:40', '4:30', '7:00'], a: 0, why: 'The flight departs at six forty in the morning.' },
      { q: 'What is he doing on Wednesday?', o: ['Presenting a new system', 'Meeting two clients', 'Visiting parents'], a: 0, why: 'on Wednesday I am presenting our new system.' },
      { q: 'When is he coming back?', o: ['Thursday evening', 'Friday morning', 'Monday'], a: 0, why: 'I am coming back to Cairo on Thursday evening.' },
      { q: 'What has he already booked?', o: ['The hotel and flights', 'A restaurant', 'A car'], a: 0, why: 'I have already booked the hotel and the flights.' }
    ]
  },
  speak: ['I am meeting the client at four.', 'We are flying on Monday.', 'Are you free on Thursday?'],
  write: [{
    task: 'اكتب 4 جمل عن ترتيباتك الأسبوع الجاي: موعدين متفق عليهم (present continuous)، وجدول ثابت (present simple).',
    must: ['am', 'at'], minWords: 14,
    sample: 'On Monday I am meeting my manager at ten. On Tuesday I am having lunch with a client. The train leaves at seven thirty. On Friday I am not working.'
  }],
  dictate: ['I am meeting the client at four.', 'We are flying on Monday.', 'The train leaves at seven thirty.'],
  recall: [
    { ar: 'عندي اجتماع مع العميل الساعة أربعة.', en: 'I am meeting the client at four.' },
    { ar: 'إحنا مسافرين دبي يوم الاثنين.', en: 'We are flying to Dubai on Monday.' },
    { ar: 'إنت فاضي يوم الخميس؟', en: 'Are you free on Thursday?' }
  ]
});

window.LESSONS.push({
  id: 'a2-24', level: 'A2', unit: 'u7',
  title: 'First conditional: if + present, will',
  titleAr: 'الشرط الأول: لو حصل كذا، هيحصل كذا',
  goalAr: 'تتكلم عن الاحتمالات والنتائج، وتدي تحذيرات ووعود بشرط.',
  explain: [
    'الشرط الأول لحاجة ممكنة في المستقبل: <b>If you press this button, the server restarts.</b> الشكل: <b>If + مضارع بسيط، will + فعل</b>.',
    'أهم غلطة: <b>If it will rain</b> غلط. بعد if مبنستخدمش will أبداً. <b>If it rains, we will stay at home.</b>',
    'ممكن تعكس الترتيب: <b>We will stay at home if it rains.</b> لو if جت الأول بنحط فاصلة، ولو جت في النص مفيش فاصلة.',
    'بدل will ممكن <b>can</b> أو <b>may</b> أو أمر: <b>If you finish early, you can go home.</b> · <b>If the build fails, check the logs.</b> ودي صيغة بتستخدمها كتير في الشغل والـ runbooks.'
  ],
  grammar: [
    { p: 'الشرط الأول', f: 'If + present simple, will/can + فعل', ex: ['If you restart it, the problem will go away.', 'If the test fails, we will fix it tomorrow.'] }
  ],
  vocab: [
    { w: 'if', ar: 'لو', pos: 'conjunction', ex: 'If it rains, we will stay home.' },
    { w: 'unless', ar: 'إلا لو', pos: 'conjunction', ex: 'I will not go unless you come.' },
    { w: 'probably', ar: 'غالباً', pos: 'adverb', ex: 'If you wait, it will probably work.' },
    { w: 'fail', ar: 'يفشل', pos: 'verb', ex: 'If the build fails, check the logs.' },
    { w: 'restart', ar: 'يعيد التشغيل', pos: 'verb', ex: 'If you restart the service, it will work.' },
    { w: 'otherwise', ar: 'وإلا', pos: 'adverb', ex: 'Send it today, otherwise we will miss the deadline.' },
    { w: 'in case', ar: 'في حالة إن', pos: 'phrase', ex: 'Take an umbrella in case it rains.' },
    { w: 'depend on', ar: 'يعتمد على', pos: 'phrase', ex: 'It depends on the weather.' },
    { w: 'warn', ar: 'يحذر', pos: 'verb', ex: 'I warned him about the problem.' },
    { w: 'risk', ar: 'خطر / مخاطرة', pos: 'noun', ex: 'There is a risk of data loss.' }
  ],
  listen: [
    { t: 'If you press this button, the server restarts.', q: 'What happens if you press the button?', o: ['The server restarts', 'The server stops', 'Nothing'], a: 0 },
    { t: 'If the build fails, check the logs first.', q: 'What should you do if the build fails?', o: ['Check the logs', 'Restart the server', 'Call the client'], a: 0 },
    { t: 'We will go out if the rain stops.', q: 'When will they go out?', o: ['If the rain stops', 'If it rains', 'Tomorrow morning'], a: 0 },
    { t: 'If you do not send it today, we will miss the deadline.', q: 'What is the risk?', o: ['Missing the deadline', 'Losing data', 'A late flight'], a: 0 }
  ],
  read: {
    title: 'If the deployment fails',
    text: 'Our deployment process has a few simple rules. If the tests fail, the deployment stops automatically. If the deployment stops, the team gets a message on Slack. If nobody answers in ten minutes, the system calls the manager. If the problem is in the database, we do not restart the service, because we can lose data. If we need to roll back, we use the previous version. These rules are in our runbook, and every new engineer reads them in the first week.',
    qs: [
      { q: 'What happens if the tests fail?', o: ['The deployment stops', 'The team goes home', 'The manager calls'], a: 0, why: 'If the tests fail, the deployment stops automatically.' },
      { q: 'What happens if nobody answers in ten minutes?', o: ['The system calls the manager', 'The deployment continues', 'The team restarts'], a: 0, why: 'If nobody answers in ten minutes, the system calls the manager.' },
      { q: 'Why do they not restart the service if the problem is in the database?', o: ['They can lose data', 'It is too slow', 'It costs money'], a: 0, why: 'because we can lose data.' },
      { q: 'Where are these rules?', o: ['In the runbook', 'In an email', 'On the wall'], a: 0, why: 'These rules are in our runbook.' }
    ]
  },
  speak: ['If the build fails, check the logs.', 'If it rains, we will stay at home.', 'If you restart it, it will work.'],
  write: [{
    task: 'اكتب 3 جمل شرطية عن شغلك: لو حصل مشكلة، تعمل إيه. استخدم if + present و will أو can.',
    must: ['if', 'will'], minWords: 12,
    sample: 'If the server is down, I will check the logs. If the disk is full, I will clean the old files. If the test fails, we can roll back.'
  }],
  dictate: ['If the build fails, check the logs.', 'If it rains, we will stay at home.', 'If you restart it, it will work.'],
  recall: [
    { ar: 'لو البيلد فشل، راجع اللوجز.', en: 'If the build fails, check the logs.' },
    { ar: 'لو الدنيا مطرت، هنقعد في البيت.', en: 'If it rains, we will stay at home.' },
    { ar: 'لو عملت ريستارت، هيشتغل.', en: 'If you restart it, it will work.' }
  ]
});

window.LESSONS.push({
  id: 'a2-25', level: 'A2', unit: 'u7',
  title: 'Travel: airport, hotel and directions',
  titleAr: 'السفر: المطار والفندق والاتجاهات',
  goalAr: 'تتعامل في المطار والفندق، وتسأل عن الطريق وتفهم الرد.',
  explain: [
    'في المطار: <b>check-in</b> تسجيل الوصول، <b>boarding pass</b> بطاقة الصعود، <b>gate</b> البوابة، <b>luggage</b> الشنط، <b>delay</b> تأخير، <b>connecting flight</b> رحلة ترانزيت. الجملة اللي هتحتاجها: <b>Where is gate 12?</b> · <b>My flight is delayed.</b>',
    'في الفندق: <b>I have a reservation.</b> · <b>I would like to check in.</b> · <b>Is breakfast included?</b> · <b>What time is check-out?</b> · <b>Could I have a late check-out?</b>',
    'الاتجاهات: <b>Go straight</b> على طول، <b>turn left / right</b> خد شمال/يمين، <b>take the second right</b> خد تاني يمين، <b>it is on your left</b> على شمالك، <b>opposite the bank</b> قبالة البنك، <b>five minutes on foot</b> خمس دقايق مشي.',
    'السؤال المؤدب: <b>Excuse me, how do I get to the station?</b> · <b>Is it far from here?</b> ولو مش فاهم: <b>Sorry, I did not catch that. Could you repeat it slowly?</b>'
  ],
  grammar: [
    { p: 'طلب مؤدب في السفر', f: 'Could I / Could you + فعل', ex: ['Could I have a late check-out?', 'Could you tell me where gate 12 is?'] }
  ],
  vocab: [
    { w: 'boarding pass', ar: 'بطاقة الصعود', pos: 'noun', ex: 'Please show your boarding pass.' },
    { w: 'gate', ar: 'بوابة', pos: 'noun', ex: 'Where is gate 12?' },
    { w: 'luggage', ar: 'شنط', pos: 'noun', ex: 'My luggage is very heavy.' },
    { w: 'delay', ar: 'تأخير', pos: 'noun', ex: 'There is a two-hour delay.' },
    { w: 'reservation', ar: 'حجز', pos: 'noun', ex: 'I have a reservation for two nights.' },
    { w: 'check-out', ar: 'تسجيل الخروج', pos: 'noun', ex: 'Check-out is at twelve.' },
    { w: 'straight', ar: 'على طول', pos: 'adverb', ex: 'Go straight for two hundred metres.' },
    { w: 'turn left', ar: 'خد شمال', pos: 'phrase', ex: 'Turn left at the bank.' },
    { w: 'far', ar: 'بعيد', pos: 'adjective', ex: 'Is it far from here?' },
    { w: 'on foot', ar: 'مشي', pos: 'phrase', ex: 'It is five minutes on foot.' },
    { w: 'platform', ar: 'رصيف القطر', pos: 'noun', ex: 'The train leaves from platform three.' }
  ],
  listen: [
    { t: 'Your flight is delayed by two hours.', q: 'How long is the delay?', o: ['One hour', 'Two hours', 'Three hours'], a: 1 },
    { t: 'Go straight and turn left at the bank.', q: 'Where do you turn left?', o: ['At the bank', 'At the hotel', 'At the station'], a: 0 },
    { t: 'I have a reservation for two nights. Is breakfast included?', q: 'What does the guest ask about?', o: ['Breakfast', 'The price', 'The room size'], a: 0 },
    { t: 'Check-out is at twelve, but you can have a late check-out until two.', q: 'When is the late check-out?', o: ['At twelve', 'Until two', 'Until four'], a: 1 }
  ],
  read: {
    title: 'A trip to Istanbul',
    text: 'Last month I travelled to Istanbul for a conference. My flight was delayed by two hours, so I arrived late in the evening. At the airport I took a taxi to my hotel. The driver did not speak English, so I showed him the address on my phone. At the hotel I said, "I have a reservation for three nights." The receptionist asked for my passport and gave me a key. The room was small but clean, and breakfast was included. The next morning I asked, "Excuse me, how do I get to the conference centre?" She said, "Go straight for five minutes, then turn right at the bank. It is on your left."',
    qs: [
      { q: 'Why did the writer arrive late?', o: ['The flight was delayed', 'He missed the taxi', 'The hotel was far'], a: 0, why: 'My flight was delayed by two hours.' },
      { q: 'How did he communicate with the driver?', o: ['He showed the address on his phone', 'He spoke Turkish', 'He called the hotel'], a: 0, why: 'I showed him the address on my phone.' },
      { q: 'How many nights did he book?', o: ['Two', 'Three', 'Five'], a: 1, why: 'I have a reservation for three nights.' },
      { q: 'Where should he turn right?', o: ['At the bank', 'At the hotel', 'At the airport'], a: 0, why: 'then turn right at the bank.' }
    ]
  },
  speak: ['Where is gate 12?', 'I have a reservation for two nights.', 'How do I get to the station?'],
  write: [{
    task: 'اكتب 4 جمل عن رحلة أو موقف سفر: فين رحت، حصل إيه، سألت عن إيه، والرد كان إيه.',
    must: ['i'], minWords: 16,
    sample: 'Last year I travelled to Dubai. My flight was delayed by one hour. At the hotel I said, I have a reservation. Then I asked how I could get to the metro station.'
  }],
  dictate: ['Where is gate twelve?', 'I have a reservation for two nights.', 'Go straight and turn left.'],
  recall: [
    { ar: 'فين البوابة 12؟', en: 'Where is gate 12?' },
    { ar: 'عندي حجز لليلتين.', en: 'I have a reservation for two nights.' },
    { ar: 'أوصل للمحطة إزاي؟', en: 'How do I get to the station?' }
  ]
});

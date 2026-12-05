/* A1 · الوحدة 4 — الاحتياجات (دروس 12-14) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'a1-12', level: 'A1', unit: 'u4',
  title: 'Can and can\'t: ability and requests',
  titleAr: 'can و can\'t: القدرة والطلب',
  goalAr: 'تقول تقدر تعمل إيه ومش قادر، وتطلب حاجة بأدب.',
  explain: [
    '<b>can</b> معناها "يقدر": <b>I can swim.</b> · <b>She can speak three languages.</b> بعد can الفعل بييجي من غير to ومن غير s، يعني <b>he can go</b> مش he cans.',
    'النفي <b>can\'t</b> (أو cannot): <b>I can\'t come today.</b> · <b>He can\'t hear you.</b> في الكلام can\'t بتتسمع بسرعة، والفرق بين can و can\'t بتبقى في النبرة، فخد بالك وإنت بتسمع.',
    'السؤال بـ can: <b>Can you help me?</b> · <b>Can she join the call?</b> والرد <b>Yes, I can. / No, I can\'t.</b>',
    'للطلب المؤدب بنستخدم can أو could: <b>Can I ask a question?</b> · <b>Could you open the window?</b> could أرقى شوية. وكلمة <b>please</b> بتخلي الطلب ألطف، ومكانها آخر الجملة أو بعدها.'
  ],
  grammar: [
    { p: 'can', f: 'S + can/can\'t + فعل (بدون to)', ex: ['I can drive.', 'He can\'t come today.', 'Can you help me?'] }
  ],
  vocab: [
    { w: 'can', ar: 'يقدر', pos: 'modal', ex: 'I can speak a little English.' },
    { w: 'help', ar: 'يساعد', pos: 'verb', ex: 'Can you help me with this?' },
    { w: 'drive', ar: 'يسوق', pos: 'verb', ex: 'She can drive a car.' },
    { w: 'swim', ar: 'يعوم', pos: 'verb', ex: 'I can\'t swim well.' },
    { w: 'fix', ar: 'يصلّح', pos: 'verb', ex: 'He can fix the laptop.' },
    { w: 'hear', ar: 'يسمع', pos: 'verb', ex: 'I can\'t hear you.' },
    { w: 'please', ar: 'لو سمحت', pos: 'adverb', ex: 'Can you repeat that, please?' },
    { w: 'repeat', ar: 'يكرر', pos: 'verb', ex: 'Can you repeat the question?' },
    { w: 'slowly', ar: 'ببطء', pos: 'adverb', ex: 'Can you speak slowly, please?' },
    { w: 'available', ar: 'متاح', pos: 'adjective', ex: 'Are you available at four?' }
  ],
  listen: [
    { t: 'I can fix the server, but I can\'t fix the network.', q: 'What can the speaker fix?', o: ['The network', 'The server', 'Both'], a: 1 },
    { t: 'Can you repeat that, please? I can\'t hear you.', q: 'What is the problem?', o: ['The speaker cannot hear', 'The speaker is busy', 'The line is closed'], a: 0 },
    { t: 'She can speak English and French.', q: 'Which languages can she speak?', o: ['English and Arabic', 'English and French', 'French only'], a: 1 },
    { t: 'Can you help me with the report? Yes, of course.', q: 'Will the person help?', o: ['Yes', 'No', 'Later'], a: 0 }
  ],
  read: {
    title: 'Asking for help',
    text: 'On Monday morning the printer in our office stopped working. I called the IT team. A man answered and said, "Good morning, IT. How can I help you?" I said, "Hi. My printer is not working. Can you help me?" He asked, "Can you check the cable?" I said, "I can\'t see the cable. It is behind the desk." He said, "OK. I can come in ten minutes." He came, and he fixed it in five minutes. I said, "Thank you. Can you also check my laptop? It is very slow." He said, "Sorry, I can\'t today, but I can come tomorrow."',
    qs: [
      { q: 'What was the problem?', o: ['The printer stopped working', 'The laptop was new', 'The internet was slow'], a: 0, why: 'the printer in our office stopped working.' },
      { q: 'Why can\'t the writer check the cable?', o: ['It is behind the desk', 'It is broken', 'He is busy'], a: 0, why: 'I can\'t see the cable. It is behind the desk.' },
      { q: 'How long did the fix take?', o: ['Five minutes', 'Ten minutes', 'One hour'], a: 0, why: 'he fixed it in five minutes.' },
      { q: 'When can he check the laptop?', o: ['Today', 'Tomorrow', 'Never'], a: 1, why: 'I can\'t today, but I can come tomorrow.' }
    ]
  },
  speak: ['Can you help me with this?', 'I can\'t hear you. Can you speak slowly?', 'I can speak a little English.'],
  write: [{
    task: 'اكتب 3 جمل: حاجة بتقدر تعملها، حاجة مش بتقدر، وطلب مؤدب بجملة سؤال.',
    must: ['can'], minWords: 10,
    sample: 'I can fix a server. I cannot speak French. Can you repeat that, please?'
  }],
  dictate: ['Can you help me, please?', 'I cannot hear you.', 'She can speak English.'],
  recall: [
    { ar: 'تقدر تساعدني؟', en: 'Can you help me?' },
    { ar: 'أنا مش سامعك.', en: 'I cannot hear you.' },
    { ar: 'تقدر تتكلم ببطء لو سمحت؟', en: 'Can you speak slowly, please?' }
  ]
});

window.LESSONS.push({
  id: 'a1-13', level: 'A1', unit: 'u4',
  title: 'Shopping, money and quantities',
  titleAr: 'التسوق والفلوس والكميات',
  goalAr: 'تشتري حاجة وتسأل عن السعر، وتفرّق بين المعدود وغير المعدود في الكمية.',
  explain: [
    'السؤال عن السعر: <b>How much is this?</b> للمفرد، <b>How much are these?</b> للجمع. والرد <b>It\'s 120 pounds.</b> أو <b>They\'re 300 pounds.</b>',
    'الاسم المعدود بنقدر نعدّه (book, chair, laptop) وليه جمع. غير المعدود مبنعدّوش (water, money, time, information, advice, work) ودايمًا مفرد: <b>money is</b> مش money are.',
    '<b>How many</b> للمعدود، و<b>How much</b> لغير المعدود: <b>How many laptops do you need?</b> · <b>How much water?</b> و<b>much</b> بتيجي كتير في النفي والسؤال.',
    '<b>some</b> في الإثبات، و<b>any</b> في النفي والسؤال: <b>I need some advice.</b> · <b>We don\'t have any time.</b> · <b>Do you have any questions?</b> و<b>a lot of</b> بتمشي مع الاتنين.'
  ],
  grammar: [
    { p: 'الكمية', f: 'How many + معدود | How much + غير معدود', ex: ['How many chairs do we need?', 'How much time do we have?', 'I need some information.'] }
  ],
  vocab: [
    { w: 'price', ar: 'سعر', pos: 'noun', ex: 'What is the price of this laptop?' },
    { w: 'cheap', ar: 'رخيص', pos: 'adjective', ex: 'This one is cheap.' },
    { w: 'expensive', ar: 'غالي', pos: 'adjective', ex: 'That laptop is too expensive.' },
    { w: 'discount', ar: 'خصم', pos: 'noun', ex: 'Is there a discount for students?' },
    { w: 'cash', ar: 'كاش', pos: 'noun', ex: 'Can I pay in cash?' },
    { w: 'card', ar: 'كارت', pos: 'noun', ex: 'I will pay by card.' },
    { w: 'receipt', ar: 'فاتورة / إيصال', pos: 'noun', ex: 'Can I have a receipt, please?' },
    { w: 'money', ar: 'فلوس', pos: 'noun', ex: 'I do not have enough money.' },
    { w: 'size', ar: 'مقاس', pos: 'noun', ex: 'Do you have this in a bigger size?' },
    { w: 'try on', ar: 'يقيس (هدوم)', pos: 'phrase', ex: 'Can I try it on?' },
    { w: 'information', ar: 'معلومات', pos: 'noun', ex: 'I need some information about the course.' }
  ],
  listen: [
    { t: 'How much is this laptop? It is twelve thousand pounds.', q: 'How much is the laptop?', o: ['1,200', '12,000', '2,000'], a: 1 },
    { t: 'Do you have this in a bigger size? Yes, we do.', q: 'What does the customer want?', o: ['A smaller size', 'A bigger size', 'A discount'], a: 1 },
    { t: 'Can I pay by card? Sorry, cash only.', q: 'How can the customer pay?', o: ['By card', 'In cash', 'By transfer'], a: 1 },
    { t: 'There is a ten percent discount today.', q: 'What is the offer?', o: ['Ten percent discount', 'Free delivery', 'Buy one get one'], a: 0 }
  ],
  read: {
    title: 'At the electronics shop',
    text: 'I need a new laptop for work. I go to a shop near my office. The assistant asks, "Can I help you?" I say, "Yes, please. How much is this laptop?" He says, "It is fifteen thousand pounds, but today there is a ten percent discount." I ask, "Do you have a cheaper one?" He shows me another laptop for nine thousand pounds. It is smaller, but it is fast. I ask, "Can I pay by card?" He says, "Yes, of course. Do you need a receipt?" I say, "Yes, please." I buy the smaller laptop because I do not need a big screen.',
    qs: [
      { q: 'What does the writer need?', o: ['A laptop', 'A phone', 'A printer'], a: 0, why: 'I need a new laptop for work.' },
      { q: 'What is the discount today?', o: ['5%', '10%', '15%'], a: 1, why: 'today there is a ten percent discount.' },
      { q: 'Why does he buy the smaller laptop?', o: ['It is cheaper and fast', 'It is bigger', 'The other one is broken'], a: 0, why: 'It is smaller, but it is fast... because I do not need a big screen.' },
      { q: 'How does he pay?', o: ['In cash', 'By card', 'By transfer'], a: 1, why: 'He asks Can I pay by card? and the assistant says yes.' }
    ]
  },
  speak: ['How much is this laptop?', 'Can I pay by card?', 'Do you have this in a bigger size?'],
  write: [{
    task: 'اكتب 4 جمل عن عملية شراء: سألت عن السعر، طلبت خصم أو مقاس، واخترت تدفع إزاي.',
    must: ['how much'], minWords: 14,
    sample: 'I went to a shop yesterday. I asked, how much is this laptop? It was expensive, so I asked for a discount. I paid by card.'
  }],
  dictate: ['How much is this laptop?', 'Can I pay by card?', 'Do you have a cheaper one?'],
  recall: [
    { ar: 'بكام اللابتوب ده؟', en: 'How much is this laptop?' },
    { ar: 'أقدر أدفع بالكارت؟', en: 'Can I pay by card?' },
    { ar: 'محتاج معلومات عن الكورس.', en: 'I need some information about the course.' }
  ]
});

window.LESSONS.push({
  id: 'a1-14', level: 'A1', unit: 'u4',
  title: 'Food and ordering in a restaurant',
  titleAr: 'الأكل والطلب في مطعم',
  goalAr: 'تطلب أكل وشرب في مطعم، تسأل عن المكونات، وتطلب الفاتورة من غير ما تتلخبط.',
  explain: [
    'الطلب بيبدأ بـ <b>I\'d like...</b> (أنا عايز) ودي أرقى من I want: <b>I\'d like a coffee, please.</b> · <b>I\'d like the chicken.</b> و<b>Can I have...?</b> بتشتغل بنفس الشكل.',
    'في المطعم في كلمات أساسية: <b>menu</b> المنيو، <b>order</b> يطلب، <b>starter</b> مقبلات، <b>main course</b> الطبق الرئيسي، <b>dessert</b> حلو، <b>bill</b> الفاتورة، <b>tip</b> البقشيش، <b>waiter</b> الجرسون.',
    'السؤال عن المكونات: <b>Does it have meat?</b> · <b>Is it spicy?</b> · <b>I\'m allergic to nuts.</b> ولو مش عايز حاجة: <b>No sugar, please.</b> أو <b>Without ice, please.</b>',
    'في الآخر: <b>Can I have the bill, please?</b> والدفع <b>Can we pay together or separately?</b> (مع بعض ولا كل واحد لوحده). و<b>Keep the change</b> معناها خلّي الباقي.'
  ],
  grammar: [
    { p: 'الطلب المؤدب', f: 'I\'d like + اسم | Can I have + اسم + please?', ex: ['I\'d like a chicken sandwich.', 'Can I have the bill, please?'] }
  ],
  vocab: [
    { w: 'menu', ar: 'منيو', pos: 'noun', ex: 'Can I see the menu, please?' },
    { w: 'order', ar: 'يطلب', pos: 'verb', ex: 'Are you ready to order?' },
    { w: 'bill', ar: 'الفاتورة', pos: 'noun', ex: 'Can I have the bill, please?' },
    { w: 'spicy', ar: 'حار', pos: 'adjective', ex: 'Is this dish spicy?' },
    { w: 'dessert', ar: 'حلو', pos: 'noun', ex: 'Would you like a dessert?' },
    { w: 'waiter', ar: 'جرسون', pos: 'noun', ex: 'The waiter brought the menu.' },
    { w: 'allergic', ar: 'عنده حساسية', pos: 'adjective', ex: 'I am allergic to nuts.' },
    { w: 'without', ar: 'من غير', pos: 'preposition', ex: 'A coffee without sugar, please.' },
    { w: 'together', ar: 'مع بعض', pos: 'adverb', ex: 'Can we pay together?' },
    { w: 'delicious', ar: 'لذيذ', pos: 'adjective', ex: 'The food was delicious.' }
  ],
  listen: [
    { t: 'Are you ready to order? Yes, I would like the chicken, please.', q: 'What did the customer order?', o: ['Fish', 'Chicken', 'Salad'], a: 1 },
    { t: 'Is this dish spicy? A little, but not very.', q: 'How spicy is the dish?', o: ['Very spicy', 'A little spicy', 'Not spicy at all'], a: 1 },
    { t: 'Can I have the bill, please?', q: 'What does the customer want?', o: ['The menu', 'The bill', 'A dessert'], a: 1 },
    { t: 'I am allergic to nuts, so no nuts in my food.', q: 'What must the food not have?', o: ['Meat', 'Nuts', 'Sugar'], a: 1 }
  ],
  read: {
    title: 'Dinner with a friend',
    text: 'Last night I had dinner with my friend in a small restaurant. The waiter brought the menu and asked, "Are you ready to order?" My friend said, "I\'d like the fish, please." I asked, "Is the chicken spicy?" The waiter said, "A little, but not very." I said, "OK, I\'ll have the chicken, and a salad without onions." The food was delicious. After dinner the waiter asked, "Would you like a dessert?" We said no, because we were full. Then I asked for the bill. It was three hundred pounds, and I paid by card.',
    qs: [
      { q: 'What did the friend order?', o: ['Fish', 'Chicken', 'Salad'], a: 0, why: 'My friend said, I\'d like the fish.' },
      { q: 'How was the chicken?', o: ['Very spicy', 'A little spicy', 'Not spicy'], a: 1, why: 'A little, but not very.' },
      { q: 'Why did they not order dessert?', o: ['They were full', 'It was late', 'It was expensive'], a: 0, why: 'because we were full.' },
      { q: 'How much was the bill?', o: ['200 pounds', '300 pounds', '350 pounds'], a: 1, why: 'It was three hundred pounds.' }
    ]
  },
  speak: ['I would like a coffee, please.', 'Can I have the bill, please?', 'Is this dish spicy?'],
  write: [{
    task: 'اكتب 4 جمل عن أوردر في مطعم: طلبت إيه، سألت عن إيه، وعايز إيه في الآخر.',
    must: ['would like'], minWords: 12,
    sample: 'I would like the chicken, please. Is it spicy? I would like a salad without onions. Can I have the bill, please?'
  }],
  dictate: ['I would like a coffee, please.', 'Can I have the bill?', 'The food was delicious.'],
  recall: [
    { ar: 'أنا عايز قهوة لو سمحت.', en: 'I would like a coffee, please.' },
    { ar: 'ممكن الفاتورة؟', en: 'Can I have the bill, please?' },
    { ar: 'الطبق ده حار؟', en: 'Is this dish spicy?' }
  ]
});

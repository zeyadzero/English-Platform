/* A1 · الوحدة 1 — الأساسيات (دروس 1-4) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'a1-01', level: 'A1', unit: 'u1',
  title: 'Greetings and introducing yourself',
  titleAr: 'التحيات والتعريف بنفسك',
  goalAr: 'في آخر الدرس تكون قادر تسلّم على حد، تعرّف نفسك، وتسأل عن حاله وترد عليه.',
  explain: [
    'أي محادثة إنجليزي بتبدأ بتحية. <b>Hello</b> رسمية شوية وبتمشي في أي مكان، و<b>hi</b> أخف وبين الأصحاب. الصبح بنقول <b>good morning</b>، بعد الضهر <b>good afternoon</b>، وبالليل <b>good evening</b>.',
    'التعريف بنفسك ليه شكلين: <b>My name is Zeyad.</b> أو <b>I am Zeyad.</b> (واختصارها <b>I\'m Zeyad.</b>). الاتنين صح، والتاني أسرع وأكتر طبيعية في الكلام.',
    'أول مرة تقابل حد بتقول <b>Nice to meet you</b>، وهو بيرد بنفس الجملة. بعدها بتسأل <b>How are you?</b> والرد المعتاد <b>I\'m fine, thanks.</b> أو <b>I\'m good, thanks.</b> مش لازم تحكي كل حاجة عن يومك.',
    'وقت السلام: <b>goodbye</b> رسمي، <b>bye</b> عادي، <b>see you</b> بمعنى أشوفك بعدين، و<b>see you tomorrow</b> لو هتشوفه بكرة. ولو عايز تلفت انتباه حد بأدب تقول <b>excuse me</b>.'
  ],
  grammar: [
    { p: 'فعل to be مع الضمائر', f: 'I am · you are · he / she / it is · we / they are', ex: ['I am Zeyad.', 'You are welcome.', 'She is my manager.', 'They are colleagues.'] }
  ],
  vocab: [
    { w: 'hello', ar: 'أهلاً / تحية عامة', pos: 'exclamation', ex: 'Hello, I am Nadia.' },
    { w: 'hi', ar: 'أهلاً (غير رسمي)', pos: 'exclamation', ex: 'Hi, how are you?' },
    { w: 'good morning', ar: 'صباح الخير', pos: 'phrase', ex: 'Good morning, Mr. Adel.' },
    { w: 'good evening', ar: 'مساء الخير', pos: 'phrase', ex: 'Good evening, everyone.' },
    { w: 'name', ar: 'اسم', pos: 'noun', ex: 'My name is Zeyad.' },
    { w: 'nice to meet you', ar: 'تشرفنا بمعرفتك', pos: 'phrase', ex: 'Nice to meet you, Dina.' },
    { w: 'how are you?', ar: 'إزيك؟ / عامل إيه؟', pos: 'phrase', ex: 'Hi Sara, how are you?' },
    { w: 'fine', ar: 'بخير', pos: 'adjective', ex: 'I am fine, thanks.' },
    { w: 'thanks', ar: 'شكراً', pos: 'exclamation', ex: 'I am fine, thanks.' },
    { w: 'goodbye', ar: 'مع السلامة', pos: 'exclamation', ex: 'Goodbye, see you tomorrow.' },
    { w: 'see you', ar: 'أشوفك بعدين', pos: 'phrase', ex: 'See you later!' },
    { w: 'excuse me', ar: 'لو سمحت', pos: 'phrase', ex: 'Excuse me, are you Mr. Adel?' }
  ],
  listen: [
    { t: 'Good morning. My name is Sara. Nice to meet you.', q: 'What is the woman\'s name?', o: ['Sara', 'Dina', 'Mona'], a: 0 },
    { t: 'Hi, I am Omar. How are you?', q: 'What does Omar ask?', o: ['Her name', 'How she is', 'Where she lives'], a: 1 },
    { t: 'I am fine, thanks. And you?', q: 'How is the speaker?', o: ['Tired', 'Fine', 'Busy'], a: 1 },
    { t: 'Goodbye, see you tomorrow.', q: 'When will they meet again?', o: ['Tomorrow', 'Next week', 'Tonight'], a: 0 }
  ],
  read: {
    title: 'First day at work',
    text: 'My name is Nadia. I am a software tester. Today is my first day at a new company. I arrive at nine o\'clock. My manager is Mr. Adel. He says, "Good morning, Nadia. Welcome to the team." I say, "Nice to meet you, Mr. Adel." He shows me my desk and my computer. My colleague Dina is very friendly. She says, "Hi! How are you?" I say, "I am fine, thanks. And you?" At the end of the day I say, "Goodbye, see you tomorrow."',
    qs: [
      { q: 'What is Nadia\'s job?', o: ['Software tester', 'Manager', 'Teacher'], a: 0, why: 'النص بيقول I am a software tester.' },
      { q: 'What time does she arrive?', o: ['At nine', 'At eight', 'At ten'], a: 0, why: 'I arrive at nine o\'clock.' },
      { q: 'Who is Mr. Adel?', o: ['Her colleague', 'Her manager', 'Her teacher'], a: 1, why: 'My manager is Mr. Adel.' },
      { q: 'How does Nadia answer Dina?', o: ['Nice to meet you', 'I am fine, thanks', 'Goodbye'], a: 1, why: 'She answers I am fine, thanks. And you?' }
    ]
  },
  speak: ['Good morning. My name is Zeyad.', 'Nice to meet you.', 'I am fine, thanks. And you?'],
  write: [{
    task: 'اكتب 3 جمل تعرّف فيها بنفسك: اسمك، شغلك، وإنك مبسوط إنك قابلت حد.',
    must: ['my name', 'i am'], minWords: 8,
    sample: 'Hello. My name is Zeyad. I am a DevOps engineer. Nice to meet you.'
  }],
  dictate: ['My name is Sara.', 'Nice to meet you.', 'I am fine, thanks.'],
  recall: [
    { ar: 'اسمي زياد.', en: 'My name is Zeyad.' },
    { ar: 'تشرفنا بمعرفتك.', en: 'Nice to meet you.' },
    { ar: 'أنا بخير، شكراً. وأنت؟', en: 'I am fine, thanks. And you?' }
  ]
});

window.LESSONS.push({
  id: 'a1-02', level: 'A1', unit: 'u1',
  title: 'The verb to be: am, is, are',
  titleAr: 'فعل to be: am / is / are',
  goalAr: 'تقدر تقول مين إنت وإيه حالتك، وتنفي وتسأل بفعل to be من غير ما تنسى الفعل.',
  explain: [
    'أهم جملة في الإنجليزي هي جملة <b>to be</b>. المصري بيقول "أنا مهندس" من غير فعل، الإنجليزي لازم يحط فعل: <b>I am an engineer.</b> من غير am الجملة ناقصة.',
    'التوزيع ثابت: <b>I am</b> · <b>you are</b> · <b>he / she / it is</b> · <b>we / they are</b>. الاختصارات <b>I\'m · you\'re · he\'s · she\'s · it\'s · we\'re · they\'re</b> هي نفس الحاجة بالظبط، بس أخف في الكلام.',
    'النفي بضيف <b>not</b> بعد الفعل: <b>I am not tired.</b> · <b>She is not here.</b> · <b>They are not ready.</b> والاختصار <b>isn\'t / aren\'t / I\'m not</b>. خد بالك: مفيش <b>amn\'t</b>.',
    'السؤال بترتيب الكلام: الفعل بيقفز قبل الفاعل. <b>Are you a student?</b> · <b>Is she your manager?</b> الرد القصير: <b>Yes, I am.</b> / <b>No, I\'m not.</b> · <b>Yes, she is.</b> / <b>No, she isn\'t.</b>'
  ],
  grammar: [
    { p: 'to be: إثبات / نفي / سؤال', f: 'S + am/is/are + (not) + ...  |  Am/Is/Are + S + ...?', ex: ['I am a DevOps engineer.', 'He is not at home.', 'Are you ready?  Yes, I am.'] }
  ],
  vocab: [
    { w: 'engineer', ar: 'مهندس', pos: 'noun', ex: 'I am a DevOps engineer.' },
    { w: 'student', ar: 'طالب', pos: 'noun', ex: 'She is a student at Cairo University.' },
    { w: 'tired', ar: 'تعبان', pos: 'adjective', ex: 'I am tired today.' },
    { w: 'ready', ar: 'جاهز', pos: 'adjective', ex: 'Are you ready for the meeting?' },
    { w: 'busy', ar: 'مشغول', pos: 'adjective', ex: 'He is busy right now.' },
    { w: 'here', ar: 'هنا', pos: 'adverb', ex: 'She is here.' },
    { w: 'at home', ar: 'في البيت', pos: 'phrase', ex: 'I am at home.' },
    { w: 'from', ar: 'من (بلد)', pos: 'preposition', ex: 'I am from Egypt.' },
    { w: 'married', ar: 'متجوز', pos: 'adjective', ex: 'They are married.' },
    { w: 'job', ar: 'شغل / وظيفة', pos: 'noun', ex: 'My job is interesting.' }
  ],
  listen: [
    { t: 'I am not a teacher. I am a software engineer.', q: 'What is the speaker\'s job?', o: ['Teacher', 'Software engineer', 'Student'], a: 1 },
    { t: 'Is she at home? No, she is at work.', q: 'Where is she?', o: ['At home', 'At work', 'At school'], a: 1 },
    { t: 'We are from Egypt. We are not from Saudi Arabia.', q: 'Where are they from?', o: ['Saudi Arabia', 'Egypt', 'Jordan'], a: 1 },
    { t: 'Are you ready? Yes, I am ready.', q: 'Is the person ready?', o: ['Yes', 'No', 'Not sure'], a: 0 }
  ],
  read: {
    title: 'Two colleagues',
    text: 'Karim and Iman are colleagues at a small company in Cairo. Karim is a developer and Iman is a designer. They are not in the same team, but they are friends. Karim is from Alexandria and Iman is from Giza. Today they are very busy because a big project is late. Karim says, "Are you ready for the meeting?" Iman says, "No, I am not ready. I am tired." Karim says, "Do not worry. We are a good team."',
    qs: [
      { q: 'What is Iman\'s job?', o: ['Designer', 'Developer', 'Manager'], a: 0, why: 'Iman is a designer.' },
      { q: 'Where is Karim from?', o: ['Giza', 'Alexandria', 'Cairo'], a: 1, why: 'Karim is from Alexandria.' },
      { q: 'Why are they busy today?', o: ['A big project is late', 'They are new', 'They are travelling'], a: 0, why: 'because a big project is late.' },
      { q: 'Is Iman ready for the meeting?', o: ['Yes, she is', 'No, she is not', 'She is not here'], a: 1, why: 'No, I am not ready. I am tired.' }
    ]
  },
  speak: ['I am a DevOps engineer.', 'I am not tired.', 'Are you ready? Yes, I am.'],
  write: [{
    task: 'اكتب 3 جمل عن نفسك بفعل to be: إنت مين، منين، وحالتك دلوقتي. استخدم جملة منفية واحدة على الأقل.',
    must: ['i am'], minWords: 10,
    sample: 'I am Zeyad. I am from Egypt. I am not tired today.'
  }],
  dictate: ['I am a software engineer.', 'She is not at home.', 'Are you ready?'],
  recall: [
    { ar: 'أنا مش تعبان.', en: 'I am not tired.' },
    { ar: 'هو مشغول دلوقتي.', en: 'He is busy right now.' },
    { ar: 'إنت جاهز للاجتماع؟', en: 'Are you ready for the meeting?' }
  ]
});

window.LESSONS.push({
  id: 'a1-03', level: 'A1', unit: 'u1',
  title: 'Subject pronouns and possessive adjectives',
  titleAr: 'الضمائر وصفات الملكية: I/my, he/his',
  goalAr: 'تفرّق بين I و my، و he و his، وتتكلم عن حاجاتك وحاجات الناس من غير ما تكرر الأسماء.',
  explain: [
    'الضمير بيقف مكان الاسم: <b>Zeyad is a developer. He is a developer.</b> الضمائر: <b>I, you, he, she, it, we, they</b>. <b>it</b> للحاجات والحيوانات، <b>they</b> للجمع.',
    'صفة الملكية بتقف قبل الاسم وبتقول لمين الحاجة: <b>my, your, his, her, its, our, their</b>. <b>my laptop</b> = اللابتوب بتاعي، <b>her team</b> = الفريق بتاعها.',
    'الغلطة الأشهر: خلط <b>he</b> مع <b>his</b>، و<b>she</b> مع <b>her</b>. <b>He</b> لوحده فاعل، <b>his</b> لازم بعدها اسم: <b>He is my manager. His name is Adel.</b>',
    'خد بالك من <b>its</b> و<b>it\'s</b>: <b>its</b> = ملكية (its color)، و<b>it\'s</b> = it is. الحاجة الوحيدة اللي بتاخد apostrophe هي الاختصار.'
  ],
  grammar: [
    { p: 'ضمير الفاعل ← صفة الملكية', f: 'I→my · you→your · he→his · she→her · it→its · we→our · they→their', ex: ['She is my sister. Her name is Mona.', 'We love our work.', 'They changed their plan.'] }
  ],
  vocab: [
    { w: 'manager', ar: 'مدير', pos: 'noun', ex: 'His manager is very helpful.' },
    { w: 'team', ar: 'فريق', pos: 'noun', ex: 'Our team has five people.' },
    { w: 'sister', ar: 'أخت', pos: 'noun', ex: 'Her sister lives in Cairo.' },
    { w: 'laptop', ar: 'لابتوب', pos: 'noun', ex: 'My laptop is new.' },
    { w: 'office', ar: 'مكتب', pos: 'noun', ex: 'Their office is in Sheikh Zayed.' },
    { w: 'friend', ar: 'صاحب', pos: 'noun', ex: 'He is my best friend.' },
    { w: 'car', ar: 'عربية', pos: 'noun', ex: 'Its color is white.' },
    { w: 'company', ar: 'شركة', pos: 'noun', ex: 'Our company is small.' },
    { w: 'brother', ar: 'أخ', pos: 'noun', ex: 'My brother is a doctor.' },
    { w: 'project', ar: 'مشروع', pos: 'noun', ex: 'Their project is late.' }
  ],
  listen: [
    { t: 'This is my sister. Her name is Mona.', q: 'Whose name is Mona?', o: ['The speaker', 'Her sister', 'Her friend'], a: 1 },
    { t: 'He is my manager. His name is Adel.', q: 'What is the manager\'s name?', o: ['Adel', 'Mona', 'Karim'], a: 0 },
    { t: 'Our team is small, but their team is big.', q: 'Which team is big?', o: ['Our team', 'Their team', 'Both'], a: 1 },
    { t: 'I cannot find my phone. Is it your phone?', q: 'What is the speaker looking for?', o: ['A laptop', 'A phone', 'A car'], a: 1 }
  ],
  read: {
    title: 'Our small team',
    text: 'My name is Hana. I work in a small office in Giza with three colleagues. My desk is near the window. My laptop is old, but it works well. My colleague Tarek is a developer. His desk is full of papers, and his coffee is always cold. Our manager is Mrs. Salma. Her office is at the end of the corridor. She is strict, but her team loves her. Every Monday we have a short meeting. We talk about our project and our problems.',
    qs: [
      { q: 'Where does Hana work?', o: ['In a big office in Cairo', 'In a small office in Giza', 'At home'], a: 1, why: 'I work in a small office in Giza.' },
      { q: 'Whose desk is full of papers?', o: ['Hana\'s', 'Tarek\'s', 'Salma\'s'], a: 1, why: 'My colleague Tarek... His desk is full of papers.' },
      { q: 'Where is the manager\'s office?', o: ['Near the window', 'At the end of the corridor', 'Next to Tarek'], a: 1, why: 'Her office is at the end of the corridor.' },
      { q: 'When do they have a meeting?', o: ['Every Monday', 'Every Friday', 'Every day'], a: 0, why: 'Every Monday we have a short meeting.' }
    ]
  },
  speak: ['My name is Zeyad, and this is my team.', 'Her office is at the end of the corridor.', 'Their project is late.'],
  write: [{
    task: 'اكتب 3 جمل عن شغلك: استخدم my و his/her مرة على الأقل، ومتكررش نفس الاسم في كل جملة.',
    must: ['my'], minWords: 10,
    sample: 'My office is in Giza. My manager is Ahmed, and his team is small. I like my work.'
  }],
  dictate: ['Her name is Mona.', 'My laptop is new.', 'Their office is in Giza.'],
  recall: [
    { ar: 'ده مديري. اسمه عادل.', en: 'He is my manager. His name is Adel.' },
    { ar: 'فريقنا صغير، بس فريقهم كبير.', en: 'Our team is small, but their team is big.' },
    { ar: 'مكتبها في آخر الكوريدور.', en: 'Her office is at the end of the corridor.' }
  ]
});

window.LESSONS.push({
  id: 'a1-04', level: 'A1', unit: 'u1',
  title: 'Numbers, days and telling the time',
  titleAr: 'الأرقام والأيام والوقت',
  goalAr: 'تقدر تقول السعر والوقت والتاريخ، وتسأل عنهم، وتفهم حد بيقولك ميعاد.',
  explain: [
    'الأرقام من 1 لـ 12: one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve. وبعد كده thirteen لـ nineteen، والعشرات twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety.',
    'الأرقام الكبيرة بتتقري بسيط: <b>250</b> = two hundred and fifty. <b>1,500</b> = one thousand five hundred. في الأسعار بنقول <b>fifty pounds</b> أو <b>50 EGP</b>.',
    'الوقت ليه طريقتين: الرقمية <b>It\'s nine thirty.</b> والكلاسيكية <b>It\'s half past nine.</b> القاعدة: <b>o\'clock</b> للساعة بالظبط، <b>past</b> بعد الساعة (quarter past nine = 9:15)، و<b>to</b> قبل الساعة (quarter to ten = 9:45).',
    'أيام الأسبوع: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. بنقول <b>on Monday</b> لليوم، <b>at 9 o\'clock</b> للساعة، <b>in the morning</b> للفترة. وفي السؤال: <b>What time is it?</b> و<b>What day is it?</b>'
  ],
  grammar: [
    { p: 'حروف الجر مع الوقت', f: 'at + ساعة · on + يوم · in + شهر / سنة / فترة', ex: ['The meeting is at 9 o\'clock.', 'We work on Sunday.', 'I study in the evening.'] }
  ],
  vocab: [
    { w: 'o\'clock', ar: 'بالظبط (الساعة)', pos: 'adverb', ex: 'The meeting starts at nine o\'clock.' },
    { w: 'half past', ar: 'والنص', pos: 'phrase', ex: 'It is half past eight.' },
    { w: 'quarter past', ar: 'والربع', pos: 'phrase', ex: 'It is quarter past ten.' },
    { w: 'quarter to', ar: 'إلا ربع', pos: 'phrase', ex: 'It is quarter to nine.' },
    { w: 'morning', ar: 'صباح', pos: 'noun', ex: 'I study in the morning.' },
    { w: 'evening', ar: 'مساء', pos: 'noun', ex: 'We meet in the evening.' },
    { w: 'weekend', ar: 'آخر الأسبوع', pos: 'noun', ex: 'The weekend starts on Friday here.' },
    { w: 'price', ar: 'سعر', pos: 'noun', ex: 'What is the price of this book?' },
    { w: 'hundred', ar: 'مائة', pos: 'number', ex: 'It costs two hundred pounds.' },
    { w: 'early', ar: 'بدري', pos: 'adverb', ex: 'I arrive early every day.' },
    { w: 'late', ar: 'متأخر', pos: 'adverb', ex: 'The bus is late.' }
  ],
  listen: [
    { t: 'The meeting is at half past nine.', q: 'What time is the meeting?', o: ['9:30', '9:00', '10:30'], a: 0 },
    { t: 'It costs two hundred and fifty pounds.', q: 'How much does it cost?', o: ['215', '250', '205'], a: 1 },
    { t: 'I work from Sunday to Thursday.', q: 'Which days does the speaker work?', o: ['Sunday to Thursday', 'Monday to Friday', 'Every day'], a: 0 },
    { t: 'The train leaves at quarter to seven.', q: 'What time does the train leave?', o: ['6:45', '7:15', '7:45'], a: 0 }
  ],
  read: {
    title: 'A busy Tuesday',
    text: 'Youssef starts work at nine o\'clock every day. On Tuesday he has a meeting at half past ten. The meeting takes one hour. At twelve o\'clock he has lunch with his team. The restaurant is near the office, and lunch costs one hundred and twenty pounds. In the afternoon he writes a report. He finishes at six o\'clock, but on Thursday he finishes early, at half past three. On the weekend he does not work.',
    qs: [
      { q: 'When is Youssef\'s meeting?', o: ['At 9:00', 'At 10:30', 'At 12:00'], a: 1, why: 'he has a meeting at half past ten.' },
      { q: 'How long is the meeting?', o: ['One hour', 'Half an hour', 'Two hours'], a: 0, why: 'The meeting takes one hour.' },
      { q: 'How much is lunch?', o: ['120 pounds', '100 pounds', '250 pounds'], a: 0, why: 'lunch costs one hundred and twenty pounds.' },
      { q: 'When does he finish early?', o: ['On Tuesday', 'On Thursday', 'On the weekend'], a: 1, why: 'on Thursday he finishes early.' }
    ]
  },
  speak: ['The meeting starts at half past nine.', 'It costs two hundred and fifty pounds.', 'I work from Sunday to Thursday.'],
  write: [{
    task: 'اكتب 3 جمل عن يومك: الساعة اللي بتبدأ فيها، ميعاد مهم، والساعة اللي بتخلص فيها. استخدم at و on.',
    must: ['at'], minWords: 10,
    sample: 'I start work at nine o\'clock. On Sunday I have a meeting at half past ten. I finish at six o\'clock.'
  }],
  dictate: ['The meeting is at half past nine.', 'It costs two hundred pounds.', 'I work from Sunday to Thursday.'],
  recall: [
    { ar: 'الاجتماع الساعة تسعة والنص.', en: 'The meeting is at half past nine.' },
    { ar: 'بكام الكتاب ده؟', en: 'How much is this book?' },
    { ar: 'بشتغل من الحد للخميس.', en: 'I work from Sunday to Thursday.' }
  ]
});

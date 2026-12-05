/* A1 · الوحدة 2 — الحياة اليومية (دروس 5-8) */
window.LESSONS = window.LESSONS || [];

window.LESSONS.push({
  id: 'a1-05', level: 'A1', unit: 'u2',
  title: 'Present simple: daily routine',
  titleAr: 'المضارع البسيط: يومك',
  goalAr: 'تحكي عن يومك وعاداتك بجمل صح، وتعرف امتى تحط s على الفعل.',
  explain: [
    'المضارع البسيط للحاجات المتكررة: <b>I work every day.</b> · <b>She drinks coffee in the morning.</b> مش للحاجة اللي بتحصل دلوقتي (دي ليها درس تاني).',
    'القاعدة الأساسية: مع <b>I / you / we / they</b> الفعل زي ما هو. مع <b>he / she / it</b> بنضيف <b>s</b>: <b>he works</b> · <b>she goes</b> · <b>it costs</b>. دي أهم حاجة في الدرس، والناس بتنساها أكتر من أي حاجة.',
    'إضافة الـ s ليها تفاصيل: <b>go → goes</b> · <b>watch → watches</b> · <b>study → studies</b> (لأن قبلها ساكن) · <b>have → has</b>. أي فعل تاني بياخد s عادية.',
    'كلمات بتوريك إن الجملة مضارع بسيط: <b>every day, usually, often, sometimes, never, always</b>. ومكانها قبل الفعل: <b>I usually start at nine.</b>'
  ],
  grammar: [
    { p: 'المضارع البسيط', f: 'I / you / we / they + فعل  |  he / she / it + فعل + s', ex: ['I start work at nine.', 'He starts work at nine.', 'She studies English every day.', 'They have lunch at two.'] }
  ],
  vocab: [
    { w: 'wake up', ar: 'يصحى', pos: 'verb', ex: 'I wake up at seven.' },
    { w: 'start', ar: 'يبدأ', pos: 'verb', ex: 'He starts work at nine.' },
    { w: 'finish', ar: 'يخلّص', pos: 'verb', ex: 'She finishes at six.' },
    { w: 'usually', ar: 'عادةً', pos: 'adverb', ex: 'I usually walk to the office.' },
    { w: 'always', ar: 'دايماً', pos: 'adverb', ex: 'He always drinks coffee.' },
    { w: 'never', ar: 'أبداً', pos: 'adverb', ex: 'I never work on Friday.' },
    { w: 'breakfast', ar: 'فطار', pos: 'noun', ex: 'She has breakfast at eight.' },
    { w: 'routine', ar: 'روتين', pos: 'noun', ex: 'My routine is simple.' },
    { w: 'study', ar: 'يدرس', pos: 'verb', ex: 'I study English every evening.' },
    { w: 'commute', ar: 'الذهاب والعودة للشغل', pos: 'noun', ex: 'My commute is thirty minutes.' }
  ],
  listen: [
    { t: 'I wake up at seven and I start work at nine.', q: 'When does the speaker start work?', o: ['At seven', 'At nine', 'At ten'], a: 1 },
    { t: 'She usually has breakfast at home.', q: 'Where does she have breakfast?', o: ['At home', 'At work', 'In a cafe'], a: 0 },
    { t: 'He never works on Friday.', q: 'Does he work on Friday?', o: ['Yes, he does', 'No, he does not', 'Sometimes'], a: 1 },
    { t: 'My brother studies English every evening.', q: 'When does he study?', o: ['Every morning', 'Every evening', 'Every weekend'], a: 1 }
  ],
  read: {
    title: 'My day',
    text: 'My name is Ahmed. I am a network engineer. I wake up at six thirty every day. I have breakfast with my family, and I leave home at seven forty-five. My commute is about forty minutes. I start work at eight thirty. I usually check my email first, then I work on my tasks. At one o\'clock I have lunch with my team. I finish at five, but on Sunday I finish late, at seven. In the evening I study English for thirty minutes. I never study after eleven because I am tired.',
    qs: [
      { q: 'What is Ahmed\'s job?', o: ['Network engineer', 'English teacher', 'Designer'], a: 0, why: 'I am a network engineer.' },
      { q: 'How long is his commute?', o: ['About 15 minutes', 'About 40 minutes', 'About an hour'], a: 1, why: 'My commute is about forty minutes.' },
      { q: 'What does he do first at work?', o: ['He checks his email', 'He has lunch', 'He studies'], a: 0, why: 'I usually check my email first.' },
      { q: 'Why does he never study after eleven?', o: ['He has no time', 'He is tired', 'He works late'], a: 1, why: 'because I am tired.' }
    ]
  },
  speak: ['I wake up at seven o\'clock.', 'She usually has breakfast at home.', 'He never works on Friday.'],
  write: [{
    task: 'اكتب 4 جمل عن روتينك اليومي: بتصحى امتى، بتبدأ شغل امتى، بتعمل إيه في النص، وبتخلص امتى. استخدم usually أو never في جملة.',
    must: ['i'], minWords: 14,
    sample: 'I wake up at seven. I start work at nine. I usually have lunch at one. I never work on Friday.'
  }],
  dictate: ['I wake up at seven o\'clock.', 'She studies English every evening.', 'He never works on Friday.'],
  recall: [
    { ar: 'بصحى الساعة سبعة.', en: 'I wake up at seven.' },
    { ar: 'هي بتدرس إنجليزي كل مسا.', en: 'She studies English every evening.' },
    { ar: 'هو مبشتغلش يوم الجمعة أبداً.', en: 'He never works on Friday.' }
  ]
});

window.LESSONS.push({
  id: 'a1-06', level: 'A1', unit: 'u2',
  title: 'Present simple: questions and negatives',
  titleAr: 'المضارع البسيط: السؤال والنفي (do / does)',
  goalAr: 'تسأل حد عن شغله وعاداته، وتنفي جملة من غير ما تبوّظ الفعل.',
  explain: [
    'عشان تسأل في المضارع البسيط بتحتاج مساعد: <b>do</b> مع I/you/we/they، و<b>does</b> مع he/she/it. السؤال: <b>Do you work here?</b> · <b>Does she live in Cairo?</b>',
    'أهم نقطة: لما <b>does</b> تيجي، الفعل بيرجع من غير s. <b>Does she work here?</b> صح، و<b>Does she works here?</b> غلط. الـ s اتنقلت للـ does، مش بتتكرر.',
    'النفي: <b>don\'t / doesn\'t</b> + الفعل الأساسي. <b>I don\'t work on Friday.</b> · <b>He doesn\'t work on Friday.</b> ونفس الحكاية، الفعل من غير s.',
    'الرد القصير: <b>Yes, I do. / No, I don\'t.</b> · <b>Yes, she does. / No, she doesn\'t.</b> ومتنساش إن السؤال بـ do مش بـ are: <b>Do you have a car?</b> مش <b>Are you have a car?</b>'
  ],
  grammar: [
    { p: 'السؤال والنفي', f: 'Do/Does + S + فعل؟ | S + don\'t/doesn\'t + فعل', ex: ['Do you live in Giza?', 'Does he speak English?', 'She doesn\'t work on Friday.'] }
  ],
  vocab: [
    { w: 'live', ar: 'يسكن', pos: 'verb', ex: 'I live in Sheikh Zayed.' },
    { w: 'work', ar: 'يشتغل', pos: 'verb', ex: 'He works in an office.' },
    { w: 'speak', ar: 'يتكلم', pos: 'verb', ex: 'Do you speak English?' },
    { w: 'need', ar: 'يحتاج', pos: 'verb', ex: 'I need more practice.' },
    { w: 'want', ar: 'عايز', pos: 'verb', ex: 'Does she want coffee?' },
    { w: 'know', ar: 'يعرف', pos: 'verb', ex: 'I don\'t know the answer.' },
    { w: 'understand', ar: 'يفهم', pos: 'verb', ex: 'Do you understand the question?' },
    { w: 'often', ar: 'كتير / غالباً', pos: 'adverb', ex: 'I often work from home.' },
    { w: 'because', ar: 'لأن', pos: 'conjunction', ex: 'I study because I need it for work.' },
    { w: 'free time', ar: 'وقت فاضي', pos: 'noun', ex: 'I have no free time on Sunday.' }
  ],
  listen: [
    { t: 'Do you live in Cairo? No, I live in Giza.', q: 'Where does the person live?', o: ['Cairo', 'Giza', 'Alexandria'], a: 1 },
    { t: 'Does she work from home? Yes, she does.', q: 'Does she work from home?', o: ['Yes', 'No', 'Sometimes'], a: 0 },
    { t: 'I do not understand this question.', q: 'What is the problem?', o: ['The question is long', 'The speaker does not understand', 'The speaker is late'], a: 1 },
    { t: 'He does not speak English at work.', q: 'Does he speak English at work?', o: ['Yes', 'No', 'Only in meetings'], a: 1 }
  ],
  read: {
    title: 'A quick interview',
    text: 'Mona is a recruiter. Today she calls a candidate, Hany. She asks, "Do you live in Cairo?" He says, "No, I live in Giza, but my commute is only thirty minutes." She asks, "Do you speak English?" He says, "Yes, I do. I use English every day at work." She asks, "Does your current job need travel?" He says, "No, it doesn\'t. I work from the office." At the end she says, "Thank you. We will call you on Thursday."',
    qs: [
      { q: 'What is Mona\'s job?', o: ['Recruiter', 'Manager', 'Teacher'], a: 0, why: 'Mona is a recruiter.' },
      { q: 'Where does Hany live?', o: ['Cairo', 'Giza', 'Alexandria'], a: 1, why: 'No, I live in Giza.' },
      { q: 'Does Hany speak English?', o: ['Yes, he does', 'No, he doesn\'t', 'Only a little'], a: 0, why: 'Yes, I do. I use English every day at work.' },
      { q: 'When will they call him?', o: ['On Thursday', 'On Tuesday', 'Today'], a: 0, why: 'We will call you on Thursday.' }
    ]
  },
  speak: ['Do you live in Cairo?', 'I don\'t understand this question.', 'Does she work from home?'],
  write: [{
    task: 'اكتب سؤالين عن حد تعرفه (بـ Do أو Does) وجملتين نفي عن نفسك.',
    must: ['do', 'not'], minWords: 12,
    sample: 'Do you work on Friday? Does your team use English? I do not work on Friday. I do not like coffee.'
  }],
  dictate: ['Do you live in Cairo?', 'She does not work on Friday.', 'I do not understand.'],
  recall: [
    { ar: 'إنت ساكن في القاهرة؟', en: 'Do you live in Cairo?' },
    { ar: 'هي مش بتشتغل يوم الجمعة.', en: 'She does not work on Friday.' },
    { ar: 'أنا مش فاهم السؤال ده.', en: 'I do not understand this question.' }
  ]
});

window.LESSONS.push({
  id: 'a1-07', level: 'A1', unit: 'u2',
  title: 'Family, have/has and describing people',
  titleAr: 'الأسرة، have/has، ووصف الناس',
  goalAr: 'تعرف نفسك وأسرتك، وتوصف حد بشكله وشخصيته بكلمات بسيطة.',
  explain: [
    '<b>have</b> مع I/you/we/they، و<b>has</b> مع he/she/it: <b>I have two brothers.</b> · <b>She has a small family.</b> النفي والسؤال بـ <b>don\'t have / does ... have</b>: <b>He doesn\'t have a car.</b> · <b>Does she have children?</b>',
    'الوصف بيبدأ من فعل to be + صفة: <b>My brother is tall.</b> · <b>She is very kind.</b> الصفة بتقف قبل الاسم أو بعد to be، ومبتاخدش s في الجمع: <b>They are tall</b> مش talls.',
    'كلمات العيلة: <b>mother, father, parents, brother, sister, son, daughter, wife, husband, cousin, uncle, aunt</b>. وبنقول <b>my older brother</b> للأخ الكبير و<b>my younger sister</b> للأخت الصغيرة.',
    'عشان تسأل عن الشكل: <b>What does he look like?</b> (شكله إيه) و<b>What is he like?</b> (شخصيته إيه). السؤالين قريبين في العربي وبعيدين في الإنجليزي، وخد بالك من الفرق.'
  ],
  grammar: [
    { p: 'have / has', f: 'I/you/we/they + have · he/she/it + has', ex: ['I have one sister.', 'He has two children.', 'Do you have a brother?'] },
    { p: 'الوصف', f: 'to be + صفة', ex: ['My father is quiet.', 'They are very friendly.'] }
  ],
  vocab: [
    { w: 'parents', ar: 'الوالدين', pos: 'noun', ex: 'My parents live in Giza.' },
    { w: 'brother', ar: 'أخ', pos: 'noun', ex: 'I have one brother.' },
    { w: 'sister', ar: 'أخت', pos: 'noun', ex: 'She has two sisters.' },
    { w: 'children', ar: 'أطفال', pos: 'noun', ex: 'They have three children.' },
    { w: 'kind', ar: 'طيب', pos: 'adjective', ex: 'My manager is kind.' },
    { w: 'tall', ar: 'طويل', pos: 'adjective', ex: 'My brother is tall.' },
    { w: 'quiet', ar: 'هادي', pos: 'adjective', ex: 'My father is a quiet man.' },
    { w: 'funny', ar: 'مضحك / لطيف', pos: 'adjective', ex: 'My cousin is very funny.' },
    { w: 'look like', ar: 'شكله زي', pos: 'phrase', ex: 'He looks like his father.' },
    { w: 'hard-working', ar: 'مجتهد', pos: 'adjective', ex: 'She is hard-working.' }
  ],
  listen: [
    { t: 'I have two brothers and one sister.', q: 'How many brothers does the speaker have?', o: ['One', 'Two', 'Three'], a: 1 },
    { t: 'My sister is tall and very funny.', q: 'How is the sister?', o: ['Tall and funny', 'Quiet and short', 'Kind but strict'], a: 0 },
    { t: 'He does not have children.', q: 'Does he have children?', o: ['Yes', 'No', 'Two'], a: 1 },
    { t: 'My parents live in Alexandria.', q: 'Where do the parents live?', o: ['Giza', 'Cairo', 'Alexandria'], a: 2 }
  ],
  read: {
    title: 'My family',
    text: 'I have a small family. My father is a retired teacher. He is quiet and very kind. My mother works in a hospital. She is hard-working and she never stops. I have one older brother, Karim. He is tall and funny, and he looks like my father. He has two children, a son and a daughter. My sister is younger than me. She is a student, and she is very loud! We are not a big family, but we are close.',
    qs: [
      { q: 'What was the father\'s job?', o: ['Teacher', 'Doctor', 'Engineer'], a: 0, why: 'My father is a retired teacher.' },
      { q: 'Who does Karim look like?', o: ['His mother', 'His father', 'His sister'], a: 1, why: 'he looks like my father.' },
      { q: 'How many children does Karim have?', o: ['One', 'Two', 'Three'], a: 1, why: 'He has two children, a son and a daughter.' },
      { q: 'How is the sister described?', o: ['Quiet', 'Loud', 'Hard-working'], a: 1, why: 'she is very loud!' }
    ]
  },
  speak: ['I have one brother and one sister.', 'My father is quiet and kind.', 'What does he look like?'],
  write: [{
    task: 'اكتب 4 جمل عن أسرتك: عدد الأخوات/الإخوة، شغل حد فيهم، ووصف واحد بشكله وشخصيته.',
    must: ['have', 'is'], minWords: 14,
    sample: 'I have one brother and one sister. My brother is tall and funny. My sister is a student. She is very kind.'
  }],
  dictate: ['I have two brothers.', 'My sister is tall and funny.', 'He does not have children.'],
  recall: [
    { ar: 'عندي أخ واحد وأخت واحدة.', en: 'I have one brother and one sister.' },
    { ar: 'أبويا هادي وطيب.', en: 'My father is quiet and kind.' },
    { ar: 'هو شكله زي أبوه.', en: 'He looks like his father.' }
  ]
});

window.LESSONS.push({
  id: 'a1-08', level: 'A1', unit: 'u2',
  title: 'There is / there are and prepositions of place',
  titleAr: 'There is / there are وحروف المكان',
  goalAr: 'توصف مكان أو بيت فيه إيه وفين، وتفهم وصف مكان مكتوب.',
  explain: [
    '<b>There is</b> للمفرد و<b>There are</b> للجمع: <b>There is a laptop on the desk.</b> · <b>There are two chairs in the room.</b> الفكرة إنك بتقول "فيه" من غير ما تحدد مين بالظبط.',
    'النفي: <b>There isn\'t a lift in the building.</b> · <b>There aren\'t any windows here.</b> والسؤال: <b>Is there a bank near here?</b> · <b>Are there any shops?</b>',
    'حروف المكان: <b>in</b> جوه، <b>on</b> على، <b>under</b> تحت، <b>next to</b> جنب، <b>between</b> بين، <b>behind</b> ورا، <b>in front of</b> قدام، <b>near</b> قريب من، <b>opposite</b> قبالة.',
    'خد بالك: <b>in the desk</b> غلط لو قصدك على المكتب، لأن in = جوه الدرج. <b>on the desk</b> = على سطح المكتب. الحروف دي بتفرق في المعنى مش في الشكل.'
  ],
  grammar: [
    { p: 'There is / There are', f: 'There is + مفرد | There are + جمع', ex: ['There is a bank next to the office.', 'There are three people in the room.', 'Is there a lift?'] }
  ],
  vocab: [
    { w: 'desk', ar: 'مكتب (ترابيزة)', pos: 'noun', ex: 'There is a laptop on the desk.' },
    { w: 'chair', ar: 'كرسي', pos: 'noun', ex: 'There are two chairs.' },
    { w: 'next to', ar: 'جنب', pos: 'preposition', ex: 'The bank is next to the office.' },
    { w: 'between', ar: 'بين', pos: 'preposition', ex: 'The shop is between the bank and the cafe.' },
    { w: 'behind', ar: 'ورا', pos: 'preposition', ex: 'The car is behind the building.' },
    { w: 'opposite', ar: 'قبالة', pos: 'preposition', ex: 'The pharmacy is opposite the school.' },
    { w: 'lift', ar: 'أسانسير', pos: 'noun', ex: 'There is no lift in this building.' },
    { w: 'floor', ar: 'دور / أرضية', pos: 'noun', ex: 'My office is on the third floor.' },
    { w: 'building', ar: 'مبنى', pos: 'noun', ex: 'The building is very old.' },
    { w: 'near', ar: 'قريب من', pos: 'preposition', ex: 'Is there a bank near here?' }
  ],
  listen: [
    { t: 'There is a bank next to the office.', q: 'Where is the bank?', o: ['Next to the office', 'Behind the office', 'Opposite the office'], a: 0 },
    { t: 'There are three chairs in the room.', q: 'How many chairs are there?', o: ['Two', 'Three', 'Four'], a: 1 },
    { t: 'Is there a lift in the building? No, there is not.', q: 'Is there a lift?', o: ['Yes', 'No', 'On the third floor'], a: 1 },
    { t: 'The pharmacy is opposite the school.', q: 'Where is the pharmacy?', o: ['Behind the school', 'Opposite the school', 'Inside the school'], a: 1 }
  ],
  read: {
    title: 'The new office',
    text: 'Our new office is on the fifth floor of a tall building in Sheikh Zayed. There is a small kitchen next to the meeting room. There are eight desks in the main room, but there isn\'t a desk for the manager because he works from home. There is a big window behind my desk, and there are two plants in front of it. There isn\'t a lift in the building, so I walk up every morning. Opposite the building there is a small cafe, and there are three restaurants near it.',
    qs: [
      { q: 'Which floor is the office on?', o: ['Third', 'Fifth', 'Eighth'], a: 1, why: 'on the fifth floor.' },
      { q: 'Where is the kitchen?', o: ['Next to the meeting room', 'Behind the window', 'On the ground floor'], a: 0, why: 'There is a small kitchen next to the meeting room.' },
      { q: 'Why isn\'t there a desk for the manager?', o: ['He works from home', 'He is new', 'The room is small'], a: 0, why: 'because he works from home.' },
      { q: 'How does the writer go up?', o: ['By lift', 'By stairs', 'By escalator'], a: 1, why: 'There isn\'t a lift, so I walk up every morning.' }
    ]
  },
  speak: ['There is a bank next to the office.', 'Is there a lift in the building?', 'My office is on the third floor.'],
  write: [{
    task: 'اوصف المكان اللي بتشتغل فيه في 4 جمل: فيه إيه، فين الحاجات، وفيه إيه مش موجود.',
    must: ['there is'], minWords: 14,
    sample: 'There is a big room in my office. There are six desks. There is a kitchen next to the room. There is not a lift in the building.'
  }],
  dictate: ['There is a bank next to the office.', 'There are three chairs in the room.', 'My office is on the third floor.'],
  recall: [
    { ar: 'فيه بنك جنب المكتب.', en: 'There is a bank next to the office.' },
    { ar: 'مفيش أسانسير في المبنى.', en: 'There is no lift in the building.' },
    { ar: 'مكتبي في الدور التالت.', en: 'My office is on the third floor.' }
  ]
});

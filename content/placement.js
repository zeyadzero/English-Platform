/* placement.js — اختبار تحديد المستوى (32 سؤال: 8 A1، 8 A2، 8 B1، 4 B2، 4 C1) */
window.PLACEMENT = {
  intro: 'الاختبار ده 32 سؤال في 12 دقيقة تقريباً. مفيش عقاب، وكل إجابة بتقولنا إنت فين بالظبط عشان نبدأ من المكان الصح. متستخدمش مترجم.',
  items: [
    // ---------- A1 ----------
    { level: 'A1', q: '___ a student.', o: ['I am', 'I is', 'I are'], a: 0, why: 'مع I بنستخدم am.' },
    { level: 'A1', q: 'She ___ from Egypt.', o: ['are', 'is', 'am'], a: 1, why: 'مع she بنستخدم is.' },
    { level: 'A1', q: '___ you like coffee?', o: ['Are', 'Do', 'Is'], a: 1, why: 'السؤال في المضارع البسيط بـ Do.' },
    { level: 'A1', q: 'He ___ work on Friday.', o: ['don\'t', 'doesn\'t', 'isn\'t'], a: 1, why: 'مع he بنستخدم doesn\'t.' },
    { level: 'A1', q: 'There ___ two chairs in the room.', o: ['is', 'are', 'be'], a: 1, why: 'الجمع بياخد are.' },
    { level: 'A1', q: 'Yesterday I ___ to the office.', o: ['go', 'went', 'gone'], a: 1, why: 'ماضي go هو went.' },
    { level: 'A1', q: 'Can you speak ___ ?', o: ['slowly', 'slow', 'slowness'], a: 0, why: 'بنوصف الفعل بحال: slowly.' },
    { level: 'A1', q: 'How ___ is this laptop?', o: ['many', 'much', 'long'], a: 1, why: 'السعر بـ how much.' },
    // ---------- A2 ----------
    { level: 'A2', q: 'I ___ in Giza since 2021.', o: ['live', 'have lived', 'lived'], a: 1, why: 'مع since بنستخدم present perfect.' },
    { level: 'A2', q: 'She is ___ than her brother.', o: ['tall', 'taller', 'tallest'], a: 1, why: 'المقارنة بين اتنين بـ er.' },
    { level: 'A2', q: 'I was working when the phone ___ .', o: ['rings', 'rang', 'ringing'], a: 1, why: 'الحدث القصير في الماضي بـ past simple.' },
    { level: 'A2', q: 'You ___ share your password with anyone.', o: ['should', 'must not', 'do not have to'], a: 1, why: 'المنع بـ must not.' },
    { level: 'A2', q: 'Have you ___ worked with Docker?', o: ['ever', 'never', 'already'], a: 0, why: 'السؤال بـ ever.' },
    { level: 'A2', q: 'If the build ___, check the logs.', o: ['will fail', 'fails', 'failed'], a: 1, why: 'بعد if مبنستخدمش will.' },
    { level: 'A2', q: 'I am ___ the client at four tomorrow.', o: ['meet', 'meeting', 'met'], a: 1, why: 'الترتيب المؤكد بـ present continuous.' },
    { level: 'A2', q: 'Could you please ___ me the report?', o: ['send', 'sending', 'to send'], a: 0, why: 'بعد could you please بنستخدم الفعل الأساسي.' },
    // ---------- B1 ----------
    { level: 'B1', q: 'The new version ___ deployed on Monday.', o: ['was', 'were', 'is being'], a: 0, why: 'المفرد في المبني للمجهول الماضي: was.' },
    { level: 'B1', q: 'If I ___ more time, I would learn German.', o: ['have', 'had', 'will have'], a: 1, why: 'الشرط الثاني بياخد past simple.' },
    { level: 'B1', q: 'The man ___ called you is my manager.', o: ['which', 'who', 'whose'], a: 1, why: 'who للناس.' },
    { level: 'B1', q: 'When I arrived, the meeting ___ .', o: ['started', 'had started', 'has started'], a: 1, why: 'حدث أقدم في الماضي: had started.' },
    { level: 'B1', q: 'He said he ___ busy.', o: ['is', 'was', 'will be'], a: 1, why: 'الكلام غير المباشر بيرجع زمن خطوة.' },
    { level: 'B1', q: 'The lights are off. They ___ be at lunch.', o: ['must', 'can\'t', 'should'], a: 0, why: 'استنتاج قوي من دليل: must.' },
    { level: 'B1', q: 'I enjoy ___ with Linux.', o: ['to work', 'working', 'work'], a: 1, why: 'enjoy + ing.' },
    { level: 'B1', q: '___ it was expensive, we bought it.', o: ['Although', 'However', 'Despite'], a: 0, why: 'although + جملة كاملة.' },
    // ---------- B2 ----------
    { level: 'B2', q: 'If we had tested the backup, we ___ the bug.', o: ['would catch', 'would have caught', 'had caught'], a: 1, why: 'الشرط الثالث: would have + تصريف ثالث.' },
    { level: 'B2', q: 'We ___ the server upgraded by an external company.', o: ['made', 'did', 'had'], a: 2, why: 'have something done: حد تاني عملها ليك.' },
    { level: 'B2', q: 'She suggested ___ the meeting to Thursday.', o: ['to move', 'moving', 'move'], a: 1, why: 'suggest + ing.' },
    { level: 'B2', q: 'Traffic rose sharply ___ 200 ___ 900 visits.', o: ['by... to', 'from... to', 'at... by'], a: 1, why: 'من قيمة لقيمة: from... to.' },
    // ---------- C1 ----------
    { level: 'C1', q: '___ the deadline, we should start immediately.', o: ['Given', 'Given that is', 'Giving'], a: 0, why: 'given + اسم = بالنظر إلى.' },
    { level: 'C1', q: 'He can\'t have received my email — he always replies.', o: ['أكيد وصله', 'مستحيل يكون وصله', 'ممكن يكون وصله'], a: 1, why: 'can\'t have = استنتاج بالنفي عن الماضي.' },
    { level: 'C1', q: '___ did the server crash, but the backup also failed.', o: ['Not only', 'Never', 'Only after'], a: 0, why: 'Not only + قلب + but also.' },
    { level: 'C1', q: 'The documentation is not exactly complete. (التهوين هنا معناه)', o: ['التوثيق مكتمل', 'التوثيق ناقص جداً', 'التوثيق جديد'], a: 1, why: 'not exactly = تهوين، المعنى الحقيقي سلبي.' }
  ],
  // نتيجة: نسبة كل مستوى
  grade: function (answers) {
    var by = { A1: { ok: 0, n: 0 }, A2: { ok: 0, n: 0 }, B1: { ok: 0, n: 0 }, B2: { ok: 0, n: 0 }, C1: { ok: 0, n: 0 } };
    this.items.forEach(function (it, i) {
      by[it.level].n++;
      if (answers[i] === it.a) by[it.level].ok++;
    });
    var total = this.items.length;
    var correct = Object.keys(by).reduce(function (s, k) { return s + by[k].ok; }, 0);
    var pct = correct / total;
    var level = 'A1';
    if (by.C1.ok >= 3 && by.B2.ok >= 3 && by.B1.ok >= 6) level = 'C1';
    else if (by.B2.ok >= 3 && by.B1.ok >= 6) level = 'B2';
    else if (by.B1.ok >= 5 && by.A2.ok >= 6) level = 'B1';
    else if (by.A2.ok >= 5) level = 'A2';
    var startUnit = level === 'C1' ? 'u14' : level === 'B2' ? 'u11' : level === 'B1' ? 'u8' : level === 'A2' ? 'u5' : 'u1';
    return { by: by, correct: correct, total: total, pct: pct, level: level, startUnit: startUnit };
  }
};

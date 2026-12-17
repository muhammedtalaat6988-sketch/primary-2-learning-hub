/* Primary 2 question generator. Runs locally and works offline. */
(function () {
  function shuffle(items) {
    const a = items.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function makeBank() {
    const bank = {};
    const counters = {};
    function add(key, skill, question, answer, wrong, explanation) {
      const options = Array.from(new Set([String(answer), ...wrong.map(String)]));
      let filler = 1;
      while (options.length < 4) {
        const numericAnswer = Number(answer);
        const candidate = Number.isFinite(numericAnswer) ? String(numericAnswer + filler++) : ['اختيار آخر', 'إجابة مختلفة', 'لا شيء مما سبق'][options.length - 1];
        if (!options.includes(candidate)) options.push(candidate);
      }
      const idNo = (counters[key] = (counters[key] || 0) + 1);
      (bank[key] ||= []).push({
        id: 'auto-' + key + '-' + idNo,
        skill, question, options: shuffle(options).slice(0, 4),
        answer: String(answer), explanation
      });
    }

    // Place value: digit value, position, expanded form, ordering and comparison.
    for (let i = 0; i < 90; i++) {
      const n = 100 + ((i * 73 + 41) % 900);
      const h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10;
      const pos = i % 3;
      const digit = [h, t, o][pos];
      const value = [h * 100, t * 10, o][pos];
      const place = ['Hundreds', 'Tens', 'Ones'][pos];
      add('placeValue', 'Place Value',
        'In the number ' + n + ', what is the value of digit ' + digit + '?',
        value, [digit, value + 10, Math.max(0, value - 10)],
        digit + ' is in the ' + place + ' place, so its value is ' + value + '.');
      add('placeValue', 'Number Names',
        'Which digit is in the ' + place + ' place in ' + n + '?',
        digit, [h, t, o].filter((x, j) => j !== pos).concat([9 - digit]),
        'The ' + place + ' digit in ' + n + ' is ' + digit + '.');
      add('placeValue', 'Expanded Form',
        'Choose the expanded form of ' + n + '.',
        h * 100 + ' + ' + t * 10 + ' + ' + o,
        [h * 100 + ' + ' + o + ' + ' + t * 10, t * 100 + ' + ' + h * 10 + ' + ' + o, h * 100 + ' + ' + (t + 1) * 10 + ' + ' + o],
        n + ' = ' + h * 100 + ' + ' + t * 10 + ' + ' + o + '.');
      const other = 100 + ((i * 97 + 233) % 900);
      const sign = n === other ? '=' : n > other ? '>' : '<';
      add('placeValue', 'Comparing Numbers',
        'Choose the correct sign: ' + n + ' ___ ' + other + '.',
        sign, ['<', '>', '='].filter(x => x !== sign).concat(['+']),
        n + ' ' + sign + ' ' + other + '.');
    }

    // Addition/subtraction with and without regrouping, plus short word problems.
    for (let i = 0; i < 120; i++) {
      const a = 120 + ((i * 29 + 67) % 780);
      const b = 10 + ((i * 17 + 23) % Math.min(300, a - 1));
      const isAdd = i % 2 === 0;
      const answer = isAdd ? a + b : a - b;
      const wrong = isAdd
        ? [answer + 10, answer - 10, answer + 1]
        : [answer + 10, Math.max(0, answer - 10), answer + b];
      const story = i % 4 === 0;
      const question = story
        ? (isAdd
          ? 'A library has ' + a + ' storybooks and receives ' + b + ' more. How many storybooks are there now?'
          : 'There are ' + a + ' stickers. ' + b + ' are given away. How many stickers remain?')
        : (i % 3 === 0
          ? 'Find the missing number: ' + a + ' ' + (isAdd ? '+' : '−') + ' ' + b + ' = ?'
          : 'Calculate: ' + a + (isAdd ? ' + ' : ' − ') + b + ' = ?');
      add('addSub', story ? 'Word Problems' : (isAdd ? 'Addition' : 'Subtraction'), question, answer, wrong,
        'The answer is ' + answer + '.');
    }

    // Skip counting and patterns.
    for (let i = 0; i < 80; i++) {
      const step = [2, 5, 10][i % 3];
      const start = step * (3 + Math.floor(i / 3));
      const seq = [0, 1, 2, 3].map(k => start + step * k);
      const kind = i % 3;
      if (kind === 0) {
        add('skipWords', 'Skip Counting',
          'What number comes next? ' + seq.join(', ') + ', ___',
          seq[3] + step, [seq[3] + 1, seq[3] + step * 2, seq[3] - step],
          'We count forward by ' + step + ' each time.');
      } else if (kind === 1) {
        add('skipWords', 'Number Patterns',
          'Complete the pattern: ' + seq[0] + ', ' + seq[1] + ', ___, ' + seq[3] + '.',
          seq[2], [seq[2] + step, seq[2] - step, seq[2] + 1],
          'The pattern increases by ' + step + '.');
      } else {
        const groups = 2 + Math.floor(i / 3), each = step;
        add('skipWords', 'Equal Groups',
          'There are ' + groups + ' bags with ' + each + ' marbles in each bag. How many marbles altogether?',
          groups * each, [groups + each, groups * each + each, Math.max(1, groups * each - each)],
          groups + ' groups of ' + each + ' make ' + groups * each + '.');
      }
    }

    const vocab = [
      ['سعيد','فرحان','حزين'],['جميل','حسن','قبيح'],['قريب','دانٍ','بعيد'],['قوي','شديد','ضعيف'],
      ['نظيف','مرتب','متسخ'],['سريع','عاجل','بطيء'],['كبير','ضخم','صغير'],['شجاع','جريء','جبان'],
      ['الصدق','الأمانة','الكذب'],['الكرم','الجود','البخل'],['الهدوء','السكينة','الضوضاء'],['البداية','المطلع','النهاية'],
      ['مشرق','مضيء','مظلم'],['واسع','فسيح','ضيق'],['نافع','مفيد','ضار'],['متعاون','مساعد','أناني'],
      ['فرح','سرور','حزن'],['علم','معرفة','جهل'],['صديق','رفيق','عدو'],['نشاط','حيوية','كسل']
    ];
    vocab.forEach((v, i) => {
      add('arVocab', 'المعاني',
        'ما معنى كلمة «' + v[0] + '»؟', v[1],
        [v[2], vocab[(i + 3) % vocab.length][1], vocab[(i + 7) % vocab.length][1]],
        'المعنى المناسب لكلمة ' + v[0] + ' هو ' + v[1] + '.');
      add('arVocab', 'المضاد',
        'ما مضاد كلمة «' + v[0] + '»؟', v[2],
        [v[1], vocab[(i + 5) % vocab.length][2], vocab[(i + 9) % vocab.length][2]],
        'مضاد كلمة ' + v[0] + ' هو ' + v[2] + '.');
    });

    const grammar = [
      ['___ تلميذ مجتهد.','أنا',['نحن','هي','هم'],'أنا تلميذ مجتهد.'],
      ['___ نحب وطننا.','نحن',['هو','هي','أنا'],'نحن نحب وطننا.'],
      ['___ زهرة جميلة.','هذه',['هذا','هؤلاء','هو'],'هذه للمفرد المؤنث.'],
      ['___ كتاب مفيد.','هذا',['هذه','هؤلاء','هي'],'هذا للمفرد المذكر.'],
      ['___ يلعب بالكرة.','هو',['هي','نحن','أنا'],'هو ضمير للمذكر.'],
      ['___ تقرأ القصة.','هي',['هو','هم','نحن'],'هي ضمير للمؤنث.'],
      ['الطلاب ___ إلى المدرسة.','يذهبون',['تذهب','يذهب','نذهب'],'الطلاب جمع مذكر.'],
      ['البنت ___ الدرس.','تكتب',['يكتب','يكتبون','نكتب'],'البنت مفرد مؤنث.'],
      ['جمع كلمة «كتاب» هو...','كتب',['كتابان','كاتب','مكتبة'],'جمع كتاب هو كتب.'],
      ['مفرد كلمة «أشجار» هو...','شجرة',['شجرتان','شجرات','أشجار'],'مفرد أشجار هو شجرة.']
    ];
    grammar.forEach((g, j) => add('arGrammar', j < 6 ? 'الضمائر وأسماء الإشارة' : 'المفرد والجمع', g[0], g[1], g[2], g[3]));
    [
      ['___ طبيبة ماهرة.','هي',['هو','نحن','هم'],'هي ضمير للمؤنث.'],
      ['___ تلميذان نشيطان.','هما',['هم','هي','أنا'],'هما للمثنى.'],
      ['___ أصدقاء متعاونون.','هؤلاء',['هذا','هذه','هو'],'هؤلاء اسم إشارة للجمع.'],
      ['مضاد كلمة «نشيط» هو...','كسول',['قوي','سريع','فرحان'],'مضاد نشيط هو كسول.'],
      ['أكمل: أحب ___ المفيد.','الكتاب',['الكتبُ','يكتب','مكتبة'],'الكتاب اسم يناسب الجملة.'],
      ['أي كلمة تدل على فعل؟','يرسم',['رسام','رسمة','ألوان'],'يرسم فعل مضارع.'],
      ['أي كلمة جمع؟','معلمون',['معلم','معلمة','تعليم'],'معلمون جمع.'],
      ['اختر اسم الإشارة للمفرد المؤنث:','هذه',['هذا','هؤلاء','ذلك'],'هذه للمفرد المؤنث.'],
      ['أكمل: نحن ___ إلى المدرسة.','نذهب',['يذهب','تذهب','أذهب'],'نحن نذهب.'],
      ['ما مفرد كلمة «أقلام»؟','قلم',['قلمان','قلمة','قلام'],'مفرد أقلام هو قلم.']
    ].forEach(g => add('arGrammar','قواعد وتراكيب',g[0],g[1],g[2],g[3]));

    const family = [
      ['من يساعد أفراد الأسرة في المنزل؟','جميع أفراد الأسرة',['شخص واحد فقط','الضيوف فقط','لا أحد'],'التعاون يجعل الأسرة سعيدة.'],
      ['ماذا نقول لمن يقدم لنا مساعدة؟','شكرًا لك',['ابتعد','لا يهم','أسرع'],'نشكر من يساعدنا.'],
      ['كيف نحافظ على نظافة المدرسة؟','نضع القمامة في السلة',['نلقيها على الأرض','نكتب على الجدران','نكسر الأدوات'],'نحافظ على المكان نظيفًا.'],
      ['ماذا نفعل عند عبور الطريق؟','نعبر من المكان المخصص وبحذر',['نجري دون انتباه','نلعب في الطريق','نغمض أعيننا'],'يجب اتباع قواعد السلامة.'],
      ['كيف نعامل كبار السن؟','باحترام ومساعدة',['بإزعاج','بتجاهل','بصوت مرتفع'],'احترام الكبير سلوك حسن.'],
      ['ماذا تفعل إذا اختلفت مع صديقك؟','أتحدث معه بهدوء',['أصرخ عليه','أضربه','أقاطعه دائمًا'],'الحوار الهادئ يحل الخلاف.']
    ];
    family.forEach(g => add('discoverFamily', 'Family & Community', g[0], g[1], g[2], g[3]));

    const body = [
      ['ما الغذاء الذي يساعد على بناء الجسم؟','البيض واللبن',['الحلوى فقط','المشروبات الغازية','رقائق البطاطس فقط'],'الغذاء المتوازن يساعد الجسم على النمو.'],
      ['متى يجب غسل اليدين؟','قبل الأكل وبعد استخدام الحمام',['مرة واحدة في الأسبوع','بعد النوم فقط','لا نحتاج إلى غسلهما'],'غسل اليدين يقلل انتقال الجراثيم.'],
      ['ما الذي تحتاجه النباتات لتنمو؟','الماء والضوء والهواء',['الحلوى','البلاستيك','الدخان'],'النبات يحتاج الماء والضوء والهواء.'],
      ['كيف نحافظ على الماء؟','نغلق الصنبور بعد الاستخدام',['نتركه مفتوحًا','نلوثه','نهدره في اللعب'],'ترشيد الماء يحافظ على مورد مهم.'],
      ['أي عادة تحافظ على صحة الأسنان؟','تنظيف الأسنان بانتظام',['تناول الحلوى طوال اليوم','عدم تنظيفها','فتح الأشياء بها'],'تنظيف الأسنان يحافظ عليها.'],
      ['أي مما يلي مصدر للضوء؟','الشمس',['القمر','الحجر','الكتاب'],'الشمس مصدر طبيعي للضوء.']
    ];
    body.forEach(g => add('discoverBody', 'Healthy Body & Nature', g[0], g[1], g[2], g[3]));

    // Fresh mixed exam questions with their own wording and IDs.
    for (let i = 0; i < 45; i++) {
      const a = 100 + ((i * 31 + 77) % 700), b = 10 + ((i * 19 + 13) % 90);
      const answer = i % 2 ? a - b : a + b;
      add('pastMathExam', 'Mixed Math Exam',
        i % 2 ? 'في صندوق ' + a + ' قلمًا، أخذنا منه ' + b + ' أقلام. كم قلمًا بقي؟'
          : 'اشترت المدرسة ' + a + ' كراسة ثم اشترت ' + b + ' أخرى. كم كراسة أصبحت لديها؟',
        answer, [answer + 10, Math.max(0, answer - 10), answer + b],
        'نحسب العملية المطلوبة فنحصل على ' + answer + '.');
    }
    const examArabic = [
      ['اختر الكلمة التي تبدأ بحرف «م»:','مدرسة',['بيت','قلم','شمس'],'مدرسة تبدأ بحرف الميم.'],
      ['اختر الجملة التي تنتهي بعلامة استفهام:','أين تسكن؟',['أنا أحب القراءة.','ما أجمل الربيع!','افتح الكتاب.'],'السؤال ينتهي بعلامة استفهام.'],
      ['اختر الكلمة التي تدل على مكان:','حديقة',['يكتب','جميل','سريع'],'حديقة اسم مكان.'],
      ['ما جمع كلمة «قلم»؟','أقلام',['قلمان','قلمة','قالم'],'جمع قلم هو أقلام.'],
      ['اختر الفعل من الكلمات التالية:','يلعب',['حديقة','جميل','كتاب'],'يلعب فعل.'],
      ['اختر الكلمة الصحيحة إملائيًا:','مدرسة',['مدرصة','مدرسا','مدرست'],'الصواب مدرسة.']
    ];
    examArabic.forEach(g => add('pastArabicExam', 'امتحان عربي متنوع', g[0], g[1], g[2], g[3]));

    return bank;
  }
  window.buildGeneratedQuestionBank = makeBank;
})();
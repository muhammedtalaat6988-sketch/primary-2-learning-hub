/* Curriculum-aligned question extensions for Primary 2 Mathematics.
   The original book questions remain the core pool. This file adds two
   thinking questions and one challenge per chapter; all generation is local/offline. */
(function () {
  function make(id, skill, type, question, answer, wrong, explanation) {
    const options = Array.from(new Set([String(answer), ...wrong.map(String)]));
    let n = 1;
    while (options.length < 4) {
      const candidate = String(Number(answer) + n++);
      if (!options.includes(candidate)) options.push(candidate);
    }
    return { id, skill, question, options: options.slice(0, 4), answer: String(answer),
      explanation, questionType: type };
  }
  function numeric(id, skill, type, question, answer, explanation) {
    const a = Number(answer);
    const wrong = [a + 1, a - 1, a + 10].filter(x => x >= 0 && x !== a);
    while (wrong.length < 3) wrong.push(a + wrong.length + 2);
    return make(id, skill, type, question, answer, wrong, explanation);
  }
  function buildMath(topic) {
    switch (topic) {
      case 'mathChapter1': return [
        make('math1-think-1','Reading Data','thinking','في جدول: قرأ عمر 6 قصص وقرأت دارين 4 قصص. كم قصة قرآها الاثنان معًا؟','10',['2','8','12'],'نجمع 6 + 4 = 10 قصص.'),
        make('math1-think-2','Comparing Data','thinking','في الرسم: التفاح 7 والبرتقال 5. كم يزيد عدد التفاح عن البرتقال؟','2',['1','3','12'],'نطرح 7 − 5 = 2.'),
        make('math1-challenge-1','Data Challenge','challenge','ثلاثة أيام: 3 و5 و4 كتب. إذا قرأنا كتابين إضافيين، فكم يصبح المجموع؟','14',['12','13','15'],'نجمع 3 + 5 + 4 + 2 = 14.')
      ];
      case 'mathChapter2': return [
        numeric('math2-think-1','Addition','thinking','احسب: 38 + 27.','65','نجمع الآحاد 8 + 7 = 15، ثم العشرات مع إعادة التجميع؛ الناتج 65.'),
        numeric('math2-think-2','Addition Word Problem','thinking','مع سلمى 26 ملصقًا، وأعطتها صديقتها 18 ملصقًا. كم أصبح معها؟','44','نجمع 26 + 18 = 44 ملصقًا.'),
        numeric('math2-challenge-1','Addition Challenge','challenge','عدد مكوّن من 3 عشرات و8 آحاد، أضف إليه 27. ما الناتج؟','65','العدد هو 38، و38 + 27 = 65.')
      ];
      case 'mathChapter3': return [
        numeric('math3-think-1','Subtraction','thinking','احسب: 72 − 38.','34','نطرح 38 من 72 مع إعادة التجميع؛ الناتج 34.'),
        numeric('math3-think-2','Subtraction Word Problem','thinking','في المكتبة 63 كتابًا، استعار التلاميذ 27 كتابًا. كم كتابًا بقي؟','36','نحسب 63 − 27 = 36 كتابًا.'),
        numeric('math3-challenge-1','Subtraction Challenge','challenge','ما العدد الذي إذا طرحناه من 80 يكون الناتج 46؟','34','80 − 46 = 34، إذن العدد هو 34.')
      ];
      case 'mathChapter4': return [
        make('math4-think-1','Time','thinking','بدأت الحصة الساعة 9:00 وانتهت الساعة 9:30. كم دقيقة استغرقت؟','30 دقيقة',['15 دقيقة','45 دقيقة','60 دقيقة'],'من التاسعة إلى التاسعة والنصف 30 دقيقة.'),
        make('math4-think-2','Calendar','thinking','اليوم الثلاثاء. ما اليوم الذي يأتي بعد يومين؟','الخميس',['الأربعاء','الجمعة','الأحد'],'بعد الثلاثاء الأربعاء، ثم الخميس.'),
        make('math4-challenge-1','Time Challenge','challenge','بدأت رحلة الساعة 2:00 واستغرقت ساعة واحدة ونصف. متى انتهت؟','3:30',['3:00','4:00','2:30'],'بعد ساعة تصبح 3:00، وبعد نصف ساعة تصبح 3:30.')
      ];
      case 'mathChapter5': return [
        make('math5-think-1','Length','thinking','شريط طوله 45 سم قُص منه 15 سم. كم سم بقي؟','30 سم',['25 سم','35 سم','60 سم'],'نطرح 45 − 15 = 30 سم.'),
        make('math5-think-2','Comparing Length','thinking','قلم طوله 18 سم وآخر 25 سم. كم يزيد طول القلم الثاني؟','7 سم',['6 سم','8 سم','43 سم'],'نحسب 25 − 18 = 7 سم.'),
        make('math5-challenge-1','Length Challenge','challenge','حبل طوله متر واحد. قُص منه 35 سم. كم سنتيمترًا بقي؟','65 سم',['55 سم','75 سم','135 سم'],'المتر 100 سم، و100 − 35 = 65 سم.')
      ];
      case 'mathChapter6': return [
        numeric('math6-think-1','Place Value','thinking','ما العدد المكوّن من 5 مئات و3 عشرات و8 آحاد؟','538','500 + 30 + 8 = 538.'),
        numeric('math6-think-2','Ordering','thinking','رتّب ذهنيًا: 407 و470 و417. ما العدد الأوسط؟','417','الترتيب من الأصغر: 407 ثم 417 ثم 470.'),
        numeric('math6-challenge-1','Number Challenge','challenge','استخدم الأرقام 2 و5 و8 مرة واحدة لتكوين أكبر عدد من ثلاثة أرقام.','852','نضع أكبر رقم في المئات ثم العشرات ثم الآحاد: 852.')
      ];
      case 'mathChapter7': return [
        make('math7-think-1','Capacity','thinking','زجاجة بها 1 لتر، أضفنا إليها 500 مل. كم تصبح السعة؟','1500 مل',['1000 مل','500 مل','2000 مل'],'اللتر 1000 مل، و1000 + 500 = 1500 مل.'),
        make('math7-think-2','Comparing Capacity','thinking','أيّهما أكبر سعة: 750 مل أم 1 لتر؟','1 لتر',['750 مل','متساويان','لا يمكن المقارنة'],'اللتر يساوي 1000 مل، وهو أكبر من 750 مل.'),
        make('math7-challenge-1','Capacity Challenge','challenge','لدينا زجاجتان سعة كل منهما 1 لتر ونصف زجاجة سعتها 500 مل. ما المجموع؟','2500 مل',['1500 مل','2000 مل','3000 مل'],'1000 + 1000 + 500 = 2500 مل.')
      ];
      case 'mathChapter8': return [
        numeric('math8-think-1','Word Problems','thinking','في حديقة 48 زهرة حمراء و36 صفراء. كم زهرة في الحديقة؟','84','نجمع 48 + 36 = 84 زهرة.'),
        numeric('math8-think-2','Choosing Operation','thinking','كان مع عمر 90 جنيهًا، اشترى لعبة بـ35 جنيهًا. كم تبقى؟','55','المتبقي يعني نطرح: 90 − 35 = 55.'),
        numeric('math8-challenge-1','Multi-step Problem','challenge','مع دارين 25 جنيهًا، أعطاها والدها 20 جنيهًا، ثم اشترت شيئًا بـ18 جنيهًا. كم بقي معها؟','27','أولًا 25 + 20 = 45، ثم 45 − 18 = 27.')
      ];
      case 'mathChapter9': return [
        numeric('math9-think-1','Mental Math','thinking','احسب ذهنيًا: 49 + 21.','70','49 + 1 = 50، ثم نضيف 20 فيكون الناتج 70.'),
        numeric('math9-think-2','Near Doubles','thinking','إذا كان 7 + 7 = 14، فكم يساوي 7 + 8؟','15','7 + 8 يزيد واحدًا عن 7 + 7، إذن 15.'),
        numeric('math9-challenge-1','Mental Math Challenge','challenge','أكمل النمط: 12، 17، 22، 27، __.','32','نضيف 5 كل مرة، فالعدد التالي 32.')
      ];
      default: return [];
    }
  }
  function buildDiscover(topic) {
    switch (topic) {
      case 'discoverDailyLife': return [
        make('discover1-think-1','Cooperation','thinking','A classmate has no crayons. What is the best way to cooperate? (زميلك ليس معه ألوان، ماذا تفعل؟)','Share your crayons',['Hide your crayons','Ignore the classmate','Take the classmate’s book'],'Sharing materials is an example of cooperation.'),
        make('discover1-think-2','Problem Solving','thinking','Sara is taking too long to get ready. Which tool can help her manage her time? (ما الأداة التي تساعد سارة على تنظيم وقتها؟)','A timer',['A toy car','A storybook','A paintbrush'],'A timer helps us know how much time has passed.'),
        make('discover1-challenge-1','Good Citizenship','challenge','Your teacher gives you a workbook that belongs to another student. What should you do? (استلمت كراسة تخص تلميذًا آخر، ماذا تفعل؟)','Tell the teacher honestly',['Keep it','Write your name in it','Give it to a friend'],'Honesty means telling the truth and returning what is not yours.')
      ];
      case 'discoverCare': return [
        make('discover2-think-1','Bird Life Cycle','thinking','You see eggs in a nest. What is the next stage in a bird’s life cycle? (ماذا يأتي بعد البيض؟)','Baby birds hatch',['The bird becomes a fish','The nest turns into a tree','The eggs become stones'],'Baby birds hatch from eggs.'),
        make('discover2-think-2','Healthy Choices','thinking','Nour exercises for 30 minutes and jumps rope for 5 more minutes. How long does she exercise? (كم دقيقة تتمرن؟)','35 minutes',['25 minutes','30 minutes','40 minutes'],'30 + 5 = 35 minutes.'),
        make('discover2-challenge-1','Healthy Habits','challenge','A child wants to stay healthy. Which plan is best? (أي خطة تساعد الطفل على الصحة؟)','Exercise, eat balanced food, and sleep well',['Skip meals and stay up late','Eat sweets only','Avoid all movement'],'Exercise, balanced food, and enough sleep support good health.')
      ];
      case 'discoverGrow': return [
        make('discover3-think-1','Jobs','thinking','A visitor asks for places to visit and restaurants in Cairo. Which worker can help? (من يساعد الزائر في الفندق؟)','A hotel concierge',['A farmer','A construction worker','A factory worker'],'A concierge helps hotel guests with information and suggestions.'),
        make('discover3-think-2','Types of Jobs','thinking','A person grows crops and takes care of a garden. Which type of job is this? (ما نوع هذا العمل؟)','Agricultural job',['Industrial job','Commercial job','Tourism job'],'Agricultural jobs are connected with plants, animals, and farming.'),
        make('discover3-challenge-1','STEM Jobs','challenge','A company needs someone to choose computer programs and fix computer problems. Which worker is most suitable? (من الأنسب للعمل؟)','An IT systems engineer',['A shop seller','A hotel cook','A gardener'],'An IT systems engineer works with computer systems and programs.')
      ];
      case 'discoverNightSky': return [
        make('discover4-think-1','Patterns','thinking','Orion rises at 8:36 on Sunday and 8:32 on Monday. If the pattern continues, when will it rise on Tuesday? (ما الوقت المتوقع؟)','8:28 p.m.',['8:34 p.m.','8:32 p.m.','8:40 p.m.'],'The time becomes 4 minutes earlier each night.'),
        make('discover4-think-2','Observation','thinking','Nour sees clouds that look like a cat. What is she doing? (ماذا تفعل نور؟)','Observing shapes in clouds',['Measuring the ocean','Counting planets','Watching a bird nest'],'She is observing and describing the shapes she sees.'),
        make('discover4-challenge-1','Pattern Challenge','challenge','A star appears at 9:00, then 8:56, then 8:52. What is the next time? (أكمل النمط)','8:48',['8:50','8:54','9:04'],'The time gets 4 minutes earlier each time.')
      ];
      case 'discoverHabitat': return [
        make('discover5-think-1','Habitats','thinking','A fish needs a place with water to live. Which habitat is suitable? (أين تعيش السمكة؟)','Ocean',['Desert','Dry city street','Mountain top'],'Fish live in water habitats such as oceans.'),
        make('discover5-think-2','Egyptian Birds','thinking','Which Egyptian bird is also called the Farmer’s Friend? (ما الطائر المعروف بصديق الفلاح؟)','The egret',['The penguin','The ostrich','The parrot'],'The book identifies the egret as the Farmer’s Friend.'),
        make('discover5-challenge-1','Environment Challenge','challenge','A bird lives near a city with trees and buildings. Which answer best describes its habitat? (ما وصف موطنه؟)','A city environment',['An ocean environment','An ice environment','A deep-sea environment'],'Habitats can include cities as well as forests, deserts, and oceans.')
      ];
      case 'discoverMonuments': return [
        make('discover6-think-1','Forms of Water','thinking','An iceberg floats in the ocean. Which form of water is the iceberg? (ما حالة الماء في الجبل الجليدي؟)','Solid',['Liquid','Gas','Steam only'],'Ice is water in its solid form.'),
        make('discover6-think-2','Fresh Water','thinking','The Nile is a source of which kind of water? (ما نوع مياه النيل؟)','Fresh water',['Salt water','Oil','Ice only'],'The book explains that the Nile River is fresh water.'),
        make('discover6-challenge-1','Monuments','challenge','Why might people build a monument or statue? (لماذا يبني الناس نصبًا تذكاريًا؟)','To honor a person or remember a place',['To store drinking water','To grow crops','To measure the weather'],'Monuments can honor important people and places.')
      ];
      default: return [];
    }
  }
  function buildIslamic(topic) {
    switch (topic) {
      case 'islamicTawakkul': return [
        make('islamic1-think-1','العقيدة','thinking','إذا دعا المسلم الله بصوت منخفض، فهل يسمعه الله تعالى؟','نعم، الله السميع يسمعه',['لا يسمعه إلا بصوت عالٍ','يسمعه في المسجد فقط','يسمعه في النهار فقط'],'الله تعالى السميع يسمع جميع الأصوات والدعاء.'),
        make('islamic1-think-2','التوكل','thinking','استعد عمر للامتحان وذاكر جيدًا، ثم دعا الله أن يوفقه. ما الخلق الذي يطبقه؟','التوكل على الله مع الأخذ بالأسباب',['ترك العمل','الاعتماد على الحظ','إهمال المذاكرة'],'التوكل يكون ببذل الجهد والاستعانة بالله.'),
        make('islamic1-challenge-1','العبادات','challenge','سمع أحمد الأذان. أي عبارة تصف وظيفة الأذان كما تعلم؟','نداء للصلاة وإعلام بدخول وقتها',['إعلان انتهاء الصلاة','بديل عن الصلاة','دعاء بعد الطعام'],'الأذان نداء للصلاة، ويبدأ بقول الله أكبر.')
      ];
      case 'islamicBlessings': return [
        make('islamic2-think-1','العقيدة','thinking','فعلت مريم خيرًا ولم يرها أحد من الناس. هل الله تعالى يراها؟','نعم، الله البصير يرى كل شيء',['لا، لأن الناس لم يروها','يراها في النهار فقط','يراها داخل المسجد فقط'],'الله تعالى البصير لا يخفى عليه شيء.'),
        make('islamic2-think-2','العبادات','thinking','انتهى الأذان وبدأ الناس يستعدون للوقوف للصلاة. ما الذي يعلن بدء الصلاة؟','الإقامة',['الوضوء','التسبيح بعد الصلاة','خطبة الجمعة'],'الإقامة إعلان الاستعداد لبدء الصلاة.'),
        make('islamic2-challenge-1','السيرة','challenge','تعلمت أن الدعوة السرية استمرت ثلاث سنوات. ماذا جاءت بعدها؟','الدعوة الجهرية',['الهجرة إلى الحبشة مباشرة','غزوة بدر','بناء المسجد النبوي'],'بعد مرحلة الدعوة السرية جاءت مرحلة إعلان الدعوة.')
      ];
      case 'islamicGratitude': return [
        make('islamic3-think-1','القيم','thinking','ساعدت سارة صديقتها وقت الشدة. أي تصرف يدل على الشكر وحسن الخلق؟','أساند صديقتي وأساعدها',['أتركها وحدها','أسخر منها','أمنع الآخرين من مساعدتها'],'مساندة الصديق ومساعدته من القيم الطيبة.'),
        make('islamic3-think-2','العقيدة','thinking','سمع خالد أن الله تعالى هو الشكور. ماذا يتعلم من هذا الاسم؟','أن الله يجزي العمل الصالح ويثيب عليه',['أن العمل الصالح لا قيمة له','أن الشكر يكون بالكلام فقط','أن الثواب للمال فقط'],'الله تعالى يجزي العمل الصالح ويثيب عليه.'),
        make('islamic3-challenge-1','الشخصيات','challenge','أي نبي أنزل الله عليه الزبور؟','داود عليه السلام',['موسى عليه السلام','عيسى عليه السلام','إبراهيم عليه السلام'],'الزبور هو الكتاب الذي أنزله الله على نبيه داود عليه السلام.')
      ];
      default: return [];
    }
  }
  function buildEnglish(topic) {
    switch (topic) {
      case 'englishUnit1': return [
        make('english1-think-1','Greetings','thinking','You meet your teacher at 8 in the morning. What do you say?','Good morning!',['Good night!','Goodbye!','See you tomorrow!'],'We use Good morning in the morning.'),
        make('english1-think-2','Classroom Objects','thinking','You make a pencil mistake. Which two actions can help you correct your work?','Use an eraser and write again',['Use a chair and a bag','Use a ruler and a clock','Close the book and leave'],'An eraser removes pencil marks.'),
        make('english1-challenge-1','Phonics','challenge','Which word has the short “a” sound like cat?','bag',['bike','bed','sun'],'Bag has the short a sound.')
      ];
      case 'englishUnit2': return [
        make('english2-think-1','Shapes','thinking','A sign has 3 straight sides. Which shape is it?','Triangle',['Circle','Square','Rectangle'],'A triangle has three sides.'),
        make('english2-think-2','Numbers','thinking','There are 3 groups of ten pencils. How many pencils are there?','30',['13','20','33'],'Three tens make 30.'),
        make('english2-challenge-1','Phonics','challenge','Which word has the long “a” sound as in cake?','name',['cat','map','bag'],'Name has the long a sound.')
      ];
      case 'englishUnit3': return [
        make('english3-think-1','Classroom Instructions','thinking','Your teacher says “Raise your hand.” What should you do?','Put your hand up',['Open your bag','Stand outside','Close your book'],'Raise your hand means put your hand up.'),
        make('english3-think-2','Routines','thinking','Your desk is messy after class. Which action shows responsibility?','Clean your desk',['Leave rubbish on it','Hide your books','Make it messier'],'Cleaning your desk is a responsible classroom action.'),
        make('english3-challenge-1','Actions','challenge','Choose the correct sentence:','I read a book.',['I reads a book.','I reading a book.','I am read a book.'],'We say “I read” with the subject I.')
      ];
      case 'englishUnit4': return [
        make('english4-think-1','Family','thinking','Your mother’s mother is your ____.','Grandmother',['Aunt','Sister','Cousin'],'Your mother’s mother is your grandmother.'),
        make('english4-think-2','Kindness','thinking','Your brother needs help carrying his books. What is a kind action?','Help him politely',['Laugh at him','Walk away','Hide his books'],'Helping family members is kind.'),
        make('english4-challenge-1','Digraph','challenge','Which word begins with the “th” sound?','thin',['ship','chair','nose'],'Thin begins with the th digraph.')
      ];
      case 'englishUnit5': return [
        make('english5-think-1','Prepositions','thinking','The book is not on the table; it is inside the bag. Where is the book?','In the bag',['On the bag','Under the chair','Behind the door'],'The preposition in means inside.'),
        make('english5-think-2','Daily Routines','thinking','What should you do every day to keep your teeth clean?','Brush my teeth',['Wash my shoes','Draw my teeth','Close my eyes'],'We brush our teeth every day.'),
        make('english5-challenge-1','Phonics','challenge','Which word begins with the “sh” sound?','shop',['chair','thin','cake'],'Shop begins with sh.')
      ];
      case 'englishUnit6': return [
        make('english6-think-1','Rooms','thinking','You want to cook dinner. Which room do you use?','Kitchen',['Bedroom','Bathroom','Living room'],'We cook food in the kitchen.'),
        make('english6-think-2','Sentence Building','thinking','Complete the sentence: There ____ two bedrooms in my house.','are',['is','am','be'],'We use are with the plural noun bedrooms.'),
        make('english6-challenge-1','Rooms','challenge','Where can your family sit together and watch TV?','Living room',['Kitchen','Bathroom','Bedroom'],'The living room is used for sitting together.')
      ];
      default: return [];
    }
  }
  function buildArabic(topic) {
    switch (topic) {
      case 'arabicUnit1': return [
        make('arabic1-think-1','المفرد والمثنى','thinking','لدى سلمى كتاب واحد، ثم اشترت كتابًا آخر. ما الكلمة المناسبة للعدد؟','كتابان',['كتاب','كتب','كاتب'],'عندما يصبح العدد اثنين نستخدم المثنى: كتابان.'),
        make('arabic1-think-2','أسماء الإشارة','thinking','أمامك زهرة قريبة. أكمل: ____ زهرة جميلة.','هذه',['هذا','ذلك','هؤلاء'],'نستخدم هذه للمفرد المؤنث القريب.'),
        make('arabic1-challenge-1','التعبير','challenge','تصف صورة فيها طفل يقرأ تحت شجرة. ما الوصف الأفضل؟','طفل يقرأ كتابًا تحت شجرة',['كتاب جميل فقط','الشجرة وحدها','الصورة كبيرة'],'الوصف الجيد يذكر الأشخاص والأشياء وما يحدث.')
      ];
      case 'arabicUnit2': return [
        make('arabic2-think-1','اللام الشمسية والقمرية','thinking','ذهب عمر في الصباح ورأى الشمس. أي كلمة تبدأ بلام شمسية؟','الشمس',['القمر','الكتاب','الباب'],'الشمس من أمثلة اللام الشمسية.'),
        make('arabic2-think-2','ظرف الزمان والمكان','thinking','في جملة «ألعب مساءً في الحديقة»، أي كلمة تدل على المكان؟','الحديقة',['مساءً','ألعب','في'],'الحديقة تحدد مكان اللعب.'),
        make('arabic2-challenge-1','عادات صحية','challenge','اختَر الترتيب الأفضل قبل تناول الفاكهة.','أغسلها ثم أتناولها',['أضعها على الأرض ثم آكلها','أتركها متسخة','ألمسها بيد غير نظيفة'],'غسل الفاكهة يساعد على إزالة الأتربة والأوساخ.')
      ];
      case 'arabicUnit3': return [
        make('arabic3-think-1','أسلوب الأمر والنهي','thinking','رأيت طفلًا يركض في مكان خطر. أي جملة تنصحه؟','لا تجرِ في المكان الخطر',['أنت تركض بسرعة','الركض جميل','هل تحب اللعب؟'],'لا تجرِ أسلوب نهي يطلب التوقف عن الفعل.'),
        make('arabic3-think-2','الأسماء الموصولة','thinking','أكمل: أحب المعلمة ____ تساعد التلاميذ.','التي',['الذي','اللذان','هذا'],'نستخدم التي مع المفرد المؤنث.'),
        make('arabic3-challenge-1','السلوك الرياضي','challenge','انتهت المباراة وخسر فريقك. ما التصرف الرياضي الصحيح؟','أهنئ الفريق الآخر وأتدرب للمرة القادمة',['أغضب وأسيء للفريق الآخر','أرفض اللعب دائمًا','أكسر أدوات الملعب'],'الروح الرياضية تعني احترام المنافس وتقبل النتيجة.')
      ];
      default: return [];
    }
  }
  window.buildCurriculumQuestions = function (subject, topic) {
    if (subject === 'math') return buildMath(topic);
    if (subject === 'discover') return buildDiscover(topic);
    if (subject === 'islamic') return buildIslamic(topic);
    if (subject === 'english') return buildEnglish(topic);
    if (subject === 'arabic') return buildArabic(topic);
    return [];
  };
})();
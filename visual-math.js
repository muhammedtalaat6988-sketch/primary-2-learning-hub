/* Lightweight offline visual-math mini game. Isolated from student records and sync. */
(function () {
  'use strict';
  var questions = [
    { skill: 'Counting', visual: '🍎 🍎 🍎 🍎', question: 'How many apples can you see? (كم تفاحة؟)', answer: '4', options: ['3','4','5','6'], explain: 'There are four apples. عدد التفاحات أربع.' },
    { skill: 'Addition', visual: '⭐ ⭐ ⭐  +  ⭐ ⭐', question: 'How many stars are there altogether? (كم نجمة في المجموع؟)', answer: '5', options: ['4','5','6','7'], explain: '3 + 2 = 5. نجمع الثلاث نجوم والنجمتين.' },
    { skill: 'Subtraction', visual: '🟠 🟠 🟠 🟠 🟠  →  🟠 🟠 🟠', question: 'Two balls were taken away. How many are left? (كم كرة متبقية؟)', answer: '3', options: ['2','3','4','5'], explain: '5 − 2 = 3. يتبقى ثلاث كرات.' },
    { skill: 'Comparing', visual: '🐟 🐟 🐟     🐟 🐟', question: 'Which group has more fish? (أي مجموعة بها سمك أكثر؟)', answer: 'The first group', options: ['The first group','The second group','Both are equal','Neither'], explain: 'Three fish are more than two fish. ثلاثة أكبر من اثنين.' },
    { skill: 'Shapes', visual: '🔺   🟦   ⚪   🔺', question: 'Which shape appears twice? (أي شكل يظهر مرتين؟)', answer: 'Triangle', options: ['Circle','Square','Triangle','All shapes'], explain: 'The triangle appears at the beginning and end. المثلث تكرر مرتين.' },
    { skill: 'Patterns', visual: '🔴 🔵 🔴 🔵 ❓', question: 'What comes next in the pattern? (ما التالي في النمط؟)', answer: 'Red', options: ['Red','Blue','Green','Yellow'], explain: 'The colors alternate red, blue, red, blue. التالي أحمر.' },
    { skill: 'Place Value', visual: '💯  💯  💯   ➕   🔟  🔟', question: 'What number do 3 hundreds and 2 tens make?', answer: '320', options: ['302','230','320','3002'], explain: '300 + 20 = 320.' },
    { skill: 'Addition', visual: '🧸 🧸  +  🧸 🧸 🧸', question: 'How many toys are there altogether?', answer: '5', options: ['4','5','6','7'], explain: '2 + 3 = 5 toys.' },
    { skill: 'Comparing', visual: '📏 20 cm     📏 30 cm', question: 'Which ribbon is longer?', answer: '30 cm', options: ['20 cm','30 cm','They are equal','Cannot tell'], explain: '30 cm is greater than 20 cm.' },
    { skill: 'Counting', visual: '🐦 🐦 🐦 🐦 🐦 🐦', question: 'If one bird flies away, how many remain?', answer: '5', options: ['4','5','6','7'], explain: '6 − 1 = 5 birds.' }
  ];
  var current = [], index = 0, score = 0, locked = false;
  function shuffle(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function el(id) { return document.getElementById(id); }
  function install() {
    var mode = el('mode-practice-btn');
    if (!mode || el('visual-math-launch')) return;
    mode.insertAdjacentHTML('afterend',
      '<button id="visual-math-launch" type="button" class="topic-card" style="width:100%;border:2px solid #A5B4FC;background:#EEF2FF;text-align:right"><div class="topic-left"><div class="topic-icon">🧩</div><div><div class="topic-title">تحدي المسائل بالصور</div><div class="topic-desc">عدّ واجمع وقارن وحل 10 أسئلة مصورة</div></div></div><span class="topic-pill">ابدأ</span></button>');
    el('visual-math-launch').addEventListener('click', start);
    document.body.insertAdjacentHTML('beforeend',
      '<div id="visual-math-modal" class="modal-backdrop hidden" style="z-index:80"><div class="modal-card" style="max-width:430px;max-height:88vh;overflow:auto"><div style="display:flex;justify-content:space-between;align-items:center"><strong>🧩 تحدي المسائل بالصور</strong><button id="visual-math-close" class="chip-btn" type="button">إغلاق ✕</button></div><div id="visual-math-content"></div></div></div>');
    el('visual-math-close').addEventListener('click', close);
    el('visual-math-modal').addEventListener('click', function (e) { if (e.target === el('visual-math-modal')) close(); });
  }
  function start() {
    current = shuffle(questions).slice(0, 10); index = 0; score = 0; locked = false;
    el('visual-math-modal').classList.remove('hidden');
    render();
  }
  function render() {
    var q = current[index];
    if (!q) return;
    locked = false;
    el('visual-math-content').innerHTML =
      '<div style="font-size:12px;color:#64748B;font-weight:700">السؤال ' + (index + 1) + ' من ' + current.length + ' • النتيجة ' + score + '</div>' +
      '<div style="height:8px;background:#E2E8F0;border-radius:9px;margin:8px 0 14px;overflow:hidden"><div style="height:100%;width:' + (index * 10) + '%;background:#4F46E5"></div></div>' +
      '<div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:16px;padding:18px;text-align:center">' +
      '<div style="font-size:34px;line-height:1.8;direction:ltr">' + q.visual + '</div>' +
      '<div style="font-size:11px;color:#4F46E5;font-weight:800">' + q.skill + '</div>' +
      '<div style="font-size:17px;font-weight:800;line-height:1.7;margin-top:8px">' + q.question + '</div></div>' +
      '<div id="visual-math-options" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">' +
      shuffle(q.options).map(function (v) { return '<button type="button" data-answer="' + v.replace(/"/g,'&quot;') + '" style="border:2px solid #CBD5E1;background:white;border-radius:12px;padding:12px 8px;font-weight:800">' + v + '</button>'; }).join('') +
      '</div><div id="visual-math-feedback" style="margin-top:10px;font-size:13px;font-weight:700"></div>' +
      '<button id="visual-math-next" type="button" class="btn-indigo" style="width:100%;margin-top:10px;display:none">السؤال التالي ➡️</button>';
    Array.prototype.forEach.call(el('visual-math-options').querySelectorAll('button'), function (btn) {
      btn.addEventListener('click', function () { choose(btn, q); });
    });
    el('visual-math-next').addEventListener('click', function () {
      index++;
      if (index >= current.length) finish(); else render();
    });
  }
  function choose(btn, q) {
    if (locked) return;
    locked = true;
    var correct = btn.getAttribute('data-answer') === q.answer;
    if (correct) score++;
    Array.prototype.forEach.call(el('visual-math-options').querySelectorAll('button'), function (b) {
      b.disabled = true;
      if (b.getAttribute('data-answer') === q.answer) { b.style.borderColor = '#059669'; b.style.background = '#ECFDF5'; }
    });
    el('visual-math-feedback').textContent = (correct ? 'أحسنت! ⭐ ' : 'الإجابة الصحيحة: ' + q.answer + ' — ') + q.explain;
    el('visual-math-next').style.display = 'block';
    el('visual-math-next').textContent = index === current.length - 1 ? 'عرض النتيجة 🏆' : 'السؤال التالي ➡️';
  }
  function finish() {
    el('visual-math-content').innerHTML = '<div style="text-align:center;padding:22px"><div style="font-size:48px">🏆</div><h3>انتهى تحدي الصور!</h3><div style="font-size:26px;font-weight:900;color:#4338CA">' + score + ' / ' + current.length + '</div><p>هذه نتيجة تدريب مستقل ولا تغيّر سجل الطالب أو النجوم أو المزامنة.</p><button id="visual-math-again" class="btn-indigo" style="width:100%">تحدٍ جديد</button></div>';
    el('visual-math-again').addEventListener('click', start);
  }
  function close() { el('visual-math-modal').classList.add('hidden'); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install);
  else install();
})();

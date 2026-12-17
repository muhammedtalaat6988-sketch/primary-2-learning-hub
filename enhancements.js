/* Primary 2 learning upgrades: skill map, adaptive practice, family view, daily challenge. */
(function () {
  'use strict';
  var SESSION_KIND = 'normal';
  var originalGetSessionKey = window.getSessionKey;
  var originalStartTopicSession = window.startTopicSession;
  var originalResumeLastSession = window.resumeLastSession;
  var originalRecordAnswerStats = window.recordAnswerStats;
  var originalRenderProgressBoard = window.renderProgressBoard;
  var originalFinishSession = window.finishSession;
  var originalStartMistakesReview = window.startMistakesReview;


  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dateBefore(key) {
    var p = String(key || '').split('-').map(Number);
    if (p.length !== 3 || p.some(function (n) { return !n; })) return '';
    var d = new Date(p[0], p[1] - 1, p[2]);
    d.setDate(d.getDate() - 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function skillStorageKey(name) {
    return 'p2hub_skill_stats_v1_' + encodeURIComponent(String(name || 'Student'));
  }
  function readSkillStats(name) {
    try { return JSON.parse(localStorage.getItem(skillStorageKey(name)) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function writeSkillStats(data) {
    localStorage.setItem(skillStorageKey(appState.studentName), JSON.stringify(data));
  }
  function dailyStorageKey(name) {
    return 'p2hub_daily_challenge_v1_' + encodeURIComponent(String(name || 'Student'));
  }
  function readDaily(name) {
    try { return JSON.parse(localStorage.getItem(dailyStorageKey(name)) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function writeDaily(data) {
    localStorage.setItem(dailyStorageKey(appState.studentName), JSON.stringify(data));
  }
  function getSkillRows(name) {
    var data = readSkillStats(name || appState.studentName);
    return Object.keys(data).map(function (key) {
      var v = data[key] || {};
      var split = key.indexOf('::');
      var topic = split >= 0 ? key.slice(0, split) : '';
      var skill = split >= 0 ? key.slice(split + 2) : key;
      var answered = Number(v.answered) || 0;
      var correct = Number(v.correct) || 0;
      return { key: key, topic: topic, skill: skill, answered: answered, correct: correct, accuracy: answered ? Math.round(correct * 100 / answered) : 0 };
    }).filter(function (x) { return x.answered > 0; }).sort(function (a, b) { return a.accuracy - b.accuracy || b.answered - a.answered; });
  }
  function getNextStepHtml() {
    var rows = getSkillRows();
    if (!rows.length) return '<div class="next-step-card"><strong>💡 الخطوة المقترحة</strong><div>ابدأ باختبار تحديد المستوى حتى نعرف المهارات التي تحتاج إلى تدريب.</div><button type="button" onclick="startDiagnosticSession()">ابدأ الاختبار</button></div>';
    var weakest = rows[0];
    var advice = weakest.answered < 3 ? 'نحتاج إجابات أكثر قبل الحكم على هذه المهارة.' : (weakest.accuracy < 65 ? 'الأفضل التركيز عليها في التدريب القادم.' : (weakest.accuracy < 85 ? 'مراجعة قصيرة ستساعد على تثبيتها.' : 'الأداء جيد؛ جرّب تحديًا أعلى.'));
    return '<div class="next-step-card"><strong>💡 الخطوة المقترحة</strong><div>المهارة التي تستحق الاهتمام: <b>' + esc(weakest.skill) + '</b> (' + weakest.accuracy + '%)</div><div>' + advice + '</div><button type="button" onclick="startAdaptiveSession()">ابدأ تدريبًا مناسبًا</button></div>';
  }
  function updatePanels() {
    var skillEl = document.getElementById('skill-map-list');
    if (skillEl) {
      var rows = getSkillRows();
      if (!rows.length) {
        skillEl.innerHTML = '<div style="font-size:12px;color:#64748B">ابدأ التدريب لتظهر هنا المهارات التي أتقنتها والمهارات التي تحتاج إلى تقوية.</div>';
      } else {
        skillEl.innerHTML = rows.slice(0, 8).map(function (x) {
          var color = x.accuracy < 60 ? '#EF4444' : (x.accuracy < 80 ? '#F59E0B' : '#0D9488');
          var status = x.answered < 3 ? 'بيانات أولية' : (x.accuracy >= 85 ? 'متقنة' : (x.accuracy >= 65 ? 'تحتاج مراجعة بسيطة' : 'أولوية للتدريب'));
          return '<div class="skill-row"><div class="skill-meta"><strong>' + esc(x.skill) + '</strong><span>' + x.correct + '/' + x.answered + ' • ' + x.accuracy + '%</span></div><div class="skill-meta" style="margin-top:3px;color:' + color + ';font-size:10px"><span>' + status + '</span><span>' + (x.accuracy < 65 && x.answered >= 3 ? 'ابدأ بهذه المهارة' : '') + '</span></div><div class="skill-track"><div class="skill-fill" style="width:' + x.accuracy + '%;background:' + color + '"></div></div></div>';
        }).join('');
      }
    }
    var family = document.getElementById('family-dashboard');
    if (family) {
      var names = Array.from(new Set((appState.knownStudents || []).concat([appState.studentName]))).slice(0, 12);
      family.innerHTML = names.map(function (name) {
        var profile = name === appState.studentName ? { totalStars: appState.totalStars, stats: appState.stats } : loadStudentProfile(name);
        var stats = profile.stats || {};
        var answered = Number(stats.totalAnswered) || 0;
        var correct = Number(stats.totalCorrect) || 0;
        var accuracy = answered ? Math.round(correct * 100 / answered) : 0;
        var accuracyLabel = answered < 5 ? 'نحتاج بيانات أكثر' : (accuracy >= 80 ? 'ممتاز' : (accuracy >= 60 ? 'يتقدم' : 'يحتاج تدريبًا'));
        var progressColor = answered < 5 ? '#94A3B8' : (accuracy >= 80 ? '#0D9488' : (accuracy >= 60 ? '#D97706' : '#DC2626'));
        return '<div class="family-student"><div class="family-student-head"><strong>' + esc(name) + (name === appState.studentName ? ' • الحالي' : '') + '</strong><span class="family-level" style="color:' + progressColor + '">' + accuracyLabel + '</span></div><div class="family-student-metrics"><span>🎯 الدقة <b>' + accuracy + '%</b></span><span>📝 إجابات <b>' + answered + '</b></span><span>📚 جلسات <b>' + (Number(stats.sessionsCompleted) || 0) + '</b></span><span>⭐ النجوم <b>' + (Number(profile.totalStars) || 0) + '</b></span></div><div class="family-progress-track"><div style="width:' + accuracy + '%;background:' + progressColor + '"></div></div></div>';
      }).join('') + (function () { try { var last = JSON.parse(localStorage.getItem('p2hub_diagnostic_result_v1_' + encodeURIComponent(String(appState.studentName || 'Student'))) || 'null'); return last ? '<div class="diagnostic-result">🧭 آخر اختبار تحديد مستوى: ' + last.percent + '% • ' + last.score + '/' + last.total + ' • ' + esc(last.date) + '</div>' : ''; } catch (e) { return ''; } })() + getNextStepHtml() + '<div style="font-size:10px;color:#94A3B8;margin-top:5px">التوصية مبنية على نتائج هذا الجهاز فقط؛ لا ترسل بيانات جديدة.</div>';
    }
    var dailyButton = document.getElementById('daily-challenge-btn');
    var dailyStatus = document.getElementById('daily-challenge-status');
    if (dailyButton && dailyStatus) {
      var daily = readDaily(appState.studentName);
      var done = daily.lastDate === todayKey();
      dailyButton.disabled = done;
      dailyStatus.textContent = done
        ? 'تم إنجاز تحدي اليوم بنتيجة ' + (daily.lastScore || 0) + '/5 • السلسلة الحالية: ' + (daily.streak || 1) + ' يوم.'
        : '5 أسئلة قصيرة • أكملها لتحصل على 3 نجوم إضافية.';
    }
  }
  function recordSkill(topic, skill, correct) {
    if (!skill || !topic || topic === 'mistakes') return;
    var data = readSkillStats(appState.studentName);
    var key = topic + '::' + skill;
    if (!data[key]) data[key] = { answered: 0, correct: 0 };
    data[key].answered += 1;
    if (correct) data[key].correct += 1;
    writeSkillStats(data);
  }
  function chooseQuestions(topic, count) {
    var pool = (QUESTION_BANK[topic] || []).slice();
    if (!pool.length) return [];
    var stats = readSkillStats(appState.studentName);
    var groups = {};
    pool.forEach(function (q) {
      var skill = q.skill || 'مهارات متنوعة';
      if (!groups[skill]) groups[skill] = [];
      groups[skill].push(q);
    });
    var names = Object.keys(groups);
    var chosen = [];
    var used = {};
    while (chosen.length < Math.min(count, pool.length)) {
      var weighted = names.map(function (skill) {
        var rec = stats[topic + '::' + skill] || {};
        var n = Number(rec.answered) || 0;
        var acc = n ? (Number(rec.correct) || 0) / n : 0.5;
        var available = groups[skill].some(function (q) { return !used[q.id]; });
        return { skill: skill, weight: available ? (n ? 1 + (1 - acc) * 4 : 1.5) : 0 };
      });
      var total = weighted.reduce(function (sum, x) { return sum + x.weight; }, 0);
      if (!total) break;
      var pick = Math.random() * total;
      var selected = weighted[0].skill;
      for (var i = 0; i < weighted.length; i++) {
        pick -= weighted[i].weight;
        if (pick <= 0) { selected = weighted[i].skill; break; }
      }
      var availableQs = groups[selected].filter(function (q) { return !used[q.id]; });
      var q = availableQs[Math.floor(Math.random() * availableQs.length)];
      if (!q) break;
      used[q.id] = true;
      chosen.push(q);
    }
    return shuffleArray(chosen);
  }

  window.getSessionKey = function (topic, mode) {
    var base = (mode || appState.mode) + ':' + topic;
    return SESSION_KIND === 'normal' ? base : SESSION_KIND + ':' + base;
  };
  window.startTopicSession = function (topic, fresh) {
    if (!window.__p2ResumeCustom) {
      SESSION_KIND = 'normal';
      appState.sessionKind = 'normal';
    }
    return originalStartTopicSession(topic, fresh);
  };
  window.resumeLastSession = function () {
    var key = appState.lastSessionKey || '';
    var parts = key.split(':');
    if (parts.length === 3 && (parts[0] === 'adaptive' || parts[0] === 'challenge' || parts[0] === 'diagnostic' || parts[0].indexOf('level-') === 0)) {
      SESSION_KIND = parts[0];
      appState.sessionKind = parts[0];
      appState.mode = parts[1] || 'practice';
      appState.currentTopic = parts[2];
      appState.subject = TOPIC_TO_SUBJECT[appState.currentTopic] || appState.subject;
      document.getElementById('mode-practice-btn').classList.toggle('active', appState.mode === 'practice');
      document.getElementById('mode-exam-btn').classList.toggle('active', appState.mode === 'exam');
      var buttons = { math: 'subj-math-btn', arabic: 'subj-arabic-btn', discover: 'subj-discover-btn', islamic: 'subj-islamic-btn', english: 'subj-english-btn', pastExams: 'subj-exams-btn' };
      Object.keys(buttons).forEach(function (subj) {
        var el = document.getElementById(buttons[subj]);
        if (el) el.classList.toggle('active', subj === appState.subject);
      });
      window.__p2ResumeCustom = true;
      try { originalStartTopicSession(appState.currentTopic, false); }
      finally { window.__p2ResumeCustom = false; }
      return;
    }
    SESSION_KIND = 'normal';
    appState.sessionKind = 'normal';
    return originalResumeLastSession();
  };
  // Smart mistake review v19: weakest recorded skills appear first; question content is unchanged.
  window.startMistakesReview = function () {
    if (!appState.savedMistakes || !appState.savedMistakes.length) {
      showToast('لا توجد أخطاء محفوظة حاليًا ⭐');
      return;
    }
    var rows = getSkillRows();
    var weakness = {};
    rows.forEach(function (row) { weakness[row.skill] = row.accuracy; });
    var ordered = appState.savedMistakes.slice().sort(function (a, b) {
      var aa = Object.prototype.hasOwnProperty.call(weakness, a.skill || '') ? weakness[a.skill] : -1;
      var bb = Object.prototype.hasOwnProperty.call(weakness, b.skill || '') ? weakness[b.skill] : -1;
      return aa - bb;
    });
    appState.currentTopic = 'mistakes';
    appState.questions = ordered;
    appState.currentIndex = 0;
    appState.attempt = 1;
    appState.sessionScore = 0;
    appState.sessionStarsEarned = 0;
    appState.examMistakes = [];
    appState.isAnswered = false;
    showView('view-quiz');
    renderQuestion();
    showToast('رتبنا الأخطاء لنبدأ بالمهارات التي تحتاج إلى تقوية. 💡');
  };

  window.recordAnswerStats = function (topic, correct, stars) {
    var q = appState.questions && appState.questions[appState.currentIndex];
    if (SESSION_KIND === 'diagnostic' && q && q._p2Topic) topic = q._p2Topic;
    originalRecordAnswerStats(topic, correct, stars);
    if (q && q.skill) {
      recordSkill(topic, q.skill, !!correct);
      updatePanels();
    }
  };
  window.renderProgressBoard = function () {
    originalRenderProgressBoard();
    updatePanels();
  };
  window.finishSession = function () {
    if (SESSION_KIND === 'diagnostic') {
      var resultKey = 'p2hub_diagnostic_result_v1_' + encodeURIComponent(String(appState.studentName || 'Student'));
      var result = { subject: appState.subject, score: Number(appState.sessionScore) || 0, total: (appState.questions || []).length, percent: appState.questions.length ? Math.round((Number(appState.sessionScore) || 0) * 100 / appState.questions.length) : 0, date: todayKey() };
      try { localStorage.setItem(resultKey, JSON.stringify(result)); } catch (e) {}
    }
    if (SESSION_KIND === 'challenge') {
      var today = todayKey();
      var daily = readDaily(appState.studentName);
      if (daily.lastDate !== today) {
        daily.streak = daily.lastDate === dateBefore(today) ? (Number(daily.streak) || 0) + 1 : 1;
        daily.lastDate = today;
        daily.completedCount = (Number(daily.completedCount) || 0) + 1;
        daily.lastScore = appState.sessionScore;
        writeDaily(daily);
        appState.totalStars += 3;
        updateStarsUI();
        showToast('رائع! أنهيت تحدي اليوم وحصلت على 3 نجوم إضافية ⭐');
      }
    }
    var result = originalFinishSession();
    SESSION_KIND = 'normal';
    updatePanels();
    if (typeof result !== 'undefined' && result && result.percent != null) {
      showToast('نتيجة تحديد المستوى: ' + result.percent + '% • راجع المهارات التي تحتاج إلى تقوية.');
    }
    return result;
  };

  function startCustom(topic, kind, count) {
    var selected = chooseQuestions(topic, count);
    if (!selected.length) { showToast('لا توجد أسئلة متاحة في هذا الموضوع.'); return; }
    SESSION_KIND = kind;
    appState.sessionKind = kind;
    appState.mode = 'practice';
    document.getElementById('mode-practice-btn').classList.add('active');
    document.getElementById('mode-exam-btn').classList.remove('active');
    appState.currentTopic = topic;
    window.__p2ResumeCustom = true;
    try { originalStartTopicSession(topic, true); }
    finally { window.__p2ResumeCustom = false; }
    appState.questions = selected;
    appState.currentIndex = 0;
    appState.sessionScore = 0;
    appState.sessionStarsEarned = 0;
    appState.examMistakes = [];
    appState.isAnswered = false;
    persistCurrentSessionProgress();
    renderQuestion();
  }
  // Difficulty is estimated from question structure; original question text and answers remain untouched.
  function estimateQuestionLevel(q) {
    var declared = String((q && q.difficulty) || '').toLowerCase();
    if (/^(easy|beginner|foundation|سهل|تمهيدي)$/.test(declared)) return 1;
    if (/^(medium|intermediate|core|متوسط)$/.test(declared)) return 2;
    if (/^(hard|challenge|advanced|صعب|تحدي)$/.test(declared)) return 3;
    var text = String((q && q.question) || '');
    var normalized = text.toLowerCase();
    var score = 1;
    var challengeTerms = /(how many .* altogether|how many .* remain|word problem|story problem|altogether|remain|receives|given away|got off|pattern|sequence|رتب الكلمات|لماذا|حتى لا|مسألة|باقي|المجموع|معًا|معا|نمط|تسلسل)/i;
    var mediumTerms = /(expanded form|compare|difference between|sum of|calculate|complete the calculation|___|اختر الناتج|قارن|القيمة المكانية|الصيغة التحليلية|أكمل العملية)/i;
    if (challengeTerms.test(normalized)) score = 3;
    else if (mediumTerms.test(normalized) || /[+−×÷]/.test(text)) score = 2;
    var wordCount = text.trim().split(/\s+/).filter(Boolean).length;
    if (wordCount >= 17 && score < 3) score++;
    return Math.max(1, Math.min(3, score));
  }
  window.startLevelSession = function (level) {
    var topics = SUBJECT_TOPICS[appState.subject] || [];
    var pool = [];
    topics.forEach(function (topic) {
      (QUESTION_BANK[topic.key] || []).forEach(function (q) {
        pool.push(Object.assign({}, q, { _p2Topic: topic.key, _p2EstimatedLevel: estimateQuestionLevel(q) }));
      });
    });
    if (!pool.length) { showToast('لا توجد أسئلة متاحة للمادة المختارة.'); return; }
    var target = level === 'foundation' ? 1 : (level === 'core' ? 2 : 3);
    var selectedPool = pool.filter(function (q) { return q._p2EstimatedLevel === target; });
    var desired = Math.min(10, pool.length);
    if (selectedPool.length < Math.min(5, desired)) {
      selectedPool = pool.slice().sort(function (a, b) {
        return Math.abs(a._p2EstimatedLevel - target) - Math.abs(b._p2EstimatedLevel - target);
      }).slice(0, desired);
      showToast('عدد الأسئلة المصنفة لهذا المستوى محدود؛ أضفنا أسئلة قريبة في الصعوبة.');
    }
    var selected = shuffleArray(selectedPool).slice(0, desired);
    var kind = 'level-' + (level === 'foundation' || level === 'core' || level === 'challenge' ? level : 'core');
    var label = target === 1 ? 'التمهيدي' : (target === 2 ? 'المتوسط' : 'التحدي');
    SESSION_KIND = kind;
    appState.sessionKind = kind;
    appState.mode = 'practice';
    appState.currentTopic = selected[0]._p2Topic || topics[0].key;
    document.getElementById('mode-practice-btn').classList.add('active');
    document.getElementById('mode-exam-btn').classList.remove('active');
    window.__p2ResumeCustom = true;
    try { originalStartTopicSession(appState.currentTopic, true); }
    finally { window.__p2ResumeCustom = false; }
    appState.questions = selected;
    appState.currentIndex = 0;
    appState.sessionScore = 0;
    appState.sessionStarsEarned = 0;
    appState.examMistakes = [];
    appState.isAnswered = false;
    persistCurrentSessionProgress();
    renderQuestion();
    showToast('بدأ التدريب بالمستوى ' + label + ' • 10 أسئلة كحد أقصى.');
  };

  window.startDiagnosticSession = function () {
    var topics = SUBJECT_TOPICS[appState.subject] || [];
    var pool = [];
    topics.forEach(function (topic) {
      (QUESTION_BANK[topic.key] || []).forEach(function (q) {
        var copy = Object.assign({}, q, { _p2Topic: topic.key });
        pool.push(copy);
      });
    });
    if (pool.length < 4) { showToast('لا توجد أسئلة كافية لإجراء اختبار هذه المادة.'); return; }
    var selected = shuffleArray(pool).slice(0, Math.min(10, pool.length));
    SESSION_KIND = 'diagnostic';
    appState.sessionKind = 'diagnostic';
    appState.mode = 'practice';
    appState.currentTopic = topics[0].key;
    appState.questions = selected;
    appState.currentIndex = 0;
    appState.sessionScore = 0;
    appState.sessionStarsEarned = 0;
    appState.examMistakes = [];
    appState.isAnswered = false;
    document.getElementById('mode-practice-btn').classList.add('active');
    document.getElementById('mode-exam-btn').classList.remove('active');
    persistCurrentSessionProgress();
    showView('view-quiz');
    renderQuestion();
    showToast('اختبار تحديد المستوى بدأ: أسئلة متنوعة من المادة المختارة.');
  };
  window.startAdaptiveSession = function () {
    var topics = SUBJECT_TOPICS[appState.subject] || [];
    if (!topics.length) { showToast('اختر مادة أولًا.'); return; }
    var rows = getSkillRows();
    var target = topics.map(function (t) {
      var related = rows.filter(function (r) { return r.topic === t.key; });
      var accuracy = related.length ? related.reduce(function (sum, r) { return sum + r.accuracy; }, 0) / related.length : 50;
      return { key: t.key, accuracy: accuracy };
    }).sort(function (a, b) { return a.accuracy - b.accuracy; })[0].key;
    startCustom(target, 'adaptive', 10);
    showToast('بدأ تدريب يركز على المهارات التي تحتاج إلى تقوية 🎯');
  };
  window.startDailyChallenge = function () {
    var daily = readDaily(appState.studentName);
    if (daily.lastDate === todayKey()) { showToast('أنهيت تحدي اليوم بالفعل. أحسنت!'); updatePanels(); return; }
    var topics = SUBJECT_TOPICS[appState.subject] || [];
    if (!topics.length) { showToast('اختر مادة أولًا.'); return; }
    var target = topics[Math.floor(Math.random() * topics.length)].key;
    startCustom(target, 'challenge', 5);
    showToast('تحدي اليوم بدأ! أكمل 5 أسئلة لتحصل على 3 نجوم إضافية.');
  };

  document.addEventListener('DOMContentLoaded', updatePanels);
  setTimeout(updatePanels, 0);
})();
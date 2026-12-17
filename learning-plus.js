/* Lightweight learning extras: English read-aloud. No student data is modified. */
(function () {
  'use strict';
  function englishTopic() {
    var key = String(typeof appState !== 'undefined' && appState.currentTopic || '');
    return /^englishUnit/.test(key);
  }
  function getEnglishText() {
    var el = document.getElementById('question-text');
    if (!el) return '';
    return String(el.textContent || '').replace(/\s*\([^)]*[\u0600-\u06FF][^)]*\)\s*/g, ' ').trim();
  }
  function speakCurrentQuestion() {
    var text = getEnglishText();
    if (!text || !('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
      if (typeof window.showToast === 'function') showToast('ميزة القراءة الصوتية غير متاحة على هذا الجهاز.');
      return;
    }
    window.speechSynthesis.cancel();
    var utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.82;
    window.speechSynthesis.speak(utterance);
  }
  function addAudioControl() {
    var q = document.getElementById('question-text');
    if (!q) return;
    var existing = document.getElementById('english-read-aloud');
    if (!englishTopic()) { if (existing) existing.remove(); return; }
    if (!existing) {
      existing = document.createElement('button');
      existing.id = 'english-read-aloud';
      existing.type = 'button';
      existing.textContent = '🔊 اسمع السؤال بالإنجليزية';
      existing.setAttribute('aria-label', 'Listen to the question in English');
      existing.style.cssText = 'border:1px solid #c7d2fe;background:#eef2ff;color:#3730a3;border-radius:12px;padding:9px 12px;font-weight:800;font-size:13px;cursor:pointer;align-self:flex-start;margin-top:4px';
      existing.addEventListener('click', speakCurrentQuestion);
      q.insertAdjacentElement('afterend', existing);
    }
  }
  function boot() {
    addAudioControl();
    var q = document.getElementById('question-text');
    if (q && window.MutationObserver) new MutationObserver(addAudioControl).observe(q, { childList: true, characterData: true, subtree: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

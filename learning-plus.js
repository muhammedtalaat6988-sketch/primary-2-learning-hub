/* Reliable English read-aloud for Primary 2. Does not touch student data. */
(function () {
  'use strict';
  var pendingTimer = null;

  function englishTopic() {
    var key = String(typeof appState !== 'undefined' && appState.currentTopic || '');
    return /^englishUnit/.test(key);
  }

  function getEnglishText() {
    var el = document.getElementById('question-text');
    if (!el) return '';
    return String(el.textContent || '')
      .replace(/\s*\([^)]*[\u0600-\u06FF][^)]*\)\s*/g, ' ')
      .replace(/[\u0600-\u06FF]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function showAudioMessage(message) {
    if (typeof window.showToast === 'function') window.showToast(message);
    else if (typeof showToast === 'function') showToast(message);
  }

  function speakEnglishQuestion() {
    var text = getEnglishText();
    var synth = window.speechSynthesis;
    var Utterance = window.SpeechSynthesisUtterance;
    if (!text) {
      showAudioMessage('مفيش نص إنجليزي واضح لقراءته.');
      return;
    }
    if (!synth || !Utterance) {
      showAudioMessage('الصوت غير مدعوم في المتصفح الحالي. افتح التطبيق من Chrome.');
      return;
    }
    try {
      if (pendingTimer !== null) window.clearTimeout(pendingTimer);
      synth.cancel();
      var utterance = new Utterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.82;
      utterance.pitch = 1;
      utterance.volume = 1;
      var voices = synth.getVoices ? synth.getVoices() : [];
      var englishVoice = voices.find(function (voice) {
        return /^en(-|_)/i.test(String(voice.lang || ''));
      });
      if (englishVoice) utterance.voice = englishVoice;
      utterance.onerror = function (event) {
        var reason = event && event.error ? String(event.error) : '';
        if (reason !== 'canceled' && reason !== 'interrupted') {
          showAudioMessage('تعذر تشغيل الصوت. تأكد من تفعيل خدمة تحويل النص إلى كلام في الهاتف.');
        }
      };
      if (typeof synth.resume === 'function') synth.resume();
      pendingTimer = window.setTimeout(function () {
        pendingTimer = null;
        try {
          synth.speak(utterance);
          if (typeof synth.resume === 'function') synth.resume();
        } catch (error) {
          showAudioMessage('حصلت مشكلة أثناء تشغيل الصوت. حاول الضغط مرة أخرى.');
        }
      }, 120);
    } catch (error) {
      showAudioMessage('تعذر تشغيل الصوت على هذا الجهاز.');
    }
  }

  function addAudioControl() {
    var q = document.getElementById('question-text');
    if (!q) return;
    var existing = document.getElementById('english-read-aloud');
    if (!englishTopic()) {
      if (existing) existing.remove();
      return;
    }
    if (!existing) {
      existing = document.createElement('button');
      existing.id = 'english-read-aloud';
      existing.type = 'button';
      existing.textContent = '🔊 اسمع السؤال بالإنجليزية';
      existing.setAttribute('aria-label', 'Listen to the question in English');
      existing.style.cssText = 'border:1px solid #c7d2fe;background:#eef2ff;color:#3730a3;border-radius:12px;padding:9px 12px;font-weight:800;font-size:13px;cursor:pointer;align-self:flex-start;margin-top:4px;min-height:42px';
      existing.addEventListener('click', speakEnglishQuestion);
      q.insertAdjacentElement('afterend', existing);
    }
  }

  function boot() {
    addAudioControl();
    var q = document.getElementById('question-text');
    if (q && window.MutationObserver) {
      new MutationObserver(addAudioControl).observe(q, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && window.speechSynthesis) {
        if (pendingTimer !== null) {
          window.clearTimeout(pendingTimer);
          pendingTimer = null;
        }
        window.speechSynthesis.cancel();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

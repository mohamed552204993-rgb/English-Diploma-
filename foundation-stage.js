/* Optional foundation stage: keep Leo's original learning experience isolated in its own page. */
(function () {
  'use strict';
  if (window.__foundationStageInstalled) return;
  window.__foundationStageInstalled = true;

  function returnToHub() {
    try {
      if (window.__p12 && typeof window.__p12.go === 'function') {
        window.__p12.go('hub');
        return;
      }
    } catch (error) {
      console.error('Foundation navigation:', error);
    }
    try {
      var hubButton = document.getElementById('bHub');
      if (hubButton) { hubButton.click(); return; }
    } catch (error) {
      console.error('Foundation navigation fallback:', error);
    }
    try {
      if (window.__hub && typeof window.__hub.go === 'function') {
        window.__hub.go('hub');
        return;
      }
    } catch (error) {
      console.error('Foundation legacy navigation:', error);
    }
    window.location.href = './index.html';
  }

  function openFoundation() {
    var page = document.getElementById('page');
    if (!page) return;
    page.classList.add('p12');
    page.innerHTML = '<div class="fd-leon-shell"><div class="fd-leon-toolbar"><button type="button" class="fd-leon-back" id="fd-leon-back">← العودة إلى أقسام الدبلوم</button><span>المرحلة التأسيسية · اختيارية</span></div><iframe class="fd-leon-frame" src="./leon-foundation.html" title="المرحلة التأسيسية" allow="microphone; autoplay" loading="eager"></iframe></div>';
    var back = document.getElementById('fd-leon-back');
    if (back) back.addEventListener('click', returnToHub);
  }

  var css = '.fd-leon-shell{width:100%;min-height:70vh;display:flex;flex-direction:column;gap:8px}.fd-leon-toolbar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 6px;background:var(--paper,var(--card,#fff));border-radius:12px}.fd-leon-toolbar span{font-size:12px;color:var(--muted,#718078)}.fd-leon-back{border:1px solid var(--border,#dfe7e2);background:var(--card,#fff);color:inherit;border-radius:12px;padding:9px 13px;font:inherit;cursor:pointer}.fd-leon-back:focus-visible{outline:3px solid var(--accent,#2f6b5f);outline-offset:2px}.fd-leon-frame{display:block;width:100%;height:calc(100dvh - 150px);min-height:580px;border:0;border-radius:16px;background:#fff}@media(max-width:520px){.fd-leon-frame{height:calc(100dvh - 135px);min-height:560px;border-radius:12px}}';
  if (!document.getElementById('fd-leon-stage-style')) {
    var style = document.createElement('style');
    style.id = 'fd-leon-stage-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  window.__foundation = { open: openFoundation, back: returnToHub, source: 'Leo English original' };
})();

/* Optional foundation stage: embeds the original Leo learning experience without rewriting its lessons or interactions. */
(function () {
  'use strict';
  if (window.__foundationStageInstalled) return;
  window.__foundationStageInstalled = true;

  function returnToHub() {
    /* Use the Phase-2 router first; it owns the actual sections view. */
    try {
      if (window.__p12 && typeof window.__p12.go === 'function') {
        window.__p12.go('hub');
        return;
      }
    } catch (error) {
      console.error('Foundation navigation:', error);
    }

    /* Fallbacks for older app builds where the router API has another owner. */
    try {
      var hubButton = document.getElementById('bHub');
      if (hubButton) {
        hubButton.click();
        return;
      }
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

    /* Last-resort recovery if an app script failed to initialize. */
    var page = document.getElementById('page');
    if (page) {
      page.innerHTML = '<div class="fd-leon-recovery"><p>تعذّر الرجوع تلقائياً.</p><button type="button" id="fd-leon-reload">إعادة فتح الدبلوم</button></div>';
      var reload = document.getElementById('fd-leon-reload');
      if (reload) reload.onclick = function () { window.location.reload(); };
    }
  }

  function openFoundation() {
    var page = document.getElementById('page');
    if (!page) return;
    page.classList.add('p12');
    page.innerHTML = '<div class="fd-leon-shell"><div class="fd-leon-toolbar"><button type="button" class="fd-leon-back" id="fd-leon-back">← العودة إلى أقسام الدبلوم</button><span>المرحلة التأسيسية · اختيارية</span></div><iframe class="fd-leon-frame" src="./leon-foundation.html" title="المرحلة التأسيسية" allow="microphone; autoplay" loading="eager"></iframe></div>';
    var back = document.getElementById('fd-leon-back');
    if (back) back.addEventListener('click', returnToHub);
  }

  var css = '.fd-leon-shell{width:100%;min-height:70vh;display:flex;flex-direction:column;gap:8px}.fd-leon-toolbar{position:sticky;top:0;z-index:20;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:8px 6px;background:var(--paper,var(--card,#fff));border-radius:12px}.fd-leon-toolbar span{font-size:12px;color:var(--muted,#718078)}.fd-leon-back{border:1px solid var(--border,#dfe7e2);background:var(--card,#fff);color:inherit;border-radius:12px;padding:9px 13px;font:inherit;cursor:pointer}.fd-leon-back:focus-visible{outline:3px solid var(--accent,#2f6b5f);outline-offset:2px}.fd-leon-frame{display:block;width:100%;height:calc(100dvh - 150px);min-height:580px;border:0;border-radius:16px;background:#fff}.fd-leon-recovery{padding:18px;text-align:center}.fd-leon-recovery button{border:0;border-radius:12px;padding:10px 16px;font:inherit;cursor:pointer}@media(max-width:520px){.fd-leon-frame{height:calc(100dvh - 135px);min-height:560px;border-radius:12px}}';
  if (!document.getElementById('fd-leon-stage-style')) {
    var style = document.createElement('style');
    style.id = 'fd-leon-stage-style';
    style.textContent = css;
    document.head.appendChild(style);
  }

  if (window.__hub && typeof window.__hub.sections === 'function') {
    var originalSections = window.__hub.sections;
    window.__hub.sections = function () {
      var sections = originalSections.apply(this, arguments);
      var item = {ic:'🧩',t:'المرحلة التأسيسية',d:'ابدأ من الصفر بتجربة ليو التعليمية · اختيارية',go:openFoundation};
      return sections && sections.length ? [sections[0],item].concat(sections.slice(1)) : [item];
    };
  }
  /* Keep the foundation stage reachable from the full Sections screen too. */
  try {
    if (window.__p12 && typeof window.__p12.go === 'function' && !window.__p12.__foundationWrapped) {
      var originalGo = window.__p12.go;
      window.__p12.go = function (view) {
        var result = originalGo.apply(this, arguments);
        if (view === 'hub') {
          var grid = document.querySelector('#page .hgrid');
          if (grid && !grid.querySelector('[data-foundation-tile]')) {
            var tile = document.createElement('button');
            tile.type = 'button'; tile.className = 'hcard';
            tile.setAttribute('data-foundation-tile', 'true');
            tile.innerHTML = '<span class="ic" aria-hidden="true">🧩</span><span class="t">المرحلة التأسيسية</span><span class="d">ابدأ من الصفر بتجربة ليو التعليمية · اختيارية</span>';
            tile.addEventListener('click', openFoundation);
            grid.appendChild(tile);
          }
        }
        return result;
      };
      window.__p12.__foundationWrapped = true;
    }
  } catch (error) { console.error('Foundation sections tile:', error); }

  /* The home screen may already have rendered before this optional script loads.
     Add the tile in place; never remove the existing home screen (that left #page blank). */
  function addHomeTile() {
    var grid = document.querySelector('#page .hm-grid');
    if (!grid || grid.querySelector('[data-foundation-tile]')) return;
    var tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'hm-card';
    tile.setAttribute('data-foundation-tile', 'true');
    tile.innerHTML = '<span class="ic" aria-hidden="true">🧩</span><span class="t">المرحلة التأسيسية</span><span class="d">ابدأ من الصفر بتجربة ليو التعليمية · اختيارية</span>';
    tile.addEventListener('click', openFoundation);
    grid.appendChild(tile);
  }
  try {
    addHomeTile();
    var homePage = document.getElementById('page');
    if (homePage && window.MutationObserver) {
      var homeObserver = new MutationObserver(addHomeTile);
      homeObserver.observe(homePage, {childList:true, subtree:true});
    }
  } catch (error) { console.error('Foundation home tile:', error); }

  window.__foundation = {open:openFoundation,back:returnToHub,source:'Leo English original'};
})();
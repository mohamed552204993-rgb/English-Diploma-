/* Optional foundation stage: embeds the original Leo learning experience without rewriting its lessons or interactions. */
(function () {
  'use strict';
  if (window.__foundationStageInstalled) return;
  window.__foundationStageInstalled = true;

  var foundationOpen = false;
  var foundationHistoryEntry = false;

  function returnToHub(fromPopState) {
    foundationOpen = false;
    /* Keep Android/browser Back inside the app while the optional iframe is open. */
    if (foundationHistoryEntry && !fromPopState) {
      foundationHistoryEntry = false;
      try { window.history.back(); } catch (error) {}
    } else {
      foundationHistoryEntry = false;
    }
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
    if (foundationOpen) return;
    foundationOpen = true;
    try {
      window.history.pushState({ foundationStage: true }, '', window.location.href);
      foundationHistoryEntry = true;
    } catch (error) {
      foundationHistoryEntry = false;
    }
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

  /* The Phase-2 hub renders its private local sections() function, not
     window.__hub.sections(). Add the same entry to the actual hub DOM too. */
  function addFoundationToHub() {
    var page = document.getElementById('page');
    var grid = page && page.querySelector('.hgrid');
    if (!grid || grid.querySelector('[data-foundation-entry]')) return;
    var item = document.createElement('button');
    item.type = 'button';
    item.className = 'hcard';
    item.setAttribute('data-foundation-entry', 'true');
    item.innerHTML = '<span class="ic" aria-hidden="true">🧩</span><span class="t">المرحلة التأسيسية</span><span class="d">ابدأ من الصفر بتجربة ليو التعليمية · اختيارية</span>';
    item.addEventListener('click', openFoundation);
    if (grid.firstElementChild) grid.firstElementChild.after(item);
    else grid.appendChild(item);
  }

  if (typeof MutationObserver !== 'undefined') {
    var hubObserver = new MutationObserver(addFoundationToHub);
    var hubPage = document.getElementById('page');
    if (hubPage) hubObserver.observe(hubPage, {childList:true, subtree:true});
  }
  addFoundationToHub();
  window.addEventListener('popstate', function () {
    if (foundationOpen) returnToHub(true);
  });

  window.__foundation = {open:openFoundation,back:returnToHub,source:'Leo English original'};
})();
/* Leo foundation progress bridge: merge XP and study activity into the main diploma account. */
(function(){
  if(window.__leoFoundationBridgeInstalled)return;
  window.__leoFoundationBridgeInstalled=true;
  window.addEventListener('message',function(event){
    var frame=document.querySelector('.fd-leon-frame');
    if(!frame||event.source!==frame.contentWindow)return;
    var data=event.data;
    if(!data||data.type!=='leo-foundation-progress')return;
    var xp=Math.max(0,Math.min(100000,Math.floor(Number(data.xp)||0)));
    var seconds=Math.max(0,Math.min(7200,Math.floor(Number(data.seconds)||0)));
    try{
      var api=window.__diplomaProgressBridge;
      if(!api)return;
      if(xp&&typeof api.addXP==='function')api.addXP(xp);
      if((seconds||data.completed)&&typeof api.today==='function'){
        var day=api.today();
        day.sec=(Number(day.sec)||0)+seconds;
        if(data.completed){day.lessons=(Number(day.lessons)||0)+1;day.sessions=(Number(day.sessions)||0)+1;}
      }
      if((xp||seconds||data.completed)&&typeof api.save==='function')api.save();
    }catch(error){console.error('Leo progress bridge:',error);}
  });
})();
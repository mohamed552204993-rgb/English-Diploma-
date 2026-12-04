/* Optional foundation stage: show Leo as a full-screen experience while preserving the original lesson document. */
(function () {
  'use strict';
  if (window.__foundationStageInstalled) return;
  window.__foundationStageInstalled = true;

  var foundationOpen = false;
  var foundationHistoryEntry = false;

  function returnToHub(fromPopState) {
    if (!foundationOpen) return;
    foundationOpen = false;
    if (foundationHistoryEntry && !fromPopState) {
      foundationHistoryEntry = false;
      try { window.history.back(); } catch (error) {}
    } else {
      foundationHistoryEntry = false;
    }
    try {
      if (window.__p12 && typeof window.__p12.go === 'function') {
        window.__p12.go('hub');
        return;
      }
    } catch (error) { console.error('Foundation navigation:', error); }
    try {
      var hubButton = document.getElementById('bHub');
      if (hubButton) { hubButton.click(); return; }
    } catch (error) { console.error('Foundation navigation fallback:', error); }
    try {
      if (window.__hub && typeof window.__hub.go === 'function') {
        window.__hub.go('hub');
        return;
      }
    } catch (error) { console.error('Foundation legacy navigation:', error); }
    window.location.reload();
  }

  function openFoundation() {
    var page = document.getElementById('page');
    if (!page || foundationOpen) return;
    foundationOpen = true;
    try {
      window.history.pushState({ foundationStage: true }, '', window.location.href);
      foundationHistoryEntry = true;
    } catch (error) { foundationHistoryEntry = false; }

    page.classList.add('p12');
    page.innerHTML = '<div class="fd-leon-shell" role="region" aria-label="المرحلة التأسيسية"><iframe class="fd-leon-frame" src="./leon-foundation.html" title="المرحلة التأسيسية - ليو" allow="microphone; autoplay" loading="eager"></iframe></div>';
  }

  var css = '.fd-leon-shell{position:fixed;inset:0;z-index:99999;display:block;width:100vw;height:100vh;height:100dvh;min-height:0;margin:0;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);overflow:hidden;background:#fff}.fd-leon-frame{display:block;width:100%;height:100%;min-height:0;margin:0;padding:0;border:0;border-radius:0;background:#fff}.fd-leon-recovery{padding:18px;text-align:center}.fd-leon-recovery button{border:0;border-radius:12px;padding:10px 16px;font:inherit;cursor:pointer}';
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
    var hubPage = document.getElementById('page');
    if (hubPage) new MutationObserver(addFoundationToHub).observe(hubPage, {childList:true, subtree:true});
  }
  addFoundationToHub();
  window.addEventListener('popstate', function () {
    if (foundationOpen) returnToHub(true);
  });

  window.__foundation = {open:openFoundation,back:returnToHub,source:'Leo English original'};
})();

/* Merge Leo progress into the main diploma only while its original iframe is active. */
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
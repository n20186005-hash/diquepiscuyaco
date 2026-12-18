const id = 'G-HXM22WWPKP';
const key = 'geospage-analytics-consent-v1';
const flag = 'ga-disable-' + id;
const w = window;
let loaded = false;
let allowed = false;
const granted = () => { try { return localStorage.getItem(key) === 'granted'; } catch { return false; } };
function apply(enable) {
  allowed = enable;
  w[flag] = !enable;
  if (!enable) {
    if (loaded) w.gtag('consent','update',{analytics_storage:'denied'});
    return;
  }
  if (loaded) {
    w.gtag('consent','update',{analytics_storage:'granted'});
    return;
  }
  loaded = true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  w.gtag('js', new Date());
  w.gtag('config', id,{allow_google_signals:false,allow_ad_personalization_signals:false});
  const script=document.createElement('script');
  script.async=true; script.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.appendChild(script);
}
apply(granted());
const box=document.querySelector('input[data-id="analytics"]');
const status=document.getElementById('analytics-choice-status');
function sync(){ if(box){box.checked=allowed;box.dispatchEvent(new Event('change'));} }
function choose(enable){
  if(!enable) apply(false);
  let saved=false;
  try { localStorage.setItem(key,enable?'granted':'denied'); saved=localStorage.getItem(key)===(enable?'granted':'denied'); } catch {}
  if(!saved && !enable){try{localStorage.removeItem(key);saved=localStorage.getItem(key)===null;}catch{}}
  if(enable) apply(saved);
  sync();
  if(status) status.textContent=saved ? (allowed?'已允許網站分析。':'已關閉網站分析。') : (allowed?'':'本次瀏覽已關閉分析，未能儲存設定。');
}
sync();
document.getElementById('cookie-save')?.addEventListener('click',()=>choose(box?.checked===true));
document.getElementById('cookie-reject')?.addEventListener('click',()=>choose(false));
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){apply(granted());sync();}});

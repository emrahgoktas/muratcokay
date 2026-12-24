/** GA4 ölçüm kimliği (G-…). */
export function isGaMeasurementId(id: string | undefined | null): id is string {
  return Boolean(id && /^G-[A-Z0-9]+$/i.test(id.trim()));
}

/** GTM kapsayıcı kimliği (GTM-…). */
export function isGtmContainerId(id: string | undefined | null): id is string {
  return Boolean(id && /^GTM-[A-Z0-9]+$/i.test(id.trim()));
}

/**
 * Dönüşüm / edinme olayları (PII yok).
 * - phone_click / whatsapp_click / contact_click
 * - form_submit (GET arama formları hariç)
 * - ai_referral (yalnızca host / utm_source)
 * gtag yoksa dataLayer.push; ikisi de yoksa no-op.
 */
export function conversionListenerInlineScript() {
  return `function __mcSend(name,params){
  if(typeof gtag==='function'){gtag('event',name,params);return;}
  window.dataLayer=window.dataLayer||[];
  window.dataLayer.push(Object.assign({event:name},params));
}
document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a'):null;
  if(!a)return;
  var href=(a.getAttribute('href')||'').trim();
  if(!href)return;
  if(href.indexOf('tel:')===0){
    __mcSend('phone_click',{event_category:'conversion',link_url:href});
    return;
  }
  if(href.indexOf('wa.me')!==-1||href.indexOf('whatsapp')!==-1||href.indexOf('api.whatsapp.com')!==-1){
    __mcSend('whatsapp_click',{event_category:'conversion',link_url:href});
    return;
  }
  try{
    var u=new URL(href,window.location.origin);
    var path=u.pathname.replace(/\\/$/,'');
    if(path==='/iletisim'||u.hash==='#iletisim'){
      __mcSend('contact_click',{event_category:'conversion',link_url:path+u.hash});
    }
  }catch(_){}
},true);
document.addEventListener('submit',function(e){
  var f=e.target;
  if(!f||f.tagName!=='FORM')return;
  var method=((f.getAttribute('method')||'get')+'').toLowerCase();
  if(method==='get')return;
  var id=(f.getAttribute('id')||f.getAttribute('name')||'contact')+'';
  __mcSend('form_submit',{event_category:'conversion',form_id:id.slice(0,64)});
},true);
(function(){
  var ref=document.referrer||'';
  var host='';
  try{host=new URL(ref).hostname.toLowerCase();}catch(_){}
  var aiHost=/chatgpt\\.com$|chat\\.openai\\.com$|(^|\\.)perplexity\\.ai$|(^|\\.)claude\\.ai$|gemini\\.google\\.com$|copilot\\.microsoft\\.com$|(^|\\.)you\\.com$|(^|\\.)phind\\.com$/i;
  var params=new URLSearchParams(window.location.search);
  var utm=(params.get('utm_source')||'').toLowerCase();
  var src='';
  if(host&&aiHost.test(host))src=host;
  else if(/chatgpt|openai|perplexity|gemini|copilot|claude|aios/.test(utm))src=utm.slice(0,64);
  if(src)__mcSend('ai_referral',{event_category:'acquisition',referral_host:src});
})();`;
}

export function gtagConfigInlineScript(gaId: string) {
  const id = gaId.trim();
  return `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
gtag('config','${id}');
${conversionListenerInlineScript()}`;
}

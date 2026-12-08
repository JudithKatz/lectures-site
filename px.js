/* Meta Pixel with consent. Pixel: אתר ראשי יהודית כץ */
(function(){
var ID='2086948244963900',K='jk_consent';
function get(){try{return localStorage.getItem(K)}catch(e){return null}}
function set(v){try{localStorage.setItem(K,v)}catch(e){}}
function load(){
 if(window.fbq)return;
 !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
 fbq('init',ID);fbq('track','PageView');
}
window.jkTrack=function(ev,params){if(window.fbq)fbq('track',ev,params||{})};
function banner(){
 var d=document.createElement('div');d.id='jkc';d.setAttribute('role','region');d.setAttribute('aria-label','עוגיות');
 d.innerHTML='<p>נשמח להשתמש בעוגיות של מטא כדי למדוד את האתר ולהציג לכם תוכן רלוונטי ברשתות. <a href="https://podcast.judithkatz.me/privacy/">פרטיות</a></p><div><button type="button" data-v="yes">אישור</button><button type="button" data-v="no">לא, תודה</button></div>';
 var st=document.createElement('style');st.textContent='#jkc{position:fixed;inset:auto 16px 16px 16px;max-width:560px;margin-inline-start:auto;z-index:9999;background:#22092b;color:#f4e6cf;border-radius:14px;padding:14px 18px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;font:15px/1.5 Heebo,Assistant,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3);direction:rtl}#jkc p{margin:0;flex:1 1 260px}#jkc a{color:#e9b47d}#jkc div{display:flex;gap:8px}#jkc button{font:inherit;font-weight:700;border:0;border-radius:999px;padding:8px 16px;cursor:pointer;background:#e9b47d;color:#22092b}#jkc button[data-v=no]{background:transparent;color:#f4e6cf;border:1px solid rgba(244,230,207,.4)}';
 document.head.appendChild(st);document.body.appendChild(d);
 d.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-v');if(!v)return;set(v);d.remove();if(v==='yes')load()});
}
var c=get();
if(c==='yes')load();
else if(c!=='no'){if(document.body)banner();else document.addEventListener('DOMContentLoaded',banner)}
})();

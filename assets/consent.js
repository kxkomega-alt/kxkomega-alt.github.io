/* KXK Omega consent banner. No cookies are set by this site. The choice is kept in the browser's
   localStorage under "kxk-consent" (a strictly necessary preference, no personal data).
   Optional features (for example analytics, if ever added) must load only when
   window.kxkConsent.allowed("analytics") is true, and must listen to the "kxk-consent" event. */
(function(){
  var KEY='kxk-consent',VER=1;
  function read(){try{var v=JSON.parse(localStorage.getItem(KEY)||'null');return v&&v.v===VER?v:null}catch(e){return null}}
  function save(a){try{localStorage.setItem(KEY,JSON.stringify({v:VER,optional:a,ts:new Date().toISOString()}))}catch(e){}
    document.dispatchEvent(new CustomEvent('kxk-consent',{detail:{optional:a}}))}
  window.kxkConsent={get:read,allowed:function(){var c=read();return !!(c&&c.optional)},open:show};
  var root='';var s=document.currentScript;if(s&&s.src){root=s.src.replace(/assets\/consent\.js.*$/,'')}

  var CSS='#kxk-consent{position:fixed;left:16px;right:16px;bottom:16px;max-width:760px;margin:0 auto;background:#111c29;color:#e6edf5;border:1px solid #223347;border-radius:14px;padding:16px 18px;display:flex;gap:16px 24px;align-items:center;flex-wrap:wrap;box-shadow:0 10px 40px rgba(0,0,0,.55);z-index:2147483000;font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;box-sizing:border-box}'
   +'#kxk-consent *{box-sizing:border-box}#kxk-consent .kc-text{flex:1 1 340px;min-width:0}#kxk-consent strong{display:block;font-size:1rem;margin:0}'
   +'#kxk-consent p{margin:.35em 0 0;color:#9fb0c3;font-size:.9rem}#kxk-consent a{color:#7fb4d6}'
   +'#kxk-consent .kc-btns{display:flex;gap:10px;flex:0 0 auto}'
   +'#kxk-consent button{font:inherit;cursor:pointer;border-radius:999px;border:1px solid #7fb4d6;background:transparent;color:#e6edf5;padding:9px 22px;min-width:96px}'
   +'#kxk-consent button:hover,#kxk-consent button:focus-visible{background:rgba(127,180,214,.18);outline:none}'
   +'@media (max-width:520px){#kxk-consent{left:10px;right:10px;bottom:10px}#kxk-consent .kc-btns{width:100%}#kxk-consent button{flex:1}}';
  function addStyle(){if(document.getElementById('kxk-consent-css'))return;var st=document.createElement('style');st.id='kxk-consent-css';st.textContent=CSS;document.head.appendChild(st)}
  function show(){
    addStyle();
    var old=document.getElementById('kxk-consent');if(old)old.remove();
    var d=document.createElement('div');d.id='kxk-consent';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookie and privacy choices');
    d.innerHTML='<div class="kc-text"><strong>Cookies and privacy</strong><p>This site does not use cookies for tracking or advertising. If optional features such as analytics are added later, they will load only if you accept. You can change your choice at any time with &ldquo;Cookie settings&rdquo; in the footer. <a href="'+root+'privacy/">Privacy</a></p></div><div class="kc-btns"><button type="button" data-a="no">Decline</button><button type="button" data-a="yes">Accept</button></div>';
    d.addEventListener('click',function(e){var a=e.target&&e.target.getAttribute&&e.target.getAttribute('data-a');if(!a)return;save(a==='yes');d.remove()});
    document.body.appendChild(d);
  }
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('[data-cookie-settings]').forEach(function(el){el.addEventListener('click',function(e){e.preventDefault();show()})});
    if(!read())show();
  });
})();

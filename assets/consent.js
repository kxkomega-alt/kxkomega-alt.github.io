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
  function show(){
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

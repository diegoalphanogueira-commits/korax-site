(function(){
  'use strict';
  var root=document.documentElement;
  // The group remains inactive until Diego supplies the official invitation.
  var group=(root.getAttribute('data-group-url')||'').trim();
  try{
    var u=new URL(group);
    if(u.protocol==='https:'&&u.hostname==='chat.whatsapp.com'&&/^\/[A-Za-z0-9_-]{8,}\/?$/.test(u.pathname)){
      var a=document.getElementById('group-join'), b=document.getElementById('group-pending');
      a.href=u.href;a.hidden=false;b.hidden=true;
      document.getElementById('group-status').textContent='Entre no grupo oficial para acompanhar as informações de abertura. Não é uma inscrição na formação.';
      document.querySelectorAll('.js-group-link').forEach(function(el){
        el.href=u.href;el.target='_blank';el.rel='noopener noreferrer';
        var label=el.querySelector('.cta-label');if(label){label.textContent='Entrar no grupo';}else{el.textContent='Entrar no grupo';}
      });
    }
  }catch(e){}
  // Lightweight reading-progress feedback; no scroll capture or automatic playback.
  var progress=document.querySelector('.reading-progress i');
  if(progress){
    var scheduled=false;
    function updateReadingProgress(){scheduled=false;var max=root.scrollHeight-window.innerHeight;var fraction=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;progress.style.transform='scaleX('+fraction.toFixed(4)+')';}
    function requestReadingProgress(){if(!scheduled){scheduled=true;window.requestAnimationFrame(updateReadingProgress);}}
    if(window.requestAnimationFrame){window.addEventListener('scroll',requestReadingProgress,{passive:true});window.addEventListener('resize',requestReadingProgress,{passive:true});requestReadingProgress();}
  }
  if('IntersectionObserver' in window&&window.matchMedia&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    root.classList.add('js-reveal');
    var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){
      if(entry.isIntersecting){entry.target.classList.add('reveal-in');observer.unobserve(entry.target);}
    });},{threshold:.10});
    document.querySelectorAll('.reveal').forEach(function(el){observer.observe(el);});
  }
})();

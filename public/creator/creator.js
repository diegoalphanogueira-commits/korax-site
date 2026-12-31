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

/* Revenue calculator: local-only hypothetical arithmetic; no data submitted. */
(function(){
  'use strict';
  var box=document.getElementById('creator-revenue-calculator');
  if(!box)return;
  var inputs=['revenue-clients','revenue-monthly','revenue-setup'].map(function(id){return document.getElementById(id);});
  var formatter=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0,minimumFractionDigits:0});
  function money(n){return formatter.format(n);}
  function value(el){var n=Number(el.value);return Number.isFinite(n)?Math.max(Number(el.min),Math.min(Number(el.max),n)):Number(el.min);}
  function render(){
    var clients=value(inputs[0]),monthly=value(inputs[1]),setup=value(inputs[2]);
    document.getElementById('revenue-clients-value').textContent=clients;
    document.getElementById('revenue-monthly-value').textContent=money(monthly);
    document.getElementById('revenue-setup-value').textContent=money(setup);
    document.getElementById('revenue-total').textContent=money(clients*(monthly+setup));
    document.getElementById('revenue-setup-total').textContent=money(clients*setup);
    document.getElementById('revenue-monthly-total').textContent=money(clients*monthly);
    inputs[0].setAttribute('aria-valuetext',clients+(clients===1?' cliente':' clientes'));
    inputs[1].setAttribute('aria-valuetext',money(monthly)+' por mês');
    inputs[2].setAttribute('aria-valuetext',money(setup)+' por implantação');
  }
  inputs.forEach(function(el){el.addEventListener('input',render);el.addEventListener('change',render);});
  render();
})();

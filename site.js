(function(){
  var btn=document.getElementById('menuBtn'), nav=document.getElementById('nav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'CLOSE':'MENU';});}
  var yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var t=b.getAttribute('data-copy'), label=b.textContent;
      function done(){b.textContent='Copied';setTimeout(function(){b.textContent=label;},1600);}
      try{navigator.clipboard.writeText(t).then(done,function(){sel(b);});}catch(e){sel(b);}
    });
  });
  var form=document.getElementById('quoteForm'), note=document.getElementById('formNote');
  if(form){
    var live=/(^|\.)timsequip\.com$|\.pages\.dev$/.test(location.hostname)&&form.action.indexOf('FORM_ID')<0;
    try{var want=(location.hash||'').replace('#','');var map={tire:'c-tire',balancers:'c-bal',alignment:'c-align',brakes:'c-brake',adas:'c-adas',gaither:'c-gaither',training:'c-train'};if(map[want])document.getElementById(map[want]).checked=true;}catch(e){}
    form.addEventListener('submit',function(e){
      var name=form.elements['name'].value.trim(), email=form.elements['email'].value.trim();
      if(!name||!/^\S+@\S+\.\S+$/.test(email)){
        e.preventDefault();
        note.textContent='Add your name and a valid email so we can get back to you.';
        note.hidden=false;(name?form.elements['email']:form.elements['name']).focus();return;
      }
      if(!live){
        e.preventDefault();
        note.textContent='This is the preview copy of the site, so nothing was sent. On timsequip.com this form emails Timsequipment@gmail.com.';
        note.hidden=false;return;
      }
      e.preventDefault();
      var btn=document.getElementById('sendBtn');btn.disabled=true;btn.textContent='Sending...';
      fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}}).then(function(r){
        if(r.ok){location.href='/thanks.html';return;}
        throw new Error('bad');
      }).catch(function(){
        btn.disabled=false;btn.textContent='Send request';
        note.textContent='That didn\'t go through. Please try again, or call 425-315-5179 or email Timsequipment@gmail.com.';
        note.hidden=false;
      });
    });
  }
  var box=document.getElementById('sideBox');
  if(box){
    var mq=window.matchMedia('(max-width:900px)');
    function setOpen(){ if(mq.matches) box.removeAttribute('open'); else box.setAttribute('open',''); }
    setOpen(); if(mq.addEventListener) mq.addEventListener('change',setOpen);
    box.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){ if(mq.matches) box.removeAttribute('open'); });});
    var links={}; box.querySelectorAll('li a[data-sec]').forEach(function(a){links[a.getAttribute('data-sec')]=a;});
    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){ for(var k in links) links[k].classList.remove('active'); var l=links[e.target.id]; if(l) l.classList.add('active'); }});},{rootMargin:'-110px 0px -65% 0px'});
      document.querySelectorAll('.cat').forEach(function(c){io.observe(c);});
    }
  }
  function sel(b){var a=b.closest('.reach-card').querySelector('.big');var r=document.createRange();r.selectNodeContents(a);var s=getSelection();s.removeAllRanges();s.addRange(r);}
})();

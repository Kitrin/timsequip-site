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

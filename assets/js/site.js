(function(){
  var els=[].slice.call(document.querySelectorAll('[data-appear]'));
  function show(el){
    var c=el._ap; el.classList.add('appearing');
    requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('in');});});
    setTimeout(function(){el.classList.remove('appearing');},(c.d+c.dl)*1000+60);
  }
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){io.unobserve(en.target);show(en.target);}});
  },{threshold:0.15}):null;
  els.forEach(function(el){
    var c; try{c=JSON.parse(el.getAttribute('data-appear'));}catch(e){return;}
    el._ap=c;
    el.style.setProperty('--ao',c.o);el.style.setProperty('--ax',c.x+'px');el.style.setProperty('--ay',c.y+'px');
    el.style.setProperty('--as',c.s);el.style.setProperty('--ad',c.d+'s');el.style.setProperty('--adl',c.dl+'s');
    el.style.setProperty('--ae',c.e);
    if(c.t==='onMount'||!io){show(el);}else{io.observe(el);}
  });
})();

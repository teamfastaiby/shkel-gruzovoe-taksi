(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};

  /* reveal */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  $$(".r").forEach(function(el,i){el.style.transitionDelay=(Math.min(i,6)*60)+"ms";io.observe(el)});

  /* header state + mobile menu */
  var hd=$(".hd"),burger=$(".burger");
  if(burger){burger.addEventListener("click",function(){
    var n=$(".nav");if(!n)return;
    var open=n.style.display==="flex";
    n.style.cssText=open?"":"display:flex;position:fixed;inset:74px 0 auto;flex-direction:column;gap:0;background:var(--paper);padding:14px 6vw 26px;border-bottom:1px solid var(--line);z-index:59";
    $$("a",n).forEach(function(a){a.style.padding="14px 0";a.style.borderBottom="1px solid var(--line)"});
  })}

  /* tilt */
  if(!reduce&&matchMedia("(hover:hover)").matches){
    $$("[data-tilt]").forEach(function(el){
      var r=null;
      el.addEventListener("mousemove",function(e){
        r=el.getBoundingClientRect();
        var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
        el.style.transform="perspective(900px) rotateY("+(px*7).toFixed(2)+"deg) rotateX("+(-py*7).toFixed(2)+"deg) translateZ(0)";
        el.style.transition="transform .08s linear";
      });
      el.addEventListener("mouseleave",function(){el.style.transition="transform .7s cubic-bezier(.2,.8,.2,1)";el.style.transform="perspective(900px) rotateY(0) rotateX(0)"});
    });
    /* magnetic */
    $$("[data-mag]").forEach(function(b){
      b.addEventListener("mousemove",function(e){
        var r=b.getBoundingClientRect();
        b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.14).toFixed(1)+"px,"+((e.clientY-r.top-r.height/2)*.18).toFixed(1)+"px)";
      });
      b.addEventListener("mouseleave",function(){b.style.transform=""});
    });
  }

  /* parallax */
  var par=$$("[data-par]");
  if(par.length&&!reduce){
    var raf=false;
    var run=function(){
      var vh=innerHeight;
      par.forEach(function(el){
        var r=el.getBoundingClientRect();
        if(r.bottom<-200||r.top>vh+200)return;
        var k=parseFloat(el.getAttribute("data-par"))||.1;
        var off=(r.top+r.height/2-vh/2)*k;
        el.style.transform="translate3d(0,"+(-off).toFixed(1)+"px,0)";
      });
      raf=false;
    };
    addEventListener("scroll",function(){if(!raf){raf=true;requestAnimationFrame(run)}},{passive:true});
    run();
  }

  /* counters */
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;
    var el=e.target,target=parseFloat(el.getAttribute("data-count")),dec=el.getAttribute("data-dec")||0,t0=null;
    var step=function(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1100,1);var v=target*(1-Math.pow(1-p,3));
      el.textContent=v.toFixed(dec).replace(".",",");if(p<1)requestAnimationFrame(step)};
    requestAnimationFrame(step);cio.unobserve(el);
  })},{threshold:.5});
  $$("[data-count]").forEach(function(el){cio.observe(el)});

  /* page transition */
  var veil=document.createElement("div");
  veil.style.cssText="position:fixed;inset:0;background:#111214;z-index:99;transform:scaleY(0);transform-origin:top;transition:transform .45s cubic-bezier(.7,0,.3,1);pointer-events:none";
  document.body.appendChild(veil);
  $$('a[href$=".html"]').forEach(function(a){
    a.addEventListener("click",function(e){
      if(a.target==="_blank"||e.metaKey)return;
      var href=a.getAttribute("href");if(!href||href.indexOf("#")===0)return;
      e.preventDefault();veil.style.transform="scaleY(1)";
      setTimeout(function(){location.href=href},400);
    });
  });
  addEventListener("pageshow",function(){veil.style.transform="scaleY(0)"});

  /* form -> whatsapp */
  var WA="https://wa.me/375293603603";
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():""};
      var txt="Заявка с сайта — грузоперевозки с гидробортом%0A"+
        "Имя: "+encodeURIComponent(g("name"))+"%0A"+
        "Телефон: "+encodeURIComponent(g("phone"))+"%0A"+
        "Что везём: "+encodeURIComponent(g("what"))+"%0A"+
        "Откуда / куда: "+encodeURIComponent(g("where"));
      open(WA+"?text="+txt,"_blank");
    });
  });
})();

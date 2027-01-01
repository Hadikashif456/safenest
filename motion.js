/* SafeNest landing choreography.
   One animation loop drives everything from the scroll position. All "before"
   states live under html.motion, so with this file missing, animations paused
   or reduced motion on, the page is simply complete and still. */
(function(){
  const root = document.documentElement;
  const fine = matchMedia("(pointer:fine)").matches;
  const clamp = (v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const span = (p,a,b)=>clamp((p-a)/(b-a));
  const mix = (a,b,t)=>a+(b-a)*t;
  const io = t=>t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
  const out = t=>1-Math.pow(1-t,3);
  const isRtl = ()=>root.dir==="rtl";
  const wide = ()=>innerWidth>=1000;
  const inView = (r,m=0)=>r.bottom>-m && r.top<innerHeight+m;
  const mouse = {x:-9999,y:-9999, /* off screen until a real pointer moves */ nx:0,ny:0};
  addEventListener("mousemove",e=>{ mouse.x=e.clientX; mouse.y=e.clientY; mouse.nx=e.clientX/innerWidth-.5; mouse.ny=e.clientY/innerHeight-.5; },{passive:true});

  /* ---------- Text: split into words (again after every language change) ---------- */
  const leaves = el=>{ const l=$$("[data-i18n]",el); return l.length ? l : [el]; };
  function wrap(leaf,make){
    const parts = leaf.textContent.trim().split(/\s+/); leaf.textContent = "";
    parts.forEach((w,i)=>{ if(i) leaf.append(" "); leaf.append(make(w)); });
  }
  const span_ = (cls,txt)=>{ const s=document.createElement("span"); s.className=cls; if(txt!=null) s.textContent=txt; return s; };
  let statement = [], lit = [];
  function split(){
    $$("#statement [data-words]").forEach(l=>wrap(l,w=>span_("w",w)));
    $$("[data-lit]").forEach(el=>leaves(el).forEach(l=>wrap(l,w=>span_("lw",w))));
    $$("[data-split]").forEach(el=>{ let k=0; leaves(el).forEach(l=>wrap(l,w=>{ const m=span_("m"), i=span_("mi",w); i.style.setProperty("--k",k++); m.append(i); return m; })); });
    measure();
  }
  function measure(){
    const box=$("#statement");
    if(box && box.offsetWidth){
      const W=box.offsetWidth, H=box.offsetHeight||1, r=isRtl();
      statement=$$(".w",box).map(el=>({el,x:r?-(W-el.offsetLeft-el.offsetWidth):el.offsetLeft,y:el.offsetTop/H}));
    }
    lit=$$("[data-lit]").map(el=>({el,w:$$(".lw",el).map(e=>({e,o:-1}))}));
  }

  /* ---------- Appear once ---------- */
  const seen = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); seen.unobserve(e.target); } }),{rootMargin:"0px 0px -10% 0px"});
  const films = new IntersectionObserver(es=>es.forEach(e=>{ const v=e.target; v._on=e.isIntersecting; film(v); }),{rootMargin:"120px"});
  function film(v){ if(v._on && !motionOff()) v.play().catch(()=>{}); else v.pause(); }
  $$("[data-up],[data-split],#finBars,.flow-line").forEach(e=>seen.observe(e));
  $$("video").forEach(v=>films.observe(v));

  /* ---------- Hero + side column ---------- */
  const stage=$("#stage"), hero=$("#top"), pin=$("#heroPin"), side=$("#side"), scene=$("#heroScene"), header=$("#siteHeader");
  const H = {p:0,hidden:0};
  function heroFrame(vh){
    const on = wide(), len = Math.max(1,hero.offsetHeight-vh);
    const p = on ? clamp(scrollY/len) : 0; H.p=p;
    const e = io(span(p,0,.72)), head=header.offsetHeight, W=pin.offsetWidth;
    const vx = mix(54,26,e), hy = mix(vh*.56,head,e), dark = on ? span(p,.3,.72)*100 : 0;
    const key=[p.toFixed(4),W,vh,isRtl(),Math.round(stage.getBoundingClientRect().bottom<vh*1.1?scrollY:0)].join(); if(key===H.key) return; H.key=key;
    const dv=dark.toFixed(1); if(dv!==H.d){ H.d=dv; header.style.setProperty("--d",dv); pin.style.setProperty("--d",dv); }
    pin.style.setProperty("--vx",vx.toFixed(2)+"%"); pin.style.setProperty("--hy",hy.toFixed(1)+"px");
    if(on){
      const pad = 24*(1-e), full = scene.offsetWidth, hid = Math.max(0,full-W*(1-vx/100)) + pad; H.hidden=hid;
      const L=isRtl()?pad:hid, R=isRtl()?hid:pad;
      scene.style.clipPath=`inset(${pad}px ${R}px ${pad}px ${L}px)`;
      scene.style.setProperty("--hid",hid+"px"); scene.style.setProperty("--pad",pad+"px");
      const a=span(p,.02,.3), b=span(p,.1,.36);
      $("#heroInner").style.cssText=`opacity:${1-a};transform:translate3d(0,${-a*90}px,0)`;
      $("#heroLow").style.cssText=`opacity:${1-b};transform:translate3d(0,${-b*30}px,0);${b>=1?"visibility:hidden":""}`;
      $("#promoPill").style.cssText=`opacity:${1-span(p,.15,.4)};${p>.35?"visibility:hidden":""}`;
      $("#scrollPill").style.opacity=1-span(p,0,.12);
      const end=stage.getBoundingClientRect().bottom, leave=io(span(vh*1.05-end,0,vh*.5)), s=span(p,.62,.9);
      side.style.cssText=`opacity:${s*(1-leave)};visibility:${s>.05&&leave<.98?"visible":"hidden"};transform:translate3d(${(isRtl()?1:-1)*((1-s)*40+leave*side.offsetWidth)}px,0,0)`;
    }else{
      H.hidden=0; scene.style.clipPath="";
      ["#heroInner","#heroLow","#promoPill","#scrollPill"].forEach(q=>$(q).style.cssText=""); side.style.cssText="";
    }
  }
  /* Side text follows the chapter; the number below runs like a small slider */
  let sideOn=-1;
  const S={i:0,t:0,d:[["100","st1"],["16","st2"],["2","st3"],["5","st4"]]};
  function stat(n){
    S.i=(n+S.d.length)%S.d.length; S.t=performance.now(); const b=$("#statBig"), l=$("#statLabel");
    b.textContent=S.d[S.i][0]; l.dataset.i18n=S.d[S.i][1]; l.textContent=t(S.d[S.i][1]); $("#statN").textContent=(S.i+1)+" / "+S.d.length;
    [b,l].forEach(x=>{ x.classList.remove("swap"); void x.offsetWidth; x.classList.add("swap"); });
  }
  $("#statPrev").addEventListener("click",()=>stat(S.i-1)); $("#statNext").addEventListener("click",()=>stat(S.i+1));

  /* ---------- Package rail: drag, arrows, and cards that turn in 3D ---------- */
  const rail=$("[data-rail]"), cards=$$("[data-rail-item]"); let railDirty=true;
  const step=()=>cards[1] ? Math.abs(cards[1].offsetLeft-cards[0].offsetLeft) : 320;
  const go=d=>rail.scrollBy({left:d*step()*(isRtl()?-1:1),behavior:motionOff()?"auto":"smooth"});
  $("[data-rail-prev]").addEventListener("click",()=>go(-1)); $("[data-rail-next]").addEventListener("click",()=>go(1));
  rail.addEventListener("scroll",()=>{ railDirty=true; },{passive:true});
  let drag=null;
  rail.addEventListener("pointerdown",e=>{ if(e.pointerType==="mouse" && !e.target.closest("button")) drag={x:e.clientX,s:rail.scrollLeft}; });
  addEventListener("pointermove",e=>{ if(!drag) return; rail.classList.add("is-drag"); rail.scrollLeft=drag.s-(e.clientX-drag.x); });
  addEventListener("pointerup",()=>{ drag=null; rail.classList.remove("is-drag"); });
  function railFrame(){
    if(!railDirty) return; railDirty=false;
    const R=rail.getBoundingClientRect(), c=R.left+R.width/2, n=clamp(Math.round(Math.abs(rail.scrollLeft)/step()),0,cards.length-1);
    const last=Math.abs(rail.scrollLeft)+rail.clientWidth>=rail.scrollWidth-4;
    $(".rail-n").textContent=(last?cards.length:n+1)+" / "+cards.length;
    cards.forEach(k=>{
      if(motionOff()||!wide()){ k.style.transform=""; return; }
      const left=R.left+k.offsetLeft-rail.scrollLeft-rail.offsetLeft, d=clamp((left+k.offsetWidth/2-c)/R.width,-1.2,1.2);
      const o=Math.max(0,Math.abs(d)-.3)*Math.sign(d);
      k.style.transform=`perspective(1400px) rotateY(${(-o*38).toFixed(2)}deg) translateZ(${(-Math.abs(o)*130).toFixed(1)}px)`;
    });
  }

  /* ---------- Hover list with a picture that follows the pointer ---------- */
  const list=$("#hoverList"), fl=$("#hlFloat"), F={x:0,y:0,r:0,on:-1};
  if(fine) $$(".hl-row",list).forEach(r=>{
    r.addEventListener("mouseenter",()=>{ F.on=+r.dataset.img; $$("img",fl).forEach((m,i)=>m.classList.toggle("is-on",i===F.on)); fl.classList.add("is-on"); });
  });
  list.addEventListener("mouseleave",()=>{ F.on=-1; fl.classList.remove("is-on"); });

  /* ---------- 3D tilt ---------- */
  const tilts=$$("[data-tilt]").map(el=>({el,rx:0,ry:0,tx:0,ty:0,deep:el.classList.contains("work-media")}));
  if(fine) tilts.forEach(o=>{
    o.el.addEventListener("mousemove",e=>{ const r=o.el.getBoundingClientRect(); o.ty=((e.clientX-r.left)/r.width-.5)*14; o.tx=-((e.clientY-r.top)/r.height-.5)*12; });
    o.el.addEventListener("mouseleave",()=>{ o.tx=o.ty=0; });
  });

  /* ---------- Cached groups ---------- */
  const clips=$$("[data-clip]").map(el=>({el,m:el.firstElementChild,par:el.hasAttribute("data-par"),grow:el.classList.contains("grow")}));
  const speeds=$$("[data-speed]").map(el=>({el,s:+el.dataset.speed}));
  const focus=$$("#focusList li"), deck=$$("#deck .sheetc"), chaps=$$("[data-side]");
  const basics=$("#basics"), track=$("#basicsTrack"), flow=$("#flowLine"), marq=$("[data-marquee]"), sec=$("#manifesto"), panel=$("#manifestoPanel");
  let lastY=scrollY, vel=0, mx=0, hideY=scrollY, still=null;

  function clear(){
    [...clips.map(c=>c.el),...clips.map(c=>c.m),...speeds.map(s=>s.el),...tilts.map(o=>o.el),...focus,...deck,...cards,track,panel,scene,side,$("#heroInner"),$("#heroLow"),$("#promoPill"),$("#scrollPill"),...statement.map(w=>w.el)].forEach(e=>{ if(e) e.style.cssText=e.classList.contains("sheetc")?"--i:"+deck.indexOf(e):""; });
    lit.forEach(l=>l.w.forEach(w=>{ w.e.style.opacity=""; w.o=-1; }));
    H.key=H.d=null; basics.style.height=""; header.style.setProperty("--d",0); pin.style.setProperty("--d",0); header.classList.remove("is-hid");
  }

  function frame(now){
    requestAnimationFrame(frame);
    const quiet=motionOff();
    if(quiet!==still){ still=quiet; root.classList.toggle("motion",!quiet); clear(); $$("video").forEach(film); measure(); railDirty=true; }
    if(ui.view!=="landing"){ header.style.removeProperty("--paper"); return; }
    const vh=innerHeight, y=scrollY, max=Math.max(1,root.scrollHeight-vh);
    vel=mix(vel,y-lastY,.2); lastY=y;
    $("#progressLine").style.transform="scaleX("+clamp(y/max).toFixed(4)+")";
    /* header tone and hide-on-scroll */
    const line=header.offsetHeight/2, hb=hero.getBoundingClientRect().bottom, sb=stage.getBoundingClientRect().bottom;
    const inHero=hb>line, d=+H.d||0;
    const dark = inHero ? d>50 : sb>line ? true : $$("[data-dark]").some(el=>{ const r=el.getBoundingClientRect(); return r.top<=line && r.bottom>line; });
    header.classList.toggle("on-hero",inHero); header.classList.toggle("is-dark",dark);
    if(quiet||sb>0) { header.classList.remove("is-hid"); hideY=y; }
    else if(y>hideY+8){ header.classList.add("is-hid"); hideY=y; }
    else if(y<hideY-8){ header.classList.remove("is-hid"); hideY=y; }
    railFrame();
    if(quiet) return;

    if(hb>-vh) heroFrame(vh); else if(sb>-vh) heroFrame(vh);
    /* side column */
    if(wide() && sb>0){
      let c=0; chaps.forEach(k=>{ if(k.getBoundingClientRect().top<vh*.55) c=+k.dataset.side; });
      if(c!==sideOn){ sideOn=c; $$("#sideText p").forEach((p,i)=>p.classList.toggle("is-on",i===c)); }
      const q=(now-S.t)/4600; if(!S.t) S.t=now; else if(q>=1) stat(S.i+1); else $("#statBar").style.transform=`scaleX(${q.toFixed(3)})`;
    }
    /* pictures open up, then drift inside their frame */
    clips.forEach(c=>{
      const r=c.el.getBoundingClientRect(); if(!inView(r,80)) return;
      const e=out(span(vh-r.top,0,vh*(c.grow?.8:.5)));
      c.el.style.clipPath = e>=1 ? "none" : c.grow ? `inset(${((1-e)*12).toFixed(2)}% ${((1-e)*27).toFixed(2)}%)` : `inset(${((1-e)*30).toFixed(2)}% ${((1-e)*9).toFixed(2)}% 0)`;
      const q=(r.top+r.height/2-vh/2)/vh;
      if(c.m) c.m.style.transform = c.par ? `translate3d(0,${(-q*7).toFixed(2)}%,0) scale(${(1.17+(1-e)*.16).toFixed(3)})` : `scale(${(1+(1-e)*.2).toFixed(3)})`;
    });
    if(wide()) speeds.forEach(o=>{ const r=o.el.parentElement.getBoundingClientRect(); if(inView(r,200)) o.el.style.transform=`translate3d(0,${((r.top+r.height/2-vh/2)*o.s).toFixed(1)}px,0)`; });
    tilts.forEach(o=>{
      const r=o.el.parentElement.getBoundingClientRect(); if(!inView(r,60)) return;
      o.rx=mix(o.rx,o.tx,.12); o.ry=mix(o.ry,o.ty,.12);
      const e=o.deep ? 1-out(span(vh-r.top,0,vh*.62)) : 0;
      o.el.style.transform=`perspective(1200px) rotateX(${(o.rx+e*34).toFixed(2)}deg) rotateY(${(o.ry+e*-12).toFixed(2)}deg) translateZ(${(-e*120).toFixed(1)}px)`;
    });
    /* reading text lights up word by word */
    lit.forEach(l=>{
      const r=l.el.getBoundingClientRect(); if(!inView(r,100)) return;
      const q=(vh*.88-r.top)/(r.height+vh*.34)*(l.w.length+7);
      l.w.forEach((w,i)=>{ const o=Math.round((.16+.84*clamp((q-i)/7))*100)/100; if(o!==w.o){ w.o=o; w.e.style.opacity=o; } });
    });
    /* white panel grows, words converge */
    const r=sec.getBoundingClientRect();
    if(inView(r,200)){
      const p=clamp((vh-r.top)/(vh*.82)), e=1-Math.pow(1-p,2), reach=(vh*.96-r.top)/vh;
      panel.style.transform=p>=1?"none":`scale(${(.56+.44*e).toFixed(4)})`;
      statement.forEach(w=>{ const k=Math.pow(1-clamp((reach-w.y*.44)/.5),3); w.el.style.transform=k<.002?"none":`translate3d(${(w.x*k*1.1).toFixed(1)}px,0,0)`; });
      const qw=marq.scrollWidth/4; mx=(mx+.9+Math.abs(vel)*.35)%qw; marq.style.transform=`translate3d(${-mx}px,0,0) skewX(${clamp(-vel*.25,-9,9).toFixed(2)}deg)`;
    }
    /* floating picture */
    if(F.on>-1 || fl.classList.contains("is-on")){
      const b=list.getBoundingClientRect(), tx=mouse.x-b.left, ty=mouse.y-b.top, ox=F.x;
      F.x=mix(F.x,tx,.11); F.y=mix(F.y,ty,.11); F.r=mix(F.r,clamp((F.x-ox)*1.6,-16,16),.14);
      fl.style.transform=`translate3d(${F.x.toFixed(1)}px,${F.y.toFixed(1)}px,0) translate(-50%,-50%) perspective(900px) rotateY(${F.r.toFixed(2)}deg) rotate(${(F.r*.35).toFixed(2)}deg)`;
    }
    /* cyber basics run sideways */
    if(wide()){
      const over=Math.max(0,track.scrollWidth-innerWidth+48), want=Math.round(vh+over*1.05);
      if(Math.abs((parseFloat(basics.style.height)||0)-want)>2) basics.style.height=want+"px";
      const b=basics.getBoundingClientRect();
      if(inView(b,50)){ const p=clamp(-b.top/Math.max(1,b.height-vh)); track.style.transform=`translate3d(${((isRtl()?1:-1)*p*over).toFixed(1)}px,0,0) skewX(${clamp(-vel*.12,-5,5).toFixed(2)}deg)`; }
    }else if(basics.style.height){ basics.style.height=""; track.style.transform=""; }
    const fr=flow.getBoundingClientRect(); if(inView(fr,300)) flow.style.setProperty("--f",io(span(vh*.9-fr.top,0,vh*.6)).toFixed(3));
    /* list lights the row you are reading */
    if(inView($("#focusList").getBoundingClientRect())) focus.forEach(li=>{ const q=li.getBoundingClientRect(), k=1-clamp((Math.abs(q.top+q.height/2-vh*.5)-q.height*.5)/(vh*.3)); li.style.setProperty("--on",k.toFixed(3)); });
    /* stacked sheets */
    deck.forEach((c,i)=>{ const n=deck[i+1]; if(!n) return; const a=c.getBoundingClientRect(), b=n.getBoundingClientRect(); if(!inView(a,100)) return; const k=clamp(1-(b.top-a.top)/Math.max(1,c.offsetHeight)); c.style.transform=`perspective(1400px) scale(${(1-k*.07).toFixed(4)}) rotateX(${(-k*7).toFixed(2)}deg)`; c.style.setProperty("--dim",(k*.55).toFixed(3)); });
    wave(now); shield(now);
  }

  /* ---------- Canvas: ground wave behind the numbers ---------- */
  function fit(c,cap=1.5){ const d=Math.min(devicePixelRatio||1,cap), w=Math.round(c.clientWidth*d), h=Math.round(c.clientHeight*d); if(c.width!==w||c.height!==h){ c.width=w; c.height=h; } return {g:c.getContext("2d"),w,h,d}; }
  const wc=$("#waveCanvas"), sc=$("#shieldCanvas");
  function wave(now){
    const r=wc.getBoundingClientRect(); if(!inView(r)||!r.height) return;
    const {g,w,h,d}=fit(wc,1), T=now/1000; g.clearRect(0,0,w,h);
    for(let z=1;z<30;z++){ const s=1/(z*.085+.28), yy=h*.14+s*h*.2; if(yy>h+20) continue;
      for(let x=-34;x<=34;x++){ const X=w/2+x*s*w*.022, v=Math.sin(x*.34+T*.9)+Math.cos(z*.42-T*1.1+mouse.nx*2), Y=yy-v*s*11*d; if(X<0||X>w) continue;
        const hot=v>1.72; g.fillStyle=hot?"#FF5C72":`rgba(255,255,255,${(.16+s*.2).toFixed(2)})`; const q=Math.max(1,s*1.25*d)*(hot?1.5:1); g.fillRect(X,Y,q,q); } }
  }
  /* ---------- Canvas: particles gather into the SafeNest shield ---------- */
  const pts=(()=>{
    const P=[], R=Math.random, add=(x,y,c,z=0)=>{ const a=R()*6.28, b=Math.acos(2*R()-1), m=34+R()*46; P.push({x:x-24,y:y-24,z:z+(R()-.5)*1.6,c,sx:Math.sin(b)*Math.cos(a)*m,sy:Math.sin(b)*Math.sin(a)*m*.7,sz:Math.cos(b)*m,d:R()*.45,px:0,py:0}); };
    const path=(s,n,c,z)=>{ const e=document.createElementNS("http://www.w3.org/2000/svg","path"); e.setAttribute("d",s); const L=e.getTotalLength(); for(let i=0;i<n;i++){ const q=e.getPointAtLength(L*i/n); add(q.x+(R()-.5)*.5,q.y+(R()-.5)*.5,c,z); } return e; };
    const S="M24 3 L41 9.5 V24 C41 35 34 42 24 45 C14 42 7 35 7 24 V9.5 Z";
    path(S,820,0,2); path(S,560,0,-2); path("M15 17.5 L24 12.5 L33 17.5",150,1,3); path("M13.5 28.5 Q24 35.5 34.5 28.5",150,0,3); path("M15.5 32.5 Q24 38 32.5 32.5",120,0,3);
    for(let i=0;i<150;i++){ const a=R()*6.28, q=Math.sqrt(R()); add(24+Math.cos(a)*q*3.4,22.5+Math.sin(a)*q*4.3,1,3+R()*1.5); }
    const p2=new Path2D(S), cx=document.createElement("canvas").getContext("2d"); let n=0; while(n<700){ const x=7+R()*34,y=3+R()*42; if(cx.isPointInPath(p2,x,y)){ add(x,y,2,-1.5+R()*3); n++; } }
    return P; })();
  function shield(now){
    const r=sc.getBoundingClientRect(); if(!inView(r)) return;
    const {g,w,h,d}=fit(sc), vh=innerHeight, p=span(vh*.95-r.top,0,vh*.95), T=now/1000; g.clearRect(0,0,w,h);
    const ry=Math.sin(T*.35)*.45+mouse.nx*.9, rx=mouse.ny*.5, cy=Math.cos(ry), sy=Math.sin(ry), cxr=Math.cos(rx), sxr=Math.sin(rx);
    const small=innerWidth<1000, V=innerHeight*d, k=small?Math.min(w*.0155,V*.0095):Math.min(w*.0088,h*.0138), ox=small?w*.5:w*(isRtl()?.74:.26), oy=small?V*.66:h*.68, mxp=(mouse.x-r.left)*d, myp=(mouse.y-r.top)*d;
    pts.forEach(q=>{
      const e=io(clamp((p-q.d)/.55)), x=mix(q.sx,q.x,e), y=mix(q.sy,q.y,e), z=mix(q.sz,q.z,e);
      const X=x*cy+z*sy, Z=-x*sy+z*cy, Y=y*cxr-Z*sxr, Z2=y*sxr+Z*cxr, s=90/(90-Z2); let px=ox+X*k*s, py=oy+Y*k*s;
      const dx=px-mxp, dy=py-myp, m=Math.hypot(dx,dy), R=90*d; const f=m<R?(1-m/R)*46*d:0; q.px=mix(q.px,m?dx/m*f:0,.14); q.py=mix(q.py,m?dy/m*f:0,.14);
      const a=clamp(.25+e*.6+Z2*.02,.06,1)*(q.c===2?.28:1); g.fillStyle=q.c===1?`rgba(255,70,95,${a})`:`rgba(255,255,255,${a})`; const z_=Math.max(1,2.1*s*d); g.fillRect(px+q.px,py+q.py,z_,z_);
    });
  }

  /* ---------- Lahore clock ---------- */
  const clock=$("#clock"), tick=()=>{ clock.textContent=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Karachi",hour:"2-digit",minute:"2-digit",second:"2-digit",weekday:"short",day:"numeric",month:"short"}).format(new Date()); };
  tick(); setInterval(tick,1000);

  /* ---------- Smooth wheel. Only on the landing page: a stopped Lenis would
     block native scrolling in the dashboard, so it is destroyed elsewhere. ---------- */
  let lenis=null, lr=0;
  const kill=()=>{ if(!lenis) return; cancelAnimationFrame(lr); try{ lenis.destroy(); }catch(e){} lenis=window.__lenis=null; root.classList.remove("lenis","lenis-smooth","lenis-stopped","lenis-scrolling"); };
  if(window.Lenis && fine) setInterval(()=>{
    const want=!motionOff() && ui.view==="landing" && $("#menuOverlay").hidden && !document.body.classList.contains("lightbox-open") && !document.body.classList.contains("loader-lock");
    if(want && !lenis){ lenis=window.__lenis=new Lenis({lerp:.085,smoothWheel:true}); const raf=x=>{ if(!lenis) return; lenis.raf(x); lr=requestAnimationFrame(raf); }; lr=requestAnimationFrame(raf); }
    else if(!want) kill();
  },200);

  /* ---------- Cursor ---------- */
  if(fine){
    const dot=$("#cursorDot"), ring=$("#cursorRing"), label=$("#cursorLabel"); let rx=-100, ry=-100, seenOnce=false;
    addEventListener("mousemove",e=>{
      if(!seenOnce){ seenOnce=true; rx=e.clientX; ry=e.clientY; }
      document.body.classList.toggle("has-cursor",!motionOff() && ui.view==="landing");
      dot.style.left=e.clientX+"px"; dot.style.top=e.clientY+"px";
      const el=e.target.closest ? e.target : document.body, view=el.closest(".work-media"), pull=el.closest(".rail"), link=el.closest("a,button,input,select,textarea,label,summary");
      ring.classList.toggle("is-view",!!view||(!!pull&&!link)); ring.classList.toggle("is-hover",!!link&&!view); label.textContent=view?t("lb_view"):pull&&!link?"\u2194":"";
    },{passive:true});
    (function loop(){ rx=mix(rx,mouse.x,.3); ry=mix(ry,mouse.y,.3); ring.style.left=rx+"px"; ring.style.top=ry+"px"; if(motionOff()||ui.view!=="landing") document.body.classList.remove("has-cursor"); requestAnimationFrame(loop); })();
  }

  /* ---------- Hero product in real 3D: orbits, then the camera flies into the screen ---------- */
  const box=$("#laptopStage");
  async function laptop(){
    try{
      const THREE=await import("three"), {GLTFLoader}=await import("./assets/vendor/loaders/GLTFLoader.js");
      const R=new THREE.WebGLRenderer({antialias:true,alpha:true}); R.setPixelRatio(Math.min(devicePixelRatio||1,1.75)); R.outputColorSpace=THREE.SRGBColorSpace; R.toneMapping=THREE.ACESFilmicToneMapping; R.toneMappingExposure=1.15; box.appendChild(R.domElement);
      const sc3=new THREE.Scene(), cam=new THREE.PerspectiveCamera(30,1.3,.1,300);
      sc3.add(new THREE.HemisphereLight(0xffffff,0x3a3a3a,1.1));
      const L=(c,i,x,y,z)=>{ const l=new THREE.DirectionalLight(c,i); l.position.set(x,y,z); sc3.add(l); return l; };
      L(0xffffff,2.6,18,30,26); L(0xffffff,2.2,-24,12,-18); const red=new THREE.PointLight(0xff2244,900,90); sc3.add(red);
      const b64=await (await fetch("assets/laptop-model.txt")).text(), bin=atob(b64.replace(/\s+/g,"")), by=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) by[i]=bin.charCodeAt(i);
      const model=(await new GLTFLoader().parseAsync(by.buffer,"")).scene;
      const M={lid:[0x9a9c9f,.9,.32],base:[0xa2a4a7,.9,.34],inner:[0x8c8e91,.85,.42],keyboard:[0x17181a,.4,.55],"screen-frame":[0x0b0c0d,.6,.35],camera:[0x222528,.5,.4],logo:[0x6a6a6a,.9,.3],legs:[0x1a1b1c,.3,.7]};
      model.traverse(n=>{ if(n.isMesh&&M[n.name]) n.material=new THREE.MeshStandardMaterial({color:M[n.name][0],metalness:M[n.name][1],roughness:M[n.name][2]}); });
      const shots=await Promise.all([1,2,3,4].map(async i=>{ const m=new Image(); m.src=`assets/media/screen-${i}.jpg`; await m.decode().catch(()=>{}); return m; }));
      const cv=document.createElement("canvas"); cv.width=1428; cv.height=975; const c2=cv.getContext("2d"), tex=new THREE.CanvasTexture(cv); tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=8;
      const put=(m,y)=>c2.drawImage(m,0,y,1428,975); put(shots[0],0); tex.needsUpdate=true;
      const scr=new THREE.Mesh(new THREE.PlaneGeometry(27.7,18.9),new THREE.MeshBasicMaterial({map:tex,toneMapped:false})); scr.position.set(0,9.9,.04); model.add(scr);
      const G=new THREE.Group(); G.add(model); model.position.set(0,-8.6,-8); sc3.add(G);
      let w=0,h=0; const size=()=>{ w=box.clientWidth; h=box.clientHeight; if(w&&h){ R.setSize(w,h,false); cam.aspect=w/h; } }; size(); new ResizeObserver(size).observe(box);
      box.classList.add("is-live");
      const clk=new THREE.Clock(), A=new THREE.Vector3(), B=new THREE.Vector3(), tA=new THREE.Vector3(0,1.6,0), tB=new THREE.Vector3(0,1.3,-7.96), look=new THREE.Vector3(); let shot=0, nextAt=4, tx=0, ty=0; const tan=Math.tan(15*Math.PI/180);
      (function draw(){
        requestAnimationFrame(draw); if(ui.view!=="landing"||document.hidden||!w||!inView(box.getBoundingClientRect())) return;
        const T=clk.getElapsedTime(), q=motionOff(), k=q?0:io(span(H.p,.08,.97)), vw=Math.max(200,w-H.hidden), va=vw/h;
        tx=mix(tx,mouse.nx,.05); ty=mix(ty,mouse.ny,.05);
        /* showreel on the laptop: screens push up, one after another */
        if(!q&&T>nextAt){ const s=(T-nextAt)/.9, e=io(clamp(s)); put(shots[shot],-975*e); put(shots[(shot+1)%4],975*(1-e)); tex.needsUpdate=true; if(s>=1){ shot=(shot+1)%4; nextAt=T+3.1; } }
        G.rotation.y=q?-.34:(-.42+Math.sin(T*.4)*.16+tx*.5)*(1-k); G.rotation.x=q?.04:(.05+ty*.22)*(1-k); G.position.y=q?0:Math.sin(T*.8)*.5*(1-k);
        A.set(0,7,Math.max(50,80/va)); const full=Math.max(9.45,13.85/va); B.set(0,1.3,-7.96+full/tan*1.02); /* whole screen in frame */
        cam.position.lerpVectors(A,B,k); look.lerpVectors(tA,tB,k); cam.lookAt(look);
        cam.setViewOffset(w,h,(isRtl()?1:-1)*H.hidden/2,0,w,h); cam.updateProjectionMatrix();
        red.position.set(Math.sin(T*.6)*26,8,-16); red.intensity=900*(1-k); R.render(sc3,cam);
      })();
    }catch(err){ console.warn("3D laptop fallback",err); }
  }
  const boot=()=>("requestIdleCallback" in window) ? requestIdleCallback(laptop,{timeout:1500}) : setTimeout(laptop,300);
  if(document.body.classList.contains("loader-lock")){ const mo=new MutationObserver(()=>{ if(!document.body.classList.contains("loader-lock")){ mo.disconnect(); root.classList.add("ready"); } }); mo.observe(document.body,{attributes:true,attributeFilter:["class"]}); }
  else root.classList.add("ready");
  boot();

  addEventListener("resize",()=>{ measure(); railDirty=true; });
  addEventListener("load",()=>{ measure(); railDirty=true; });
  if(document.fonts) document.fonts.ready.then(measure);
  window.Motion={split:()=>{ split(); railDirty=true; },refresh:()=>{ measure(); railDirty=true; }};
  split(); requestAnimationFrame(frame);
})();

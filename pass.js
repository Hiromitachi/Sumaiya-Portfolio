function attachBadge(card){
  if(!prefersReduced){card.onpointermove=e=>{const b=card.getBoundingClientRect();card.style.transform="perspective(950px) rotateX("+(0.5-(e.clientY-b.top)/b.height)*15+"deg) rotateY("+((e.clientX-b.left)/b.width-.5)*20+"deg)"};card.onpointerleave=card.onpointercancel=card.onpointerup=()=>card.style.transform=""}
  const mount=card.closest('.badgeRig'),load=mount.querySelector('.badgeLoad'),cord=mount.querySelector('.strap');
  mount.parentElement.querySelector(".showBio").onclick=()=>{const panel=document.querySelector(".portfolioNote");panel.tabIndex=-1;panel.focus({preventScroll:true});panel.scrollIntoView({block:"start",behavior:prefersReduced?"instant":"smooth"})};
  const pieces=[...load.querySelectorAll('.charm')].map((node,i)=>({node,v:0,a:0,f:[76,95,63][i]}));
  let x=0,y=0,vx=0,vy=0,flipped=false,pull=null,raf=0,last=0,hitAt=-500,swallow=false;
  const clamp=(v,n)=>Math.max(-n,Math.min(n,v));
  function chime(){
    if(performance.now()-hitAt<123)return;
    hitAt=performance.now();sfx('keys');
  }
  function kick(i=1,force=2){

    pieces.forEach((p,j)=>p.v+=force*(i===j?76:(j>i?-36:40)));chime();wake()
  }
  function tick(ms){
    raf=0;if(!card.isConnected)return;
    const dt=Math.min(.034,(ms-last)*.001||.016);last=ms;
    if(!pull){
      vx+=(-x*91-vx*7.6)*dt;vy+=(-y*165-vy*12)*dt;
      x+=vx*dt;y+=vy*dt;
      if(Math.abs(x)<.25&&Math.abs(vx)>25)chime()
    }
    const angle=Math.atan2(-x,31+y)*180/Math.PI;
    cord.style.transform='rotate('+angle+'deg) scaleY('+Math.hypot(x,31+y)/31+')';
    load.style.transform='translate('+x+'cqw,'+y+'cqw) rotate('+angle*.57+'deg)';
    let speed=Math.abs(x)+Math.abs(y)+Math.abs(vx)+Math.abs(vy);
    for(let i=0;i<3;i++){
      const p=pieces[i],prev=p.a;
      if(pull?.piece===i){p.a=clamp(pull.dx*2.1,48);p.v=0}
      else{
        p.v+=(-p.a*p.f-p.v*4.55+vx*3.8+(i-1)*vy*2.15)*dt;
        p.a=clamp(p.a+dt*p.v,55);
        if(p.a*prev<0&&Math.abs(p.v)>62)chime();
      }
      p.node.style.setProperty('--tilt',p.a+'deg');
      speed+=Math.abs(p.a)+Math.abs(p.v)
    }
    if((pull||speed>.14)&&!prefersReduced)wake();
    else if(!pull){load.style.transform='';cord.style.transform='';pieces.forEach(p=>p.node.style.removeProperty('--tilt'))}
  }
  function wake(){if(!raf&&!prefersReduced)raf=requestAnimationFrame(tick)}
  function flip(){
    flipped=!flipped;card.setAttribute('aria-pressed',String(flipped));
    card.querySelector('.frontPass').setAttribute('aria-hidden',String(flipped));
    card.querySelector('.backPass').setAttribute('aria-hidden',String(!flipped));kick(1,flipped?2:-2)
  }
  mount.addEventListener('pointerdown',e=>{
    if(pull||e.button!==0)return;
    const el=e.target.closest('.charm,#idCard,.strap,.snap');if(!el)return;
    e.stopPropagation();swallow=false;
    pull={el,id:e.pointerId,x0:e.clientX,y0:e.clientY,px:x,py:y,w:mount.clientWidth,dx:0,piece:pieces.findIndex(p=>p.node===el),t:performance.now()};
    vx=vy=0;el.setPointerCapture(e.pointerId);mount.classList.add('caught');wake()
  });
  mount.addEventListener('pointermove',e=>{
    if(!pull||pull.id!==e.pointerId)return;
    const dx=(e.clientX-pull.x0)*100/pull.w,dy=(e.clientY-pull.y0)*100/pull.w;
    if(!swallow&&Math.hypot(dx,dy)<1.7)return;
    if(!swallow){swallow=true;chime()}
    const t=performance.now(),step=Math.max(.014,(t-pull.t)*.001);
    pull.t=t;pull.dx=dx;
    if(pull.piece<0){
      let nx=14*Math.tanh((dx+pull.px)/14),ny=Math.max(-7,20*Math.tanh((dy+pull.py)/20));
      vx=clamp((nx-x)/step,88);vy=clamp((ny-y)/step,80);
      x=nx;y=ny;
    }
    if(prefersReduced)tick(t)
  });
  function release(e){
    if(!pull||pull.id!==e.pointerId)return;
    const {piece}=pull;pull=null;mount.classList.remove('caught');
    if(swallow)kick(piece<0?1:piece,x<0?-1.8:1.8);
    if(prefersReduced){x=y=vx=vy=0;pieces.forEach(p=>p.a=p.v=0);tick(performance.now())}
    wake()
  }
  for(let type of ['lostpointercapture','pointercancel','pointerup'])mount.addEventListener(type,release);
  mount.addEventListener('click',e=>{
    e.stopPropagation();
    if(swallow){swallow=false;return}
    if(e.target.closest('#idCard'))flip();
    else kick(pieces.findIndex(p=>p.node===e.target.closest('.charm')),3.4)
  });
  mount.addEventListener('keydown',e=>{
    if(e.key!=='Enter'&&e.key!==' ')return;
    e.preventDefault();if(e.target===card)flip();else kick(pieces.findIndex(p=>p.node===e.target),3)
  });
  if(!prefersReduced){x=-5;vy=12;pieces[2].v=-105;wake()}
}
// Show only once the caption actually enters the viewport.
let badgeHintSeen=false;
function showBadgeHint(group){
 const hint=group.querySelector('.pullCaption'),key='sumaiya.badgeHint.v1';
 if(!hint||badgeHintSeen)return;
 try{if(localStorage.getItem(key)==='1')return}catch{}
 hint.hidden=false;
 const observer=new IntersectionObserver(entries=>{
   if(!hint.isConnected){observer.disconnect();return}
   if(!entries.some(entry=>entry.intersectionRatio>=.8))return;
   observer.disconnect();
   badgeHintSeen=true;
   try{localStorage.setItem(key,'1')}catch{}
   const dismiss=()=>{
     if(hint.style.visibility==='hidden')return;
     hint.style.visibility='hidden';
     group.removeEventListener('pointerdown',dismiss,true);
     group.removeEventListener('keydown',dismiss,true);
   };
   group.addEventListener('pointerdown',dismiss,true);
   group.addEventListener('keydown',dismiss,true);
   setTimeout(dismiss,3500);
 },{threshold:.8});
 observer.observe(hint);
}
function presentAbout(card){
 const group=card.closest('.portfolioGroup'),guide=document.createElement('button');
 group.inert=true;group.classList.add('waiting');
 guide.className='aboutGuide';guide.innerHTML='<span>Meet Sumaiya →</span>';
 guide.setAttribute('aria-label','Meet Sumaiya');guide.setAttribute('aria-expanded','false');
 group.before(guide);visitSumaiya(guide);guide.focus({preventScroll:true});
 if(!prefersReduced){
   const start=boxes[0].getBoundingClientRect(),end=guide.getBoundingClientRect();
   const x=start.left+start.width/2-end.left-end.width/2,y=start.top+start.height/2-end.top-end.height/2;
   guide.animate([{translate:x+'px '+y+'px',scale:.25},{translate:x*.42+'px '+(y*.45-65)+'px',scale:.8,offset:.53},{translate:'0px 0px',scale:1}],{duration:590,easing:'cubic-bezier(.25,.65,.3,1)'})
 }
 guide.onclick=e=>{
   e.stopPropagation();sfx('jump');
   if(guide.classList.contains("aside")){if(!prefersReduced)guide.animate([{rotate:"0deg"},{rotate:"-7deg",scale:1.05},{rotate:"4deg"},{rotate:"0deg"}],{duration:540});return}
   guide.classList.add('aside');guide.setAttribute('aria-label','Wave to Sumaiya');guide.setAttribute('aria-expanded','true');
   group.inert=false;group.classList.remove('waiting');attachBadge(card);showBadgeHint(group);animateCounts(group);
   if(!e.detail)card.focus({preventScroll:true})
 };
}
function playPack(pack){
 let hold,dragged=false;
 const tiles=[...pack.querySelectorAll('.skillSticker')];
 function jiggle(power){
   if(prefersReduced)return;
   tiles.forEach((el,i)=>el.animate([{rotate:'0deg',translate:'0 0'},{rotate:(i%2?-1:1)*power+'deg',translate:'0 -9%'},{rotate:'0deg',translate:'0 0'}],{duration:335,delay:i*22}))
 }
 pack.onpointerdown=e=>{
   if(e.button||hold)return;
   dragged=false;hold={x:e.clientX,y:e.clientY,id:e.pointerId};
 };
 pack.onpointermove=e=>{
   if(!hold||e.pointerId!==hold.id)return;
   const dx=e.clientX-hold.x,dy=e.clientY-hold.y;
   if(!dragged&&Math.hypot(dx,dy)<6)return;
   if(!dragged){pack.setPointerCapture(e.pointerId);jiggle(8);pack.classList.add('moving');dragged=true}
   const compact=innerWidth<=900||innerHeight<645,limit=compact?Math.max(14,(pack.parentElement.clientWidth-pack.clientWidth)*.38):110,x=limit*Math.tanh(dx/limit),y=compact&&dy<0?20*Math.tanh(dy/20):64*Math.tanh(dy/64);
   pack.style.transform='perspective(850px) translate('+x+'px,'+y+'px)'+(prefersReduced?'':' rotateZ('+x*.085+'deg) rotateX('+(-y*.17)+'deg) rotateY('+x*.14+'deg)')
 };
 function end(e){
   if(!hold||hold.id!==e.pointerId)return;hold=null;
   pack.classList.remove('moving');pack.style.transform='';
   if(dragged){jiggle(14);sfx('click')}
 }
 pack.onpointerup=pack.onpointercancel=end;
 pack.onlostpointercapture=e=>{if(e.target===pack)end(e)};
 pack.addEventListener('click',e=>{
   if(dragged&&e.detail){e.stopPropagation();dragged=false;return}
   if(!e.target.closest('.skillSticker')){jiggle(16);sfx('jump')}
 },true);
}

// Render the front-view illustration on a shaped portrait surface.
function visitSumaiya(guide){
 const frame=document.createElement('div');
 frame.className='sumaiyaArt';
 frame.innerHTML='<div class="halo"></div><i aria-hidden="true">✦</i><i aria-hidden="true">✦</i>';
 guide.prepend(frame);
 const img=new Image();img.src='sumaiya.png';img.alt='Sumaiya';img.draggable=false;
 frame.append(img);
 const map=document.createElement('canvas'),ctx=map.getContext('2d');
 map.width=map.height=isMobile()?560:860;
 ctx.scale(map.width/1254,map.height/1254);
 let draw,raf=0,x=0,y=0,u=0,v=0,dispose=()=>{};
 const abort=new AbortController();
 const watch=new MutationObserver(()=>{
   if(!guide.isConnected){abort.abort();cancelAnimationFrame(raf);dispose();watch.disconnect()}
 });
 watch.observe(contentLayer,{childList:true});
 const eyes=[
  [551,396,new Path2D('M498 398 C499 373 569 356 599 416 Q498 428 498 398Z')],
  [739,399,new Path2D('M699 417 C718 367 786 367 793 399 Q799 430 699 417Z')]
 ];
 function paint(){
   ctx.clearRect(0,0,1254,1254);ctx.drawImage(img,0,0,1254,1254);
   for(const [cx,cy,opening] of eyes){
     ctx.save();ctx.clip(opening);
     const white=ctx.createRadialGradient(cx,cy+11,3,cx,cy,57);
     white.addColorStop(0,'#fff5f0');white.addColorStop(.8,'#dec5bc');white.addColorStop(1,'#916e61');
     ctx.fillStyle=white;ctx.fillRect(cx-60,cy-30,120,65);
     const px=cx+13*x,py=cy+6*y;
     ctx.save();ctx.translate(px,py);ctx.beginPath();ctx.arc(0,0,26,0,Math.PI*2);ctx.clip();
     ctx.fillStyle='#321b11';ctx.fillRect(-27,-27,54,54);
     ctx.drawImage(img,-cx,-cy,1254,1254);
     ctx.restore();
     const shade=ctx.createLinearGradient(0,cy-23,0,cy+10);
     shade.addColorStop(0,'#240e09a0');shade.addColorStop(.5,'#37160f1c');shade.addColorStop(1,'#37160f00');
     ctx.fillStyle=shade;ctx.fillRect(cx-60,cy-30,120,65);ctx.restore()
   }
 }
 function update(){
   raf=0;if(!guide.isConnected||!draw)return;
   x+=(u-x)*.28;y+=(v-y)*.28;paint();draw();
   if(Math.abs(u-x)+Math.abs(v-y)>.008)raf=requestAnimationFrame(update)
 }
 function gaze(e){

   const r=guide.getBoundingClientRect();
   u=Math.tanh((e.clientX-r.left-r.width*.51)/(r.width*.52));
   v=Math.tanh((e.clientY-r.top-r.height*.32)/(r.height*.48));
   if(!raf)raf=requestAnimationFrame(update)
 }
 for(const event of ['pointermove','pointerdown'])window.addEventListener(event,gaze,{signal:abort.signal,passive:true});
 img.decode().then(()=>{
   if(!guide.isConnected)return;
   const surface=document.createElement('canvas');
   if(surface.getContext('webgl2')){
    const T=THREE,gl=new T.WebGLRenderer({canvas:surface,alpha:true});
    const size=isMobile()?512:720;gl.setSize(size,size,false);
    const scene=new T.Scene(),camera=new T.OrthographicCamera(-627,627,627,-627,1,3000);
    camera.position.z=1700;
    const mesh=new T.PlaneGeometry(1254,1254,112,112),pos=mesh.attributes.position;
    for(let i=0;i<pos.count;i++){
      const a=pos.getX(i)-18,b=pos.getY(i)-235;
      const bulge=(w,h,ox=0,oy=0)=>Math.exp(-(((a-ox)/w)**2+((b-oy)/h)**2));
      const skull=210*bulge(315,375),nose=58*bulge(46,75,5,-80);
      const cheeks=30*(bulge(77,64,118,-80)+bulge(77,64,-118,-80));
      const brow=18*bulge(171,37,0,75),lips=27*bulge(92,48,0,-163);
      const hair=68*bulge(100,510,-280,-90)+68*bulge(100,510,280,-90);
      pos.setZ(i,skull+nose+cheeks+brow+lips+hair-60)
    }
    const tex=new T.CanvasTexture(map);tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;
    const mat=new T.MeshBasicMaterial({map:tex,transparent:true}),head=new T.Mesh(mesh,mat);
    scene.add(head);
    draw=()=>{tex.needsUpdate=true;if(!prefersReduced)head.rotation.set(.092*y,.145*x,-.025*x);gl.render(scene,camera)};
    dispose=()=>{mat.dispose();mesh.dispose();tex.dispose();gl.dispose();gl.forceContextLoss()};
    img.replaceWith(surface);
   }else{
     img.replaceWith(map);draw=()=>{if(!prefersReduced)map.style.transform='perspective(900px) rotateY('+x*7+'deg) rotateX('+(-y*5)+'deg)'}
   }
   update()
 }).catch(()=>{if(!img.isConnected)frame.append(img)})
}

const hints=['Drag the claw or tap a box.','Give the balls a toss!','Pull the cord to change the lighting.','Use the menu to open any box.','Tap Sumaiya in About Me to see her ID.','Try moving the sticker pack in Skills.'];
    const helper=document.getElementById('helper'), hint=document.getElementById('hint');
    let hintIndex=0,hintTimer;
    function showHint(i){
      hintIndex=i;hint.textContent=hints[i];helper.classList.add('talking');
      clearTimeout(hintTimer);hintTimer=setTimeout(()=>helper.classList.remove('talking'),3600);
    }
    helper.onclick=()=>{sfx('jump');showHint((hintIndex+1)%hints.length)};
    function centerKeyword(el){
      const row=el.parentElement;
      for(const [key,value] of Object.entries({left:el.offsetLeft,top:el.offsetTop,width:el.offsetWidth,height:el.offsetHeight}))row.style.setProperty("--mark-"+key,value+"px");
      row.scrollTo({left:el.offsetLeft+(el.offsetWidth-row.clientWidth)/2,behavior:prefersReduced?'instant':'smooth'});
    }
    new ResizeObserver(()=>{const el=document.querySelector('[data-nav][aria-current]');if(el)centerKeyword(el)}).observe(document.querySelector('#navScroll'));
    function activeSection(i){
      document.body.classList.toggle('reading',i!==null);
      document.querySelectorAll('[data-nav]').forEach(el=>{
        if(i!==null&&+el.dataset.nav===i){el.setAttribute('aria-current','page');centerKeyword(el)}
        else el.removeAttribute('aria-current')
      })
    }
    const liftPad=document.querySelector('#gripPad');
    let pulling=null;
    function markTarget(x,y){
      let near=-1,score=1.25;
      for(let i=0;i<boxes.length;i++){
        const p=physics.getBoxPose(i),dx=x-p.x,dy=y-p.y;
        const c=Math.cos(p.angle),s=Math.sin(p.angle);
        const d=Math.hypot((dx*c+dy*s)/(p.W*.62),(dy*c-dx*s)/(p.H*.95));
        if(d<score){score=d;near=i}
      }
      boxes.forEach((el,i)=>el.classList.toggle('aimed',i===near));return near
    }
    liftPad.addEventListener('pointerdown',e=>{
      if(!entered||busy||currentIndex!==null||isWorldTransitioning()||e.button!==0||pulling)return;
      e.preventDefault();e.stopPropagation();sfx('click');
      liftPad.setPointerCapture(e.pointerId);
      pulling={id:e.pointerId,x:e.clientX,y:e.clientY,px:e.clientX,at:performance.now(),speed:0};
      helper.classList.remove('talking');document.body.classList.add('tug');
    });
    liftPad.addEventListener('pointermove',e=>{
      const d=pulling;
      if(!d||d.id!==e.pointerId)return;
      const dx=e.clientX-d.x,dy=e.clientY-d.y,t=performance.now();
      d.speed=d.speed*.56+.44*(e.clientX-d.px)/Math.max(9,t-d.at);d.px=e.clientX;d.at=t;
      const len=Math.max(72,Math.min(innerHeight-clawSpan()*.58,idleRodH()+dy));
      const theta=Math.max(-28,Math.min(28,-dx*.075-d.speed*3.2));
      const mid=Math.max(28,Math.min(innerWidth-28,innerWidth/2+dx));
      swingCtrl.pull(mid+Math.sin(theta*Math.PI/180)*(len+clawSpan()*.5),len,theta);
      d.target=markTarget(e.clientX,e.clientY);
      if(d.target<0&&dy>36)d.target=markTarget(mid,len+clawSpan()*.72);
    });
    function endPull(e){
      const d=pulling;if(!d||d.id!==e.pointerId)return;
      pulling=null;document.body.classList.remove('tug');boxes.forEach(el=>el.classList.remove('aimed'));
      if(e.type==='pointerup'&&d.target>=0){pick(d.target,true);return}
      centerClawIdle();swingCtrl.kick(Math.max(-68,Math.min(68,-d.speed*30))||39);
    }
    for(let event of ['pointerup','pointercancel','lostpointercapture'])liftPad.addEventListener(event,endPull);
    liftPad.addEventListener('click',e=>e.stopPropagation());

    if(simpleView) renderSimple(); else {
    buildBoxes(); physics.init(); centerClawIdle(true); setupNav(); setupIce(); setupWelcome(); setupChain();
    stage.addEventListener('click', closeOnBackground);
    window.addEventListener('resize', onResize);
    }

function renderSimple(){
  document.title='Sumaiya Kalim — Software & Design';
  const rows=(items)=>items.map(([role,place,date,detail,impact])=>
    `<article><h3>${htmlText(role)}</h3><p>${htmlText(place)} · ${htmlText(date)}</p>
     <p>${htmlText(detail)} ${impact&&/^\d+\+/.test(impact)?'<strong>'+htmlText(impact)+'</strong>':''}</p></article>`).join('');
  const projects=document.createElement('template');
  projects.innerHTML=renderProjects();
  document.documentElement.classList.add('plain');
  document.body.innerHTML=`<main id="reader">
    <nav aria-label="Portfolio"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a><a href="./index.html">Play arcade ↗</a></nav>
    <header><img src="${profileImage}" alt="Sumaiya Kalim"><div>
      <span>SOFTWARE &amp; DESIGN</span><h1>Hi, I’m <em>Sumaiya.</em></h1>
      <p>I build web apps and design interfaces. My work ranges from guided speech exercises to tools that help people prepare for interviews.</p>
      <!--resume--><a href="#contact">Get in touch ↓</a></div></header>
    <h2 id="projects">Selected projects</h2><div class="catalog">${projects.content.querySelector('.workList').innerHTML}</div>
    <h2 id="experience">Experience &amp; activities</h2>${rows(expItems)}
    <h2 id="skills">Skills</h2><p>${Object.values(skills).map(s=>htmlText(s.name)).join(' · ')}</p>
    <h2 id="education">Education</h2>${rows(eduItems)}
    <h2>My design</h2><p>I’m putting my design collection together. Check back soon.</p>
    <h2 id="contact">Let’s connect</h2><footer><a href="mailto:sumaiyakalim18@gmail.com">sumaiyakalim18@gmail.com</a>
    <a href="https://github.com/Hiromitachi">GitHub ↗</a><a href="https://www.linkedin.com/in/sumaiya-kalim-7ab784268/">LinkedIn ↗</a></footer></main>`;
}

const profileImage='portrait.png';
function renderPortfolio() {
      return `
  <div class="contentBase active portfolioContent">
    <div class="reveal portfolioGroup show">
      <div class="lanyardSpace">
       <div class="badgeRig">
        <div class="strap"><i>✳︎ SUMAIYA ✳︎</i></div>
        <div class="badgeLoad">
          <div class="snap"><i></i></div>
          <div id="idCard" role="button" tabindex="0" aria-label="Sumaiya Kalim’s ID. Pull to swing, tap to turn over" aria-pressed="false">
           <div class="idFlip">
            <div class="pass frontPass">
             <div class="passHead"><span>✳︎ &nbsp; CREATIVE LICENSE</span><span>NO. 0026</span></div>
             <div class="passGrid">
              <div class="photoTile"><img src="${profileImage}" draggable="false" alt="Sumaiya in a white jacket surrounded by colorful doodles"><i>SK</i></div>
              <div class="passData"><h2>Sumaiya Kalim</h2>
              <div>Software &amp; Design</div>
              <dl><dt>DEGREE</dt><dd>B.Tech · CS &amp; IT</dd><dt>CLASS</dt><dd>2026</dd><dt>CGPA</dt><dd>8.94 / 10</dd></dl></div>
             </div>
             <div class="footPass"><span class="barPrint"></span><span class="autograph">Sumaiya.</span></div>
            </div>
            <div class="pass backPass" aria-hidden="true">
              <div class="passHead"><span>✳︎ &nbsp; SUMAIYA KALIM</span><span>0026</span></div>
              <h2>Design. Create.<br><em>Engineer.</em></h2>
              <p>I build web apps, design interfaces and explore how AI can help people learn.</p>
              <div class="footPass"><span>JHARKHAND, INDIA</span><span>2026</span></div>
            </div>
           </div>
          </div>
          <div class="keyBundle">
            <svg viewBox="0 0 400 207" aria-label="Keychains" role="group">
             <defs>
              <linearGradient id="ringSteel" x1=".27" x2=".8" y2="1">
               <stop stop-color="#282459"/><stop offset=".12" stop-color="#989fcc"/><stop offset=".23" stop-color="white"/><stop offset=".37" stop-color="#727797"/><stop offset=".46" stop-color="#302863"/><stop offset=".52" stop-color="#afbaf8"/><stop offset=".64" stop-color="white"/><stop offset=".83" stop-color="#6a72b0"/><stop offset=".95" stop-color="#c6bfff"/><stop offset="1" stop-color="#656087"/>
              </linearGradient>
              <linearGradient id="pom" x1=".25" x2=".75" y2="1"><stop stop-color="#f6ffa0"/><stop offset=".32" stop-color="#e8ff4d"/><stop offset="1" stop-color="#aecb1c"/></linearGradient>
              <linearGradient id="juice" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#ffb754"/><stop offset=".42" stop-color="#ff7d21"/><stop offset="1" stop-color="#ff5919"/></linearGradient>
              <radialGradient id="orb" fx=".31" fy=".25"><stop stop-color="#efffff"/><stop offset=".38" stop-color="#a8efff"/><stop offset=".68" stop-color="#88cbff"/><stop offset=".95" stop-color="#7471ee"/><stop offset="1" stop-color="#4644a5"/></radialGradient>
              <path id="petal" d="M0 -5 C-5 -5 -17 -29 -16 -39 C-14 -60 14 -60 16 -39 C17 -28 6 -5 0 -5Z"/>
              <g id="spokes">${Array.from({length:8},(_,i)=>'<use href="#petal" transform="rotate('+45*i+')"/>').join('')}</g>
              <g id="link"><rect x="-7" y="0" width="14" height="30" rx="7" fill="none" stroke="#434585" stroke-width="6"/><rect x="-7" y="0" width="14" height="30" rx="7" fill="none" stroke="url(#ringSteel)" stroke-width="5"/></g>
             </defs>
             <path d="M185 22A18 18 0 1 1 215 22" stroke="#292454" stroke-width="10" fill="none"/>
             <circle cx="200" cy="12" r="18" fill="none" stroke="url(#ringSteel)" stroke-width="8"/>
             <g transform="translate(185 21)">
             <g class="charm" style="--rest:47deg" tabindex="0" role="button" aria-label="Design flower charm">
               <use href="#link"/><path d="M0 25v17" stroke="#7771d9" stroke-width="7" stroke-linecap="round"/>
               <g transform="translate(0 94) rotate(-61)">
                <use href="#spokes" stroke="#4645a5" stroke-width="15" fill="#6060db" transform="translate(-2 4)"/>
                <use href="#spokes" stroke="#8a88f8" stroke-width="13" fill="#8786ff"/>
                <use href="#spokes" fill="url(#pom)" stroke="#f4ffab" stroke-width="1.5"/>
                <rect x="-43" y="-14" width="86" height="28" rx="14" fill="#615bd9"/>
                <text x="0" y="6" fill="#fff" text-anchor="middle" font-size="18" font-family="Titan">Design</text>
               </g>
             </g></g>
             <g transform="translate(216 21)">
              <g class="charm" style="--rest:-46deg" role="button" tabindex="0" aria-label="Engineer tag">
               <use href="#link"/><path d="M0 21V44" stroke="url(#ringSteel)" stroke-width="7" stroke-linecap="round"/>
               <g transform="translate(0 98) rotate(90)">
                <rect x="-65" y="-17" width="144" height="46" rx="22" fill="#c85315" transform="translate(4 -3)"/>
                <rect x="-65" y="-19" width="144" height="46" rx="22" fill="url(#juice)" stroke="#ffc580" stroke-width="2"/>
                <circle cx="-53" cy="4" r="5" fill="#c25913" stroke="#ffdda7" stroke-width="2"/>
                <text x="14" y="12" fill="#ae4321" text-anchor="middle" font-size="23" font-family="Titan" letter-spacing="-.6">Engineer</text>
                <text x="14" y="10" fill="white" text-anchor="middle" font-size="23" font-family="Titan" letter-spacing="-.6">Engineer</text>
                <path d="M-43 -15H52" stroke="#ffdcac" stroke-width="2" stroke-linecap="round"/>
               </g>
              </g></g>
             <g transform="translate(200 29)">
             <g class="charm" style="--rest:3deg" role="button" tabindex="0" aria-label="Create medallion">
              <use href="#link"/><use href="#link" transform="translate(0 23) scale(.68 1)"/>
              <path d="M0 46V67" stroke="#5a64aa" stroke-width="8" stroke-linecap="round"/>
              <circle cy="111" r="52" fill="#e0ecff" stroke="url(#ringSteel)" stroke-width="5"/>
              <circle cy="111" r="47" fill="url(#orb)" stroke="#fcfdff" stroke-width="1.5"/>
              <path d="M-38 133 Q-19 109 -8 129 T38 128Q2 182 -38 133" fill="#c2fb66" opacity=".69"/>
              <path d="M-32 86 Q-7 57 23 78" stroke="#fff" stroke-width="5" stroke-opacity=".74" fill="none" stroke-linecap="round"/>
              <text y="120" transform="rotate(-12 0 112)" text-anchor="middle" font-size="24" fill="#293194" font-family="Titan" letter-spacing="-1">Create</text>
              <path d="M25 84l2 5 5 2-5 2-2 6-2-6-5-2 5-2z" fill="white"/>
             </g></g>
            </svg>
          </div>
        </div>
       </div>
       <div hidden class="pullCaption">Pull to swing · Tap to flip</div><button class="showBio" type="button">Read about me ↓</button>
      </div>

      <div class="paper portfolioNote">
        <div class="kicker">01 / About me</div>
        <div class="headline">Hi, I'm <em>Sumaiya.</em></div>
        <div class="sub">I’m a Computer Science and Information Technology graduate who builds web apps and designs interfaces.</div>
        <div class="rule"></div>
        <div class="twoCol">
          <div>
            <p class="tiny">I work with Python, JavaScript and Figma. My projects range from guided speech exercises to an AI interview coach that helps people spot gaps in their skills.</p>
            <p class="tiny">I also make graphics and infographic videos. Lately I’ve been exploring natural language processing and cloud computing with Azure.</p>
          </div>
          <div>
            <div class="statGrid">
              ${counterHTML(8.94, 'CGPA / 10', '', 2)}
              <div class="counterCard"><div class="counterVal">2026</div><div class="tiny">Graduation year</div></div>
              ${counterHTML(workProjects.length, 'Featured projects')}
              ${counterHTML(2, 'Hackathons joined')}
            </div>
          </div>
        </div>
        <div class="rule"></div><!--resume--><button class="projectJump" data-project-jump>Explore my projects ↗</button>
      </div>
    </div>
  </div>`;
    }

    function renderExperience() {
      return `
  <div class="contentBase active expContent"><div class="reveal timelineWrap show"><div class="paper timelinePaper">
    <div class="kicker">02 / Experience & Activities</div>
    <div class="headline">Experience <em>&</em> Activities</div>
    <div class="sub">Graphic design, visual communication and two team hackathons.</div>
    <div class="timelineCols">
      <div>
        <div class="sectionTitle">Work experience</div>
        <div class="timeline">
          ${expItems.slice(0,3).map(([role, org, date, desc, impact], idx) => `<div class="timelineCard"><div class="miniHead"><strong>${htmlText(role)}</strong><span class="when">${htmlText(date)}</span></div><div class="tiny" style="font-weight:800;margin-top:4px">${htmlText(org)}</div><p class="tiny">${htmlText(desc)}</p>
</div>`).join('')}
        </div>
      </div>
      <div>
        <div class="sectionTitle">Hackathons</div>
        <div class="workList">
          <div class="workItem"><strong>Smart India Hackathon</strong><p class="tiny">Worked with a team to develop a technical solution to a shared problem.</p></div>
          <div class="workItem"><strong>Nirman 2.0 · Silicon University</strong><p class="tiny">Built AlumniConnect, a networking platform for alumni, in February and March 2025.</p></div>
          <div class="statGrid">${counterHTML(40, 'SOA Photography Club assets', '', 0, '+')} ${counterHTML(15, 'Namastey Yatri designs', '', 0, '+')}</div>

        </div>
      </div>
    </div>
  </div></div></div>`;
    }

    function renderEducation() {
      return `
  <div class="contentBase active eduContent"><div class="reveal eduWrap show"><div class="paper eduPaper">
    <div class="kicker">03 / Education</div>
    <div class="headline">Academic <em>foundation</em></div>
    <div class="sub">My studies in computer science, cloud computing and AI.</div>
    <div class="eduCols">
      <div>
        <div class="sectionTitle">Education history</div>
        <div class="eduList">
          ${eduItems.map(([title, school, years, score], i) => `<div class="eduCard"><div class="miniHead"><strong>${htmlText(title)}</strong><span class="when">${htmlText(years)}</span></div><div class="tiny" style="font-weight:800;margin-top:4px">${htmlText(school)}</div><div class="rule"></div><div class="counterVal" style="font-size:${i === 0 ? '30px' : '26px'}"><span class="count" data-end="${i === 0 ? 8.94 : i === 1 ? 81 : 85.5}" data-decimals="${i === 0 ? 2 : 1}">0</span>${i === 0 ? ' / 10' : '%'}</div></div>`).join('')}
        </div>
      </div>
      <div>
        <div class="sectionTitle">Courses and technical training</div>
        <div class="workList">
          ${learningList.map(item => `<div class="workItem"><strong style="font-size:14px">${htmlText(item)}</strong></div>`).join('')}
        </div>
      </div>
    </div>
  </div></div></div>`;
    }

    function renderSkills() {
      skills.mongo={name:'MongoDB',desc:'I use MongoDB to store related information together in documents.',use:'I use it for journal entries in my Journal Web App and for data in AlumniConnect.'};
      const first = skills.py;
      return `
  <div class="contentBase active skillsContent"><div class="reveal skillsWrap show">
    <div class="pinkPack">
      <svg class="hangHole" viewBox="0 0 112 40" aria-hidden="true"><path d="M11 19H36Q40 19 41 14A15.3 15.3 0 0 1 71 14Q72 19 76 19H101A9 9 0 0 1 101 37H11A9 9 0 0 1 11 19Z"/></svg>
      <div class="kitName">Sumaiya’s<br><i>skills</i><small>starter pack</small></div>
      <div class="clearRim">
        <div class="pinkTray">
          ${stickers.map(([k, label], i) => `<button class="skillSticker ${htmlText(k)}" data-skill="${htmlText(k)}" aria-label="${htmlText(skills[k].name)}" title="${htmlText(skills[k].name)}" aria-pressed="${i===0}" aria-controls="skillInfo"><svg viewBox="0 0 48 48" aria-hidden="true">${marks[k]}</svg></button>`).join('')}
        </div>
      </div>
      <div class="packBurst" aria-hidden="true"><b>9<br>tools</b></div>
    </div>

    <div class="paper skillNote">
      <div class="kicker">04 / My Skills</div>
      <div class="headline">My <em>toolkit</em></div>
      <div class="sub">Drag the pack or tap a tool to see how I use it.</div>
      <div class="rule"></div>
      <div class="noteBox" id="skillInfo" aria-live="polite">
        
        <div class="headline" style="font-size:26px">${htmlText(first.name)}</div>
        <p class="tiny">${htmlText(first.desc)}</p>
        <div class="rule"></div>
        <p class="tiny"><strong>Where I use it</strong><br>${htmlText(first.use)}</p>

      </div>
    </div>
  </div></div>`;
    }

    function renderContact() {
      return `
  <div class="contentBase active contactContent"><div class="reveal contactWrap show"><div class="paper postcard">
    <div class="kicker">05 / Contact</div>
    <div class="headline">Let's <em>connect.</em></div>
    <div class="sub">I’m open to software and design roles, freelance projects and collaborations.</div>
    <div class="rule"></div>
    <p class="tiny">Have a project in mind? Tell me what you’re building.</p>
    <div class="contactLinks"><!--resume-->
      <div class="email-actions"><a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=sumaiyakalim18%40gmail.com" target="_blank" rel="noopener noreferrer">sumaiyakalim18@gmail.com ↗</a><button type="button" id="copyEmail" aria-label="Copy email address" title="Copy email address"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg><span>Copy</span></button></div><span id="copyStatus" role="status" class="copy-status"></span>
      <a href="https://github.com/Hiromitachi" target="_blank" rel="noopener noreferrer">GitHub / Hiromitachi ↗</a>
      <a href="https://www.linkedin.com/in/sumaiya-kalim-7ab784268/" target="_blank" rel="noopener noreferrer">LinkedIn / Sumaiya Kalim ↗</a>
    </div>
    <div class="rule"></div>
    <p class="tiny">Jagannathpur, Jharkhand · India</p>
  </div></div></div>`;
    }

    // Add confirmed repository and demo URLs here, using the exact project names.
    const projectLinks = {
      "Journal Web App": { "repo": "https://github.com/Hiromitachi/let-s-journal-app" },
      "AlumniConnect – Government College Alumni Website": {
        "demo": "https://my-alumni-pratikksahoos-projects.vercel.app/"
      },
      "Portfolio Website": {
        "demo": "https://myportfolio-sumaiya.netlify.app/"
      },
      "Linux System Maintenance Suite": {
        "repo": "https://github.com/Hiromitachi/linux-maintenance-project-wipro"
      },
      "Quiz Web App": {
        "demo": "https://hiromitachi.github.io/quiz-app/"
      },
      "Snackify": {
        "demo": "https://snackifyy.netlify.app/"
      },
      "Campus Connect": {
        "demo": "https://campus-connect-phi-six.vercel.app/"
      },
      "Speech Bloom – Speech Therapy Exercise Application": {
        "repo": "https://github.com/Hiromitachi/Speech-Bloom"
      },
      "AI-Based Voice-Enabled Skill Gap Analyzer": {
        
      }
    };
    const projectHosts=new Set(['github.com','campus-connect-phi-six.vercel.app','my-alumni-pratikksahoos-projects.vercel.app','hiromitachi.github.io','myportfolio-sumaiya.netlify.app','snackifyy.netlify.app']);
    function projectURL(raw){
      if(typeof raw!=='string'||raw.length>2048)return '';
      try {
        const u=new URL(raw);
        return u.protocol==='https:' && !u.username && !u.password && !u.port && projectHosts.has(u.hostname) ? htmlText(u.href) : '';
      }catch{return ''}
    }
    function renderProjects() { return `<div class="contentBase active"><div class="reveal timelineWrap show"><div class="paper timelinePaper projectsPaper"><div class="kicker">07 / Projects</div><div class="headline">Things I've <em>built.</em></div><div class="sub">Software projects · ${workProjects.length} featured works</div><div class="workList">${workProjects.map(([name, date, desc, tags], i) => { const item=Object.hasOwn(projectLinks,name)?projectLinks[name]:{};const links={repo:projectURL(item.repo),demo:projectURL(item.demo)}; return `<article class="workItem">${projectArt(i)}<div class="workHead"><strong>${String(i + 1).padStart(2, '0')} / ${htmlText(name)}</strong>${date ? `<span class="when">${htmlText(date)}</span>` : ''}</div><p class="tiny">${htmlText(desc)}</p><div class="tagList">${tags.split('·').map(t => `<span>${htmlText(t.trim())}</span>`).join('')}</div><div class="projectLinks">${links.repo ? `<a href="${links.repo}" target="_blank" rel="noopener noreferrer">Source code ↗</a>` : ''}${links.demo ? `<a href="${links.demo}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>` : ''}${!links.repo && !links.demo ? '<small>Demo currently unavailable</small>' : ''}</div></article>` }).join('')}</div><a class="projectJump" href="https://github.com/Hiromitachi" target="_blank" rel="noopener noreferrer">Browse my GitHub profile ↗</a></div></div></div>`; }
    function renderDesign(){return `<div class="contentBase active"><div class="reveal contactWrap designNote show">
      <article class="pending">
        <small>06 / My Design</small>
        <div class="stamp">Work in progress / 06</div>
        <h2>Sumaiya is <br>arranging <br>her <em>designs.</em></h2>
        <p>Good things take a little time. My creative work is being carefully put together for you.</p>
        <footer>Work under construction <span aria-hidden="true"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="#151413" stroke-width="2"><path d="M11 1v20M1 11h20M4 4l14 14M18 4 4 18"/></svg></span></footer>
      </article></div></div>`;}

    function renderContent(i) {
      clearContent();
      const map = [renderPortfolio, renderExperience, renderEducation, renderSkills, renderContact, renderDesign, renderProjects];
      contentLayer.innerHTML = map[i]();
      const close=document.createElement('button');close.id='closeStory';close.setAttribute('aria-label','Close section');close.textContent='×';
      close.onclick=e=>{e.stopPropagation();dismiss()};contentLayer.append(close);
      close.focus({preventScroll:true});
      const copyEmail = contentLayer.querySelector('#copyEmail');
      if (copyEmail) copyEmail.addEventListener('click', async () => {
        const email = 'sumaiyakalim18@gmail.com', status = contentLayer.querySelector('#copyStatus');
        try { if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(email); else { const field = document.createElement('textarea'); field.value = email; field.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.append(field); field.select(); let ok; try {ok=document.execCommand('copy')} finally {field.remove();copyEmail.focus({preventScroll:true})} if (!ok) throw new Error('Copy unavailable'); } if (!copyEmail.isConnected) return; copyEmail.classList.add('copied'); copyEmail.querySelector('span').textContent = 'Copied!'; status.textContent = 'Email address copied.'; setTimeout(() => { if (copyEmail.isConnected) { copyEmail.classList.remove('copied'); copyEmail.querySelector('span').textContent = 'Copy'; status.textContent = ''; } }, 1800); } catch (e) { if (copyEmail.isConnected) status.textContent = 'Could not copy automatically. Select and copy the email address manually.'; }
      });
      contentLayer.querySelector('[data-project-jump]')?.addEventListener('click',()=>pick(6));
      bindSkillNotes();
      const reveal = contentLayer.querySelector('.reveal'); if (reveal) { reveal.classList.remove('show'); requestAnimationFrame(() => requestAnimationFrame(() => reveal.classList.add('show'))); reveal.tabIndex=0;
      reveal.setAttribute('role','region');
      reveal.setAttribute('aria-label',document.querySelector('[data-nav="'+i+'"]').textContent);
      const bio=reveal.querySelector('.portfolioNote');if(bio)bio.tabIndex=0;
       reveal.focus({ preventScroll: true }); } animateCounts(contentLayer);
      const idCard = document.getElementById('idCard');
      if(idCard)presentAbout(idCard);
    }
    function bindSkillNotes() {
      const note = document.getElementById('skillInfo');
      if (!note) return;
      playPack(contentLayer.querySelector('.pinkPack'));
      const buttons = [...document.querySelectorAll('.skillSticker')];
      buttons.forEach(btn => btn.addEventListener('click', e => {
        e.stopPropagation();
        if(!Object.hasOwn(skills,btn.dataset.skill))return;
        const info = skills[btn.dataset.skill];
        sfx('click');buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
        if(!prefersReduced)note.animate([{opacity:.2,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:295});
        if(innerWidth<701)requestAnimationFrame(()=>note.scrollIntoView({behavior:prefersReduced?'instant':'smooth',block:'nearest'}));
        note.innerHTML = `<div class="headline" style="font-size:26px">${htmlText(info.name)}</div><p class="tiny">${htmlText(info.desc)}</p><div class="rule"></div><p class="tiny"><strong>Where I use it</strong><br>${htmlText(info.use)}</p>`;
      }))
    }

    function animateCounts(scope = document) {
      scope.querySelectorAll('.count').forEach((el, idx) => {
        const end = parseFloat(el.dataset.end || '0');
        const dec = parseInt(el.dataset.decimals || '0', 10);
        const dur = prefersReduced || el.closest('.eduCard') || dec>0 ? 0 : 730 + idx * 70;
        if (dur === 0) { el.textContent = end.toFixed(dec); return; }
        const start = performance.now() + idx * 80;
        const step = now => {
          const t = Math.max(0, Math.min(1, (now - start) / dur));
          const eased = 1 - Math.pow(1 - t, 3);
          const val = end * eased;
          el.textContent = val.toFixed(dec);
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }

    async function closeCurrent(toIdle = true, gen = pickGeneration) {
      if (currentIndex === null) { if (toIdle && gen === pickGeneration) centerClawIdle(); return; }
      const i = currentIndex, b = boxes[i];
      contentLayer.querySelector('.reveal')?.classList.remove('show');
      await wait(150);
      if (gen !== pickGeneration) return;
      clearContent();
      b.classList.remove('open');activeSection(null);sfx('click');
      await wait(340);
      if (gen !== pickGeneration) return;
      swingCtrl.snapToTarget();
      swingCtrl.setClawOpen(true);
      const released = swingCtrl.detachBox();
      const releasePt = released || heldPoint(i);
      currentIndex = null;
      physics.restoreBox(i, releasePt.x, releasePt.y);document.body.classList.remove("lifting");
      await wait(150);
      if (gen !== pickGeneration) return;
      if (toIdle) {
        centerClawIdle();
        document.querySelector('[data-nav="'+i+'"]')?.focus({preventScroll:true});
      }
    }
    async function finish(gen = pickGeneration) {
      if (gen !== pickGeneration) return;
      busy = false;
      if (isWorldTransitioning()) { queued = null; return; }
      if (queued !== null) {
        const q = queued; queued = null;
        if (q === -1) dismiss();
        else pick(q);
      } else if (currentIndex === null) {
        physics.wakeAllBodies();
      }
    }
    async function dismiss() {
      if (isWorldTransitioning()) return;
      if (busy) { queued = -1; return; }
      busy = true;
      const gen = ++pickGeneration;
      await closeCurrent(true, gen);
      await finish(gen);
    }
    async function pick(i,direct=false) {
      if(!Number.isInteger(i)||i<0||i>=boxDefs.length||!entered||isWorldTransitioning()||pulling)return;
      if(busy){queued=i;return}
      if(currentIndex===i){await dismiss();return}
      busy=true;const gen=++pickGeneration,live=()=>gen===pickGeneration;
      if(currentIndex!==null){await closeCurrent(false,gen);if(!live())return}
      document.body.classList.add('lifting');
      helper.classList.remove('talking');
      physics.setGravity(0,1);physics.stabilizeBox(i);
      const box=boxes[i],a=getBoxGrabAnchor(i);
      box.classList.add('grabbing');sfx('gear');
      if(!direct){
        moveAboveBox(i);await swingCtrl.travel();if(!live())return;
      }
      moveGrabBox(i);await swingCtrl.travel();if(!live())return;
      swingCtrl.snapToTarget();swingCtrl.setClawOpen(false);sfx('click');
      await swingCtrl.travel();if(!live())return;
      currentIndex=i;physics.suspendBox(i);setHeldBox(i);
      box.classList.remove('grabbing');
      sfx('gear');
      const c=heldPoint(i),high=Math.min(a.rodH,Math.max(48,c.y-a.pose.H*.44-a.span*.57));
      setClawAt(a.x,high,a.span,0,false,.37);
      await swingCtrl.travel();if(!live())return;
      moveHeldDisplay(i);await swingCtrl.travel();if(!live())return;
      swingCtrl.dampForGrab(true);sfx('open');box.classList.add('open');activeSection(i);
      await wait(225);if(!live())return;
      renderContent(i);
      await wait(260);if(!live())return;
      await finish(gen);
    }

    function forceReleaseForWorldSwitch() {
      pickGeneration++;
      queued = null;
      busy = false;
      activeSection(null);document.body.classList.remove("lifting");
      clearContent();
      boxes.forEach((b, idx) => {
        b.classList.remove('open', 'grabbing');
        if (physics.isStabilized(idx)) physics.restoreBox(idx, physics.getLiveCenter(idx).x, physics.getLiveCenter(idx).y);
      });
      swingCtrl.snapToTarget();
      swingCtrl.setClawOpen(true);
      const released = swingCtrl.detachBox();
      if (currentIndex !== null) {
        const idx = currentIndex;
        const releasePt = released || heldPoint(idx);
        currentIndex = null;
        physics.restoreBox(idx, releasePt.x, releasePt.y);
      }
      centerClawIdle();
    }
    function closeOnBackground(ev) { if (currentIndex === null || isWorldTransitioning()) return; if (ev.target.closest('.reveal,.aboutGuide,.box,nav,.site-header,#chainWrap')) return; dismiss(); }
    function setupNav() {
      document.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => pick(+btn.dataset.nav)));
      const navScroll = document.getElementById('navScroll');
      if (navScroll) {
        navScroll.addEventListener('wheel', e => {
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            navScroll.scrollLeft += e.deltaY;
            e.preventDefault();
          }
        }, { passive: false });
      }
      logoPick.addEventListener('click', e => { e.preventDefault(); dismiss(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') dismiss(); });
    }

// Small vector covers remain crisp at card size, without external image requests.
function projectArt(i){
 const [paper,ink,path]=[
 ['#d2e3ff','#21467f','M10 22L40 9L70 22L40 35Z M21 28V43Q40 55 59 43V28 M69 23V43'],
 ['#f8d9ce','#953c31','M23 9H59V51H23Q17 51 17 46V15Q17 9 23 9M18 45H59M26 10V44M34 21H50M34 28H46'],
 ['#e3dbff','#533893','M10 12H70V49H10ZM10 21H70M18 16H19M26 16H27M33 28L25 35L33 42M47 28L55 35L47 42'],
 ['#213936','#aeefc5','M12 10H68V50H12ZM21 22L31 30L21 38M39 39H54'],
 ['#ffe298','#744322','M40 7A23 23 0 1 1 39.9 7M31 24C31 13 52 14 48 25Q47 28 40 32V35M40 42V43'],
 ['#ffb891','#762e22','M15 9H23L30 38H58L65 18H26M36 46A3 3 0 1 1 35.9 46M55 46A3 3 0 1 1 54.9 46M39 12V27M48 12V27'],
 ['#bae7df','#185956','M12 50H68M17 49V24H30V49M30 49V14H50V49M50 24H63V49M40 14V5H51L48 9H40M37 49V36H43V49M40 21A4 4 0 1 1 39.9 21'],
 ['#f9d3e5','#852956','M10 27V33M20 19V41M30 10V50M40 22V38M50 14V46M60 21V39M70 27V33'],
 ['#d8e3fa','#354581','M14 48V34H23V48ZM35 48V25H44V48ZM56 48V17H65V48ZM13 24L32 15L42 17L61 5M52 5H61V12']
 ][i];
 return `<svg class="coverArt" aria-hidden="true" viewBox="0 0 128 76" style="background:${paper};color:${ink}"><circle cx="64" cy="38" r="33" fill="white" opacity=".24"/><path transform="translate(24 8) rotate(-7 40 30)" d="${path}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`
}

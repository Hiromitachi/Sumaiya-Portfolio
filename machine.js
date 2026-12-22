// Encode text and quoted attributes. Only local templates supply markup.
function htmlText(value) {
  const escapes={'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'};
  return String(value).replace(/[&<>"']/g, ch=>escapes[ch]);
}
const simpleView = new URLSearchParams(location.search).get('view')==='simple';
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedMotionQuery.matches;
    const stage = document.getElementById('stage');
    const pile = document.getElementById('pile');
    const contentLayer = document.getElementById('contentLayer');
    const claw = document.getElementById('claw');
    const darkLayer = document.getElementById('darkLayer');
    const iceOverlay = document.getElementById('iceOverlay');
    const chain = document.getElementById('chain');
    const logoPick = document.getElementById('logoPick');

    const boxDefs = [
      { key: 'portfolio', label: ['ABOUT', 'ME'], tag: '01', color: 'cream', wScale: .98, hScale: 1.04, dScale: 1.04, type: 'portfolio' },
      { key: 'experience', label: ['EXPERIENCE &', 'ACTIVITIES'], tag: '02', color: 'offwhite', wScale: 1.14, hScale: .98, dScale: 1.06, type: 'experience' },
      { key: 'education', label: ['EDUCATION'], tag: '03', color: 'powder', wScale: 1.06, hScale: .96, dScale: 1.04, type: 'education' },
      { key: 'skills', label: ['MY', 'SKILLS'], tag: '04', color: 'offwhite', wScale: .96, hScale: 1.04, dScale: 1.04, type: 'skills' },
      { key: 'contact', label: ['CONTACT'], tag: '05', color: 'powder', wScale: 1.02, hScale: .96, dScale: 1.02, type: 'contact' },
      { key: 'design', label: ['MY', 'DESIGN'], tag: '06', color: 'charcoal', wScale: 1.02, hScale: 1.06, dScale: 1.06, type: 'design' },
      { key: 'projects', label: ['PROJECTS'], tag: '07', color: 'cream', wScale: 1.06, hScale: .95, dScale: 1.04, type: 'projects' }
    ];

    const positionsDesktop = [[.39, .53, -15, -19, -10], [.57, .59, -12, 18, 11], [.24, .77, -13, 21, -13], [.46, .79, -14, -15, 7], [.66, .79, -13, 16, -8], [.81, .75, -16, -20, 12], [.77, .49, -12, -18, 9]].map(([x, y, rx, ry, rz], i) => ({ x, y, rx, ry, rz, z: 10 + i }));
    const positionsMobile = [[.38, .55, -12, -15, -10], [.65, .59, -10, 14, 8], [.25, .73, -12, 18, -11], [.52, .76, -12, -16, 7], [.77, .75, -13, 12, -7], [.48, .91, -11, -12, 5], [.77, .43, -12, -16, 9]].map(([x, y, rx, ry, rz], i) => ({ x, y, rx, ry, rz, z: 10 + i }));

    const skills = {
      py: { name: 'Python', desc: 'I use Python to build the logic behind AI features and write scripts for repetitive tasks.', use: 'My voice-enabled Skill Gap Analyzer compares interview answers with the skills a role calls for.' },
      java: { name: 'Java', desc: 'Strong OOP foundation and problem-solving with Java.', use: 'Academic programming, DSA practice and software fundamentals.' },
      js: { name: 'JavaScript', desc: 'I use JavaScript to make a page respond to clicks, taps and keyboard input.', use: 'In my Quiz Web App, it keeps time and tracks the score as you answer.' },
      re: { name: 'React.js', desc: 'I build interfaces from reusable components and keep them in sync as data changes.', use: 'I used React for Campus Connect and the Skill Gap Analyzer.' },
      nd: { name: 'Node.js', desc: 'I use Node.js to handle requests, connect to a database and run the server side of a web app.', use: 'It powers the back end of my Journal Web App and AlumniConnect.' },
      html: { name: 'HTML5', desc: 'I use headings, lists, links and buttons to give each page a clear structure.', use: 'The instructions, project pages and controls in this portfolio are built with HTML.' },
      css: { name: 'CSS3', desc: 'I use CSS to adapt layouts to different screens and add motion to interactive elements.', use: 'The pink packet, raised keys and the flip of my ID card all use CSS.' },
      fg: { name: 'Figma', desc: 'I sketch screens and plan how people move through an interface before I start coding.', use: 'I use wireframes to test layouts and compare visual ideas.' },
      lr: { name: 'PostgreSQL / MongoDB', desc: 'Database layer for storing structured and application data.', use: 'PostgreSQL and MongoDB across web apps and MERN workflows.' },
      git: { name: 'Git & GitHub', desc: 'I use Git to track changes and GitHub to share my code.', use: 'My Journal Web App, Linux maintenance scripts and Speech Bloom are on GitHub.' },
      ai: { name: 'AI / NLP', desc: 'Strong interest in Generative AI, NLP and machine learning fundamentals.', use: 'Used in the Skill Gap Analyzer with sentence transformers and semantic similarity.' },
      pr: { name: 'Canva / Creative Tools', desc: 'Visual communication and creative asset design support.', use: 'Useful for graphic design and content creation work.' }
    };
    const extraSkills = [['c', 'C', 'Programming'], ['tailwind', 'Tailwind CSS', 'Frontend'], ['vite', 'Vite', 'Frontend'], ['express', 'Express.js', 'Backend'], ['fastapi', 'FastAPI', 'Backend'], ['rest', 'REST APIs', 'Backend'], ['mongo', 'MongoDB', 'Database'], ['postgres', 'PostgreSQL', 'Database'], ['genai', 'Generative AI', 'Learning'], ['nlp', 'NLP', 'Learning'], ['neural', 'Neural Networks', 'Learning'], ['ml', 'Machine Learning fundamentals', 'Learning'], ['azure', 'Microsoft Azure', 'Cloud'], ['cloud', 'Cloud Computing', 'Cloud'], ['ux', 'UI/UX Design', 'Design'], ['graphic', 'Graphic Design', 'Design'], ['canva', 'Canva', 'Design'], ['github', 'GitHub', 'Tools'], ['vscode', 'VS Code', 'Tools'], ['sentence', 'Sentence Transformers', 'AI'], ['similarity', 'Semantic Similarity', 'AI'], ['speech', 'Speech-to-Text', 'AI'], ['mern', 'MERN Stack', 'Backend']];
    extraSkills.forEach(([k, name, category]) => skills[k] = { name, desc: category + ' — part of my technical and creative toolkit.', use: ['Learning', 'Cloud'].includes(category) ? 'Technical learning and exploration.' : 'Relevant development or design practice.' });
    const stickers = [['py', 'Python'], ['js', 'JavaScript'], ['re', 'React'], ['html', 'HTML5'], ['css', 'CSS3'], ['fg', 'Figma'], ['git', 'Git'], ['nd', 'Node.js'], ['mongo', 'MongoDB']];
    const marks = {
      py: `<path fill="#3776ab" d="M16 4h15q9 0 9 9v10H22v5H10q-7 0-7-8v-6q0-10 13-10Z"/><path fill="#ffd343" d="M32 44H17q-9 0-9-9V25h18v-5h12q7 0 7 8v6q0 10-13 10Z"/><circle cx="17" cy="11" r="2" fill="white"/><circle cx="31" cy="37" r="2" fill="white"/>`,
      js: `<rect x="3" y="3" width="42" height="42" rx="3" fill="#f7df1e"/><text x="40" y="37" text-anchor="end" font-family="Arial" font-size="23" font-weight="900" fill="#111">JS</text>`,
      re: `<g fill="none" stroke="#149eca" stroke-width="2.4"><ellipse cx="24" cy="24" rx="22" ry="8"/><ellipse cx="24" cy="24" rx="22" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="22" ry="8" transform="rotate(120 24 24)"/></g><circle cx="24" cy="24" r="4" fill="#149eca"/>`,
      html: `<path fill="#e44d26" d="M5 3h38l-4 37-15 5-15-5Z"/><path fill="#f16529" d="M24 7h15l-3 30-12 4Z"/><path fill="white" d="M13 12h23l-1 5H19l1 5h14l-2 13-8 3-8-3-1-7h5l1 3 3 1 4-1 1-5H15Z"/>`,
      css: `<path fill="#1572b6" d="M5 3h38l-4 37-15 5-15-5Z"/><path fill="#33a9dc" d="M24 7h15l-3 30-12 4Z"/><path fill="white" d="M13 12h23l-1 5-13 5h12l-2 13-8 3-8-3-1-7h5l1 3 3 1 4-1 1-4H15l-1-5 13-5H13Z"/>`,
      fg: `<path fill="#f24e1e" d="M24 4H17a7 7 0 0 0 0 14h7Z"/><path fill="#ff7262" d="M24 4h7a7 7 0 0 1 0 14h-7Z"/><path fill="#a259ff" d="M24 18h-7a7 7 0 0 0 0 14h7Z"/><circle fill="#1abcfe" cx="31" cy="25" r="7"/><path fill="#0acf83" d="M24 32h-7a7 7 0 1 0 7 7Z"/>`,
      git: `<rect x="8" y="8" width="32" height="32" rx="4" transform="rotate(45 24 24)" fill="#f05032"/><path d="m14 12 20 20M24 22v14" stroke="white" stroke-width="3" fill="none"/><g fill="white"><circle cx="24" cy="22" r="4"/><circle cx="34" cy="32" r="4"/><circle cx="24" cy="36" r="4"/></g>`,
      nd: `<path fill="#539e43" d="m24 2 19 11v22L24 46 5 35V13Z"/><text x="24" y="30" text-anchor="middle" fill="white" font-size="17" font-weight="bold">JS</text>`,
      mongo: `<path fill="#13aa52" d="M24 2c-5 9-16 15-13 27 2 7 9 11 13 13 4-2 11-6 13-13C40 17 29 11 24 2Z"/><path d="M24 16v30" stroke="#28654b" stroke-width="2"/>`
    };
    function skillIcon(k, label) { return `<svg viewBox="0 0 48 48" aria-hidden="true" style="width:65%;height:65%;filter:drop-shadow(1px 3px 1px #0004)">${marks[k]}</svg><span>${htmlText(label)}</span>`; }
    const workProjects = [
      [
        "AlumniConnect – Government College Alumni Website",
        "Feb 2025 – Mar 2025",
        "Developed during Nirman 2.0 Hackathon at Silicon University. A responsive networking platform for alumni.",
        "Node.js · Express.js · MongoDB · Responsive UI"
      ],
      [
        "Journal Web App",
        "Jun 2025 – Jul 2025",
        "Write, revisit, edit and delete daily entries. The Express API supports all four CRUD operations on journal entries in MongoDB.",
        "Express.js · Node.js · MongoDB · CRUD"
      ],
      [
        "Portfolio Website",
        "",
        "Responsive personal portfolio with interactive animations.",
        "Responsive UI · Interactive animations"
      ],
      [
        "Linux System Maintenance Suite",
        "Nov 2025",
        "Automated 3 routine tasks from one Bash menu. It runs system updates, manages backups and monitors logs.",
        "Bash · Linux · Automation"
      ],
      [
        "Quiz Web App",
        "",
        "Timed quiz with scoring built using HTML, CSS and JavaScript.",
        "HTML · CSS · JavaScript"
      ],
      [
        "Snackify",
        "",
        "A MERN app for browsing snacks, updating a cart and placing orders.",
        "MERN · Dynamic cart · UI"
      ],
      [
        "Campus Connect",
        "Jan 2025 – Mar 2025",
        "Our team of 4 built a resource guide covering campus locations, notices, study materials and student utilities. I implemented React components, routing and dark mode.",
        "React.js · Routing · JSON · Dark Mode"
      ],
      [
        "Speech Bloom – Speech Therapy Exercise Application",
        "",
        "TypeScript-based speech therapy exercise app featuring guided timers, audio cues, structured voice exercises and rest intervals.",
        "TypeScript · Guided timers · Audio cues"
      ],
      [
        "AI-Based Voice-Enabled Skill Gap Analyzer",
        "Apr 2026 – Jun 2026",
        "Built a voice interview platform with 3 services. A React client and Express API send answers to FastAPI, where Sentence Transformers and cosine similarity help generate feedback and a personal learning roadmap.",
        "React · Node.js · FastAPI · Python · NLP · AI"
      ]
    ];
    const expItems = [
      ['Graphic Designer Intern', 'Namastey Yatri', 'May 2023 – Sept 2023', 'Created digital graphics for Namastey Yatri’s communications.', '15+ works'],
      ['Core Graphic Designer', 'SOA Photography Club', 'Nov 2023 – Jul 2026', 'Developed graphics for the club and helped shape its visual identity.', '40+ assets'],
      ['Designer & Infographic Video Creator', 'Digital Eagles', 'Sept 2025 – Oct 2025', 'Created graphics and infographic videos as a freelance designer.', 'Creative work'],
      ['Hackathon Participant', 'Smart India Hackathon (SIH)', 'Participated', 'Collaborative innovation, idea building and problem solving through technology.', '02 / SIH'],
      ['Hackathon Participant', 'Nirman 2.0, Silicon University', 'Feb – Mar 2025 (project period)', 'Built AlumniConnect as part of the hackathon experience.', '02 / Nirman']
    ];
    const eduItems = [
      ['B.Tech — Computer Science & Information Technology', 'ITER, Siksha ‘O’ Anusandhan University', 'Nov 2022 – Jul 2026', 'CGPA 8.94 / 10'],
      ['Higher Secondary — PCM', 'TATA D.A.V. Public School', 'Apr 2021 – Jun 2022', '81%'],
      ['Secondary Education', 'Kerala English Medium School', 'Apr 2019 – Jun 2020', '85.5%']
    ];
    const learningList = [
      'Generative AI',
      'Microsoft Azure',
      'Cloud Computing',
      'Natural Language Processing (NLP)',
      'Infosys Springboard: Pragati Path to Future, Cohort 7 (Azure Cloud Computing)',
      'Deloitte: AI Agents in Action',
      'Java Programming, Programiz', 'PwC Cloud Technology Development Program',
      'Python Programming: 100 Days of Code (ongoing)'
    ];

    let entered = false; let currentIndex = null; let busy = false; let queued = null; let boxes = [];
    let theme = 'light'; // 'light' | 'dark'
    let transitionState = 'idle'; // 'idle' | 'pulling' | 'draining' | 'refilling' | 'settling'
    let darkMode = false;
    let pickGeneration = 0;
    function isWorldTransitioning() { return transitionState !== 'idle'; }

    reducedMotionQuery.addEventListener('change', e => {
      prefersReduced = e.matches;
      if(prefersReduced)swingCtrl.snapToTarget();if (prefersReduced && motionCtrl) motionCtrl.disable();
      else if (!prefersReduced && entered && motionCtrl) motionCtrl.activateOnReady();
      if (swingCtrl) swingCtrl.reset();
    });

    function isMobile() { return window.innerWidth <= 900 }
    function wait(ms) { return new Promise(r => setTimeout(r, prefersReduced ? 0 : ms)) }

    function boxDimensions() {
      const sw = stage.clientWidth || window.innerWidth;
      const sh = stage.clientHeight || window.innerHeight;
      const W = Math.max(76, Math.min(isMobile() ? sw * .298 : sw * .168, sh * (isMobile() ? .165 : .24), 225));
      return { W, H: W * .56, D: W * .62 };
    }

    function boxSizeFor(i, base = boxDimensions()) {
      const d = boxDefs[i] || { wScale: 1, hScale: 1, dScale: 1 };
      return {
        W: base.W * (d.wScale || 1),
        H: base.H * (d.hScale || 1),
        D: base.D * (d.dScale || 1)
      };
    }

    function applyBoxCSSVars() {
      const base = boxDimensions();
      document.documentElement.style.setProperty('--boxW', base.W + 'px');
      document.documentElement.style.setProperty('--boxH', base.H + 'px');
      document.documentElement.style.setProperty('--boxD', base.D + 'px');
      boxes.forEach((box, i) => {
        const s = boxSizeFor(i, base);
        box.style.setProperty('--boxW', s.W + 'px');
        box.style.setProperty('--boxH', s.H + 'px');
        box.style.setProperty('--boxD', s.D + 'px');
        box.style.width = s.W + 'px';
        box.style.height = s.H + 'px';
        box.style.setProperty('--z', 10 + i);
      });
      return base;
    }

    function buildBoxes() {
      pile.innerHTML = '';
      boxes = [];
      boxDefs.forEach((b, i) => {
        const box = document.createElement('article');
        box.className = `box ${htmlText(b.color)}`;
        box.dataset.index = i;
        box.innerHTML = `
      <div class="shadow"></div>
      <div class="cuboid">
        <div class="face backFace ${htmlText(b.color)}"></div>
        <div class="face side leftSide ${htmlText(b.color)}"></div>
        <div class="face side rightSide ${htmlText(b.color)}"></div>
        <div class="face lid ${htmlText(b.color)}"></div>
        <div class="face base ${htmlText(b.color)}"></div>
        <div class="boxCavity" aria-hidden="true"><span class="inside">0${i+1}</span><img src="still.png" alt=""></div><button class="face frontFace frontBtn" aria-label="Open ${htmlText(b.label.join(' '))}">
          <div class="door left ${htmlText(b.color)}"><div class="doorExterior"><div class="faceArt"><div class="label">${b.label.map(htmlText).join('<br>')}</div><div class="numTag">${htmlText(b.tag)}</div><span class="accentBar" aria-hidden="true"></span></div></div><div class="doorInterior"></div></div>
          <div class="door right ${htmlText(b.color)}"><div class="doorExterior"><div class="faceArt"><div class="label">${b.label.map(htmlText).join('<br>')}</div><div class="numTag">${htmlText(b.tag)}</div><span class="accentBar" aria-hidden="true"></span></div></div><div class="doorInterior"></div></div>
        </button>
      </div>`;
        box.addEventListener('click', e => {
          e.stopPropagation();
          if (dragCtrl && dragCtrl.consumeClickBlock(i)) return;
          pick(i);
        });
        pile.appendChild(box);
        boxes.push(box);
      });
    }

    // -------------------------------------------------------------------------
    // Rigid-body physics backend (Matter.js primary + built-in OBB fallback)
    // -------------------------------------------------------------------------
    function createFallbackEngine() {
      const bodies = [];
      const gravity = { x: 0, y: 1, scale: 0.00165 };
      const SLEEP_LIN_SQ = 0.065;
      const SLEEP_ANG_SQ = 0.0006;
      const SLEEP_FRAMES = 18;

      function makeRect(x, y, w, h, opts = {}) {
        const isStatic = !!opts.isStatic;
        const density = opts.density || 0.002;
        const mass = isStatic ? Infinity : Math.max(0.5, w * h * density);
        const inertia = isStatic ? Infinity : (mass * (w * w + h * h)) / 12;
        return {
          id: opts.id ?? Math.random(),
          shape: 'rect',
          position: { x, y },
          velocity: { x: 0, y: 0 },
          force: { x: 0, y: 0 },
          angle: opts.angle || 0,
          angularVelocity: 0,
          torque: 0,
          w, h, r: 0,
          boundingRadius: Math.hypot(w * 0.5, h * 0.5),
          mass,
          invMass: isStatic ? 0 : 1 / mass,
          inertia,
          invInertia: isStatic ? 0 : 1 / inertia,
          restitution: opts.restitution ?? 0.16,
          friction: opts.friction ?? 0.62,
          frictionAir: opts.frictionAir ?? 0.018,
          isStatic,
          isSleeping: false,
          sleepCounter: 0
        };
      }

      function makeCircle(x, y, r, opts = {}) {
        const density = opts.density || 0.0006;
        const mass = Math.max(0.25, Math.PI * r * r * density);
        const inertia = 0.5 * mass * r * r;
        return {
          id: opts.id ?? Math.random(),
          shape: 'circle',
          position: { x, y },
          velocity: { x: 0, y: 0 },
          force: { x: 0, y: 0 },
          angle: opts.angle || 0,
          angularVelocity: 0,
          torque: 0,
          w: r * 2, h: r * 2, r,
          boundingRadius: r,
          mass,
          invMass: 1 / mass,
          inertia,
          invInertia: 1 / inertia,
          restitution: opts.restitution ?? 0.72,
          friction: opts.friction ?? 0.18,
          frictionAir: opts.frictionAir ?? 0.008,
          isStatic: false,
          isSleeping: false,
          sleepCounter: 0
        };
      }

      function getAxesAndCorners(b) {
        const c = Math.cos(b.angle), s = Math.sin(b.angle);
        const hw = b.w * 0.5, hh = b.h * 0.5;
        const ux = { x: c, y: s }, uy = { x: -s, y: c };
        return {
          axes: [ux, uy],
          corners: [
            { x: b.position.x - ux.x * hw - uy.x * hh, y: b.position.y - ux.y * hw - uy.y * hh },
            { x: b.position.x + ux.x * hw - uy.x * hh, y: b.position.y + ux.y * hw - uy.y * hh },
            { x: b.position.x + ux.x * hw + uy.x * hh, y: b.position.y + ux.y * hw + uy.y * hh },
            { x: b.position.x - ux.x * hw + uy.x * hh, y: b.position.y - ux.y * hw + uy.y * hh }
          ]
        };
      }

      function project(corners, axis) {
        let min = Infinity, max = -Infinity;
        for (let i = 0; i < 4; i++) {
          const p = corners[i].x * axis.x + corners[i].y * axis.y;
          if (p < min) min = p;
          if (p > max) max = p;
        }
        return { min, max };
      }

      function findIncidentFace(corners, normal) {
        let bestDot = Infinity, idx = 0;
        for (let i = 0; i < 4; i++) {
          const a = corners[i], b = corners[(i + 1) % 4];
          const ex = b.x - a.x, ey = b.y - a.y;
          const len = Math.hypot(ex, ey) || 1;
          // Outward normal for CW/CCW corners in screen coords
          const nx = ey / len, ny = -ex / len;
          const d = nx * normal.x + ny * normal.y;
          if (d < bestDot) { bestDot = d; idx = i; }
        }
        return [corners[idx], corners[(idx + 1) % 4]];
      }

      function clipSegment(p1, p2, n, offset) {
        const out = [];
        const d1 = n.x * p1.x + n.y * p1.y - offset;
        const d2 = n.x * p2.x + n.y * p2.y - offset;
        if (d1 >= 0) out.push(p1);
        if (d2 >= 0) out.push(p2);
        if (d1 * d2 < 0) {
          const t = d1 / (d1 - d2);
          out.push({ x: p1.x + (p2.x - p1.x) * t, y: p1.y + (p2.y - p1.y) * t });
        }
        return out;
      }

      function collideOBB(A, B) {
        const gA = getAxesAndCorners(A), gB = getAxesAndCorners(B);
        const testAxes = [gA.axes[0], gA.axes[1], gB.axes[0], gB.axes[1]];
        let minOverlap = Infinity, bestAxis = null, bestIdx = 0;

        for (let i = 0; i < 4; i++) {
          const ax = testAxes[i];
          const pA = project(gA.corners, ax), pB = project(gB.corners, ax);
          const overlap = Math.min(pA.max, pB.max) - Math.max(pA.min, pB.min);
          if (overlap <= 0) return null;
          if (overlap < minOverlap) {
            minOverlap = overlap;
            bestAxis = { x: ax.x, y: ax.y };
            bestIdx = i;
          }
        }

        const d = { x: B.position.x - A.position.x, y: B.position.y - A.position.y };
        if (d.x * bestAxis.x + d.y * bestAxis.y < 0) {
          bestAxis.x = -bestAxis.x; bestAxis.y = -bestAxis.y;
        }

        // Reference body is whichever owns bestAxis
        const refIsA = bestIdx < 2;
        const refCorners = refIsA ? gA.corners : gB.corners;
        const incCorners = refIsA ? gB.corners : gA.corners;
        const refNormal = refIsA ? bestAxis : { x: -bestAxis.x, y: -bestAxis.y };

        // Pick reference edge most aligned with refNormal
        let refEdgeIdx = 0, maxDot = -Infinity;
        for (let i = 0; i < 4; i++) {
          const p1 = refCorners[i], p2 = refCorners[(i + 1) % 4];
          const ex = p2.x - p1.x, ey = p2.y - p1.y;
          const len = Math.hypot(ex, ey) || 1;
          const nx = ey / len, ny = -ex / len;
          const dot = nx * refNormal.x + ny * refNormal.y;
          if (dot > maxDot) { maxDot = dot; refEdgeIdx = i; }
        }

        const r1 = refCorners[refEdgeIdx], r2 = refCorners[(refEdgeIdx + 1) % 4];
        const sideDir = { x: r2.x - r1.x, y: r2.y - r1.y };
        const sideLen = Math.hypot(sideDir.x, sideDir.y) || 1;
        sideDir.x /= sideLen; sideDir.y /= sideLen;

        let inc = findIncidentFace(incCorners, refNormal);
        inc = clipSegment(inc[0], inc[1], sideDir, sideDir.x * r1.x + sideDir.y * r1.y);
        if (inc.length < 2) return { normal: bestAxis, depth: minOverlap, contacts: [{ x: (A.position.x + B.position.x) * 0.5, y: (A.position.y + B.position.y) * 0.5 }] };
        inc = clipSegment(inc[0], inc[1], { x: -sideDir.x, y: -sideDir.y }, -(sideDir.x * r2.x + sideDir.y * r2.y));
        if (inc.length === 0) return { normal: bestAxis, depth: minOverlap, contacts: [{ x: (A.position.x + B.position.x) * 0.5, y: (A.position.y + B.position.y) * 0.5 }] };

        const refFaceNormal = { x: sideDir.y, y: -sideDir.x };
        const refOffset = refFaceNormal.x * r1.x + refFaceNormal.y * r1.y;
        const contacts = inc.filter(p => (refFaceNormal.x * p.x + refFaceNormal.y * p.y - refOffset) <= 0.5);
        if (!contacts.length) contacts.push(inc[0]);
        return { normal: bestAxis, depth: minOverlap, contacts };
      }

      function collideCircleCircle(A, B) {
        const dx = B.position.x - A.position.x;
        const dy = B.position.y - A.position.y;
        const sumR = A.r + B.r;
        const distSq = dx * dx + dy * dy;
        if (distSq >= sumR * sumR) return null;
        const dist = Math.sqrt(distSq);
        const nx = dist > 1e-4 ? dx / dist : 0;
        const ny = dist > 1e-4 ? dy / dist : 1;
        return {
          normal: { x: nx, y: ny },
          depth: sumR - dist,
          contacts: [{ x: A.position.x + nx * A.r, y: A.position.y + ny * A.r }]
        };
      }

      function collideCircleRect(C, R, flipNormal) {
        const cos = Math.cos(R.angle), sin = Math.sin(R.angle);
        const dx = C.position.x - R.position.x, dy = C.position.y - R.position.y;
        const lx = cos * dx + sin * dy;
        const ly = -sin * dx + cos * dy;
        const hw = R.w * 0.5, hh = R.h * 0.5;
        const cx = Math.max(-hw, Math.min(hw, lx));
        const cy = Math.max(-hh, Math.min(hh, ly));
        const vx = lx - cx, vy = ly - cy;
        const distSq = vx * vx + vy * vy;
        let nLocX, nLocY, depth;
        if (distSq > 1e-6) {
          if (distSq >= C.r * C.r) return null;
          const dist = Math.sqrt(distSq);
          nLocX = vx / dist; nLocY = vy / dist;
          depth = C.r - dist;
        } else {
          // Center inside rect
          const px = hw - Math.abs(lx), py = hh - Math.abs(ly);
          if (px < py) { nLocX = lx >= 0 ? 1 : -1; nLocY = 0; depth = px + C.r; }
          else { nLocX = 0; nLocY = ly >= 0 ? 1 : -1; depth = py + C.r; }
        }
        // Normal points from R -> C in world coords
        let nx = cos * nLocX - sin * nLocY;
        let ny = sin * nLocX + cos * nLocY;
        const contact = { x: C.position.x - nx * C.r, y: C.position.y - ny * C.r };
        if (flipNormal) { nx = -nx; ny = -ny; }
        return { normal: { x: nx, y: ny }, depth, contacts: [contact] };
      }

      function collidePair(A, B) {
        if (A.shape === 'circle' && B.shape === 'circle') return collideCircleCircle(A, B);
        if (A.shape === 'circle') return collideCircleRect(A, B, true);
        if (B.shape === 'circle') return collideCircleRect(B, A, false);
        return collideOBB(A, B);
      }

      function bodyRadius(b) {
        if (b.shape === 'circle') return b.r;
        return Math.hypot(b.w * 0.5, b.h * 0.5);
      }

      function wake(b) {
        if (b && !b.isStatic) {
          b.isSleeping = false;
          b.sleepCounter = 0;
          b._lowEnergyCount = 0;
          b._zeroVelTicks = 0;
        }
      }

      function step(dtMs) {
        const dt = Math.min(22, Math.max(8, dtMs));
        const gScale = gravity.scale * dt * dt;

        // Integrate forces & gravity
        for (const b of bodies) {
          if (b.isStatic || b.isSleeping) { b.force.x = 0; b.force.y = 0; b.torque = 0; continue; }
          b.velocity.x += gravity.x * gScale + b.force.x * b.invMass * dt;
          b.velocity.y += gravity.y * gScale + b.force.y * b.invMass * dt;
          b.angularVelocity += b.torque * b.invInertia * dt;
          const damp = Math.max(0, 1 - b.frictionAir);
          b.velocity.x *= damp;
          b.velocity.y *= damp;
          if (b.shape === 'circle' && (b.velocity.x * b.velocity.x + b.velocity.y * b.velocity.y) < 0.5) {
            b.velocity.x *= 0.94;
            b.velocity.y *= 0.94;
          }
          b.angularVelocity *= Math.max(0, 1 - b.frictionAir * 1.15);
          b.force.x = 0; b.force.y = 0; b.torque = 0;
        }

        // Broad (1D sweep-and-prune on X) + narrow phase
        const manifolds = [];
        const sap = bodies.map(b => {
          const r = b.boundingRadius || bodyRadius(b);
          const x = b.position.x, y = b.position.y;
          return { b, r, x, y, minX: x - r, maxX: x + r, off: b.isStatic || b.isSleeping };
        }).sort((p, q) => p.minX - q.minX);
        for (let i = 0; i < sap.length; i++) {
          const p = sap[i];
          const A = p.b;
          for (let j = i + 1; j < sap.length; j++) {
            const q = sap[j];
            if (q.minX > p.maxX) break;
            if (p.off && q.off) continue;
            if (Math.abs(p.y - q.y) > p.r + q.r) continue;
            const B = q.b;
            const m = collidePair(A, B);
            if (m) {
              if (!A.isStatic && !B.isStatic && (A.isSleeping || B.isSleeping)) {
                const fastA = A.velocity.x * A.velocity.x + A.velocity.y * A.velocity.y > 0.28;
                const fastB = B.velocity.x * B.velocity.x + B.velocity.y * B.velocity.y > 0.28;
                if (A._isDragged || B._isDragged || fastA || fastB) { wake(A); wake(B); }
              }
              manifolds.push({ A, B, ...m });
            }
          }
        }

        // Sequential impulse resolution with accumulated impulses (zero resting jitter)
        for (const m of manifolds) {
          m.accJn = new Array(m.contacts.length).fill(0);
          m.accJt = new Array(m.contacts.length).fill(0);
        }
        const iters = 10;
        for (let it = 0; it < iters; it++) {
          for (const m of manifolds) {
            const { A, B, normal, contacts, accJn, accJt } = m;
            const aFixed = A.isStatic || A.isSleeping;
            const bFixed = B.isStatic || B.isSleeping;
            if (aFixed && bFixed) continue;
            const invMA = aFixed ? 0 : A.invMass;
            const invMB = bFixed ? 0 : B.invMass;
            const invIA = aFixed ? 0 : A.invInertia;
            const invIB = bFixed ? 0 : B.invInertia;
            const e = Math.max(A.restitution, B.restitution);
            const mu = Math.sqrt(A.friction * B.friction);
            for (let k = 0; k < contacts.length; k++) {
              const pt = contacts[k];
              const rA = { x: pt.x - A.position.x, y: pt.y - A.position.y };
              const rB = { x: pt.x - B.position.x, y: pt.y - B.position.y };
              const aVx = aFixed ? 0 : A.velocity.x, aVy = aFixed ? 0 : A.velocity.y, aW = aFixed ? 0 : A.angularVelocity;
              const bVx = bFixed ? 0 : B.velocity.x, bVy = bFixed ? 0 : B.velocity.y, bW = bFixed ? 0 : B.angularVelocity;
              const vA = { x: aVx - aW * rA.y, y: aVy + aW * rA.x };
              const vB = { x: bVx - bW * rB.y, y: bVy + bW * rB.x };
              const rv = { x: vB.x - vA.x, y: vB.y - vA.y };
              const velAlongNormal = rv.x * normal.x + rv.y * normal.y;

              const rACrossN = rA.x * normal.y - rA.y * normal.x;
              const rBCrossN = rB.x * normal.y - rB.y * normal.x;
              const invMassSum = invMA + invMB + rACrossN * rACrossN * invIA + rBCrossN * rBCrossN * invIB;
              if (invMassSum === 0) continue;

              const bounce = (it === 0 && velAlongNormal < -1.4) ? e : 0;
              const jn = -(1 + bounce) * velAlongNormal / invMassSum;
              const oldJn = accJn[k];
              accJn[k] = Math.max(0, oldJn + jn);
              const deltaJn = accJn[k] - oldJn;

              const imp = { x: deltaJn * normal.x, y: deltaJn * normal.y };
              if (!aFixed) {
                A.velocity.x -= imp.x * invMA; A.velocity.y -= imp.y * invMA;
                A.angularVelocity -= (rA.x * imp.y - rA.y * imp.x) * invIA;
              }
              if (!bFixed) {
                B.velocity.x += imp.x * invMB; B.velocity.y += imp.y * invMB;
                B.angularVelocity += (rB.x * imp.y - rB.y * imp.x) * invIB;
              }

              // Friction impulse
              const aVx2 = aFixed ? 0 : A.velocity.x, aVy2 = aFixed ? 0 : A.velocity.y, aW2 = aFixed ? 0 : A.angularVelocity;
              const bVx2 = bFixed ? 0 : B.velocity.x, bVy2 = bFixed ? 0 : B.velocity.y, bW2 = bFixed ? 0 : B.angularVelocity;
              const vA2 = { x: aVx2 - aW2 * rA.y, y: aVy2 + aW2 * rA.x };
              const vB2 = { x: bVx2 - bW2 * rB.y, y: bVy2 + bW2 * rB.x };
              const rv2 = { x: vB2.x - vA2.x, y: vB2.y - vA2.y };
              const vn2 = rv2.x * normal.x + rv2.y * normal.y;
              let tx = rv2.x - vn2 * normal.x, ty = rv2.y - vn2 * normal.y;
              const tLen = Math.hypot(tx, ty);
              if (tLen > 1e-5) {
                tx /= tLen; ty /= tLen;
                const rACrossT = rA.x * ty - rA.y * tx;
                const rBCrossT = rB.x * ty - rB.y * tx;
                const invSumT = invMA + invMB + rACrossT * rACrossT * invIA + rBCrossT * rBCrossT * invIB;
                const jt = -(rv2.x * tx + rv2.y * ty) / invSumT;
                const maxF = accJn[k] * mu;
                const oldJt = accJt[k];
                accJt[k] = Math.max(-maxF, Math.min(maxF, oldJt + jt));
                const deltaJt = accJt[k] - oldJt;
                const fImp = { x: deltaJt * tx, y: deltaJt * ty };
                if (!aFixed) {
                  A.velocity.x -= fImp.x * invMA; A.velocity.y -= fImp.y * invMA;
                  A.angularVelocity -= (rA.x * fImp.y - rA.y * fImp.x) * invIA;
                }
                if (!bFixed) {
                  B.velocity.x += fImp.x * invMB; B.velocity.y += fImp.y * invMB;
                  B.angularVelocity += (rB.x * fImp.y - rB.y * fImp.x) * invIB;
                }
              }
            }
          }
        }

        // Integrate positions (record pre-step pose to measure true net displacement)
        for (const b of bodies) {
          if (b.isStatic || b.isSleeping) continue;
          b._pxPrev = b._lastEndX ?? b.position.x;
          b._pyPrev = b._lastEndY ?? b.position.y;
          b._angPrev = b._lastEndAng ?? b.angle;
          b.position.x += b.velocity.x;
          b.position.y += b.velocity.y;
          b.angle += b.angularVelocity;
        }

        // Baumgarte positional correction accumulated per body & capped so dense pockets never overshoot
        for (const b of bodies) { b._corrX = 0; b._corrY = 0; }
        for (const m of manifolds) {
          const { A, B, normal, depth } = m;
          const invMA = (A.isStatic || A.isSleeping) ? 0 : A.invMass;
          const invMB = (B.isStatic || B.isSleeping) ? 0 : B.invMass;
          const invSum = invMA + invMB;
          if (invSum === 0) continue;
          const slop = 0.08, percent = 0.30;
          const corr = Math.min(2.4, Math.max(depth - slop, 0) * percent) / invSum;
          if (corr <= 0) continue;
          if (invMA > 0) { A._corrX -= corr * invMA * normal.x; A._corrY -= corr * invMA * normal.y; }
          if (invMB > 0) { B._corrX += corr * invMB * normal.x; B._corrY += corr * invMB * normal.y; }
        }
        for (const b of bodies) {
          if (b.isStatic || b.isSleeping) continue;
          const mag = Math.hypot(b._corrX, b._corrY);
          if (mag > 1e-5) {
            const s = mag > 2.4 ? 2.4 / mag : 1;
            b.position.x += b._corrX * s;
            b.position.y += b._corrY * s;
          }
        }

        // Sleep check via actual 1-frame and 2-frame net displacement + zero-velocity equilibrium
        for (const b of bodies) {
          if (b.isStatic || b.isSleeping) continue;
          const dx = b.position.x - b._pxPrev;
          const dy = b.position.y - b._pyPrev;
          const dx2 = b.position.x - (b._pxPrev2 ?? b._pxPrev);
          const dy2 = b.position.y - (b._pyPrev2 ?? b._pyPrev);
          const da = b.angle - b._angPrev;
          b._pxPrev2 = b._pxPrev;
          b._pyPrev2 = b._pyPrev;
          b._lastEndX = b.position.x;
          b._lastEndY = b.position.y;
          b._lastEndAng = b.angle;
          const dispSq = dx * dx + dy * dy;
          const twoStepSq = dx2 * dx2 + dy2 * dy2;
          const angSq = da * da;
          const velSq = b.velocity.x * b.velocity.x + b.velocity.y * b.velocity.y;
          const angVelSq = b.angularVelocity * b.angularVelocity;
          if (!b._isDragged && velSq < 0.045 && twoStepSq < 0.16 && angVelSq < 0.0006) {
            b._zeroVelTicks = (b._zeroVelTicks || 0) + 1;
            if (b._zeroVelTicks >= 36) {
              b.isSleeping = true;
              b.velocity.x = 0; b.velocity.y = 0; b.angularVelocity = 0;
              b._zeroVelTicks = 0;
              continue;
            }
          } else {
            b._zeroVelTicks = 0;
          }
          if (dispSq < (b.shape === 'circle' ? 0.22 : 0.14) && angSq < 0.0014) {
            b.velocity.x *= 0.55; b.velocity.y *= 0.55; b.angularVelocity *= 0.55;
            b.sleepCounter++;
            if (b.sleepCounter >= SLEEP_FRAMES) {
              b.isSleeping = true;
              b.velocity.x = 0; b.velocity.y = 0; b.angularVelocity = 0;
            }
          } else if ((dispSq < 0.85 && angSq < 0.008) || (velSq < 0.025 && angVelSq < 0.0005 && (dispSq < 2.8 || twoStepSq < 0.35))) {
            b.velocity.x *= 0.78; b.velocity.y *= 0.78; b.angularVelocity *= 0.78;
            b._lowEnergyCount = (b._lowEnergyCount || 0) + 1;
            if (b._lowEnergyCount >= 65) {
              b.isSleeping = true;
              b.velocity.x = 0; b.velocity.y = 0; b.angularVelocity = 0;
              b._lowEnergyCount = 0;
            }
          } else {
            b.sleepCounter = 0;
            b._lowEnergyCount = 0;
          }
        }
      }

      return {
        name: 'MiniPhysics',
        gravity,
        bodies,
        makeRect,
        makeCircle,
        add(b) { if (!bodies.includes(b)) bodies.push(b); },
        remove(b) { const idx = bodies.indexOf(b); if (idx !== -1) bodies.splice(idx, 1); },
        setStatic(b, s) {
          b.isStatic = s;
          if (s) {
            b.invMass = 0; b.invInertia = 0;
            b.velocity.x = 0; b.velocity.y = 0; b.angularVelocity = 0;
          } else {
            b.invMass = 1 / b.mass; b.invInertia = 1 / b.inertia;
            wake(b);
          }
        },
        setPose(b, x, y, angle) { b.position.x = x; b.position.y = y; b.angle = angle; b.velocity.x = 0; b.velocity.y = 0; b.angularVelocity = 0; wake(b); },
        setVelocity(b, vx, vy) { b.velocity.x = vx; b.velocity.y = vy; wake(b); },
        setAngularVelocity(b, av) { b.angularVelocity = av; wake(b); },
        applyForce(b, fx, fy) { b.force.x += fx; b.force.y += fy; wake(b); },
        wake,
        step
      };
    }

    function createMatterBackend() {
      const M = window.Matter;
      const engine = M.Engine.create({
        enableSleeping: true,
        positionIterations: isMobile()?5:7,
        velocityIterations: isMobile()?4:5
      });
      engine.gravity.x = 0;
      engine.gravity.y = 1;
      engine.gravity.scale = 0.00165;

      return {
        name: 'Matter.js',
        gravity: engine.gravity,
        makeRect(x, y, w, h, opts = {}) {
          const body = M.Bodies.rectangle(x, y, w, h, {
            ...(opts.radius ? {chamfer:{radius:opts.radius,quality:6}} : {}),
            isStatic: !!opts.isStatic,
            restitution: opts.restitution ?? 0.16,
            friction: opts.friction ?? 0.62,
            frictionStatic: opts.frictionStatic ?? 0.8,
            frictionAir: opts.frictionAir ?? 0.018,
            density: opts.density ?? 0.002,
            slop: 0.05,
            sleepThreshold: 28,
            angle: opts.angle || 0
          });
          body.shape = 'rect';
          body.w = w;
          body.h = h;
          return body;
        },
        makeCircle(x, y, r, opts = {}) {
          const body = M.Bodies.circle(x, y, r, {
            isStatic: false,
            restitution: opts.restitution ?? 0.72,
            friction: opts.friction ?? 0.24,
            frictionStatic: opts.frictionStatic ?? 0.4,
            frictionAir: opts.frictionAir ?? 0.014,
            density: opts.density ?? 0.00105,
            slop: 0.05,
            sleepThreshold: 26,
            angle: opts.angle || 0
          });
          body.shape = 'circle';
          body.r = r;
          body.w = r * 2;
          body.h = r * 2;
          return body;
        },
        add(b) { M.Composite.add(engine.world, b); },
        remove(b) { M.Composite.remove(engine.world, b, true); },
        setStatic(b, s) {
          M.Body.setStatic(b, s);
          if (!s) M.Sleeping.set(b, false);
        },
        setPose(b, x, y, angle) {
          M.Body.setPosition(b, { x, y });
          M.Body.setAngle(b, angle);
          M.Body.setVelocity(b, { x: 0, y: 0 });
          M.Body.setAngularVelocity(b, 0);
          M.Sleeping.set(b, false);
        },
        setVelocity(b, vx, vy) {
          M.Sleeping.set(b, false);
          M.Body.setVelocity(b, { x: vx, y: vy });
        },
        setAngularVelocity(b, av) {
          M.Sleeping.set(b, false);
          M.Body.setAngularVelocity(b, av);
        },
        applyForce(b, fx, fy) {
          M.Sleeping.set(b, false);
          M.Body.applyForce(b, b.position, { x: fx, y: fy });
        },
        wake(b) { if (b && !b.isStatic) M.Sleeping.set(b, false); },
        step(dtMs) { M.Engine.update(engine, dtMs); }
      };
    }

    // -------------------------------------------------------------------------
    // Main simulation manager
    // -------------------------------------------------------------------------
    const physics = (() => {
      const backend = (typeof window.Matter !== 'undefined') ? createMatterBackend() : createFallbackEngine();
      let walls = [];
      let boxBodies = [];
      let ballItems = []; // { body, r, colorIdx }
      let avalancheQueue = [];
      let avalancheActive = false;
      let avalancheElapsed = 0;
      let avalancheCloseAt = 4200;
      let avalancheDoneAt = 4600;
      let onSettlingCb = null;
      let onSettledCb = null;
      let onDrainDoneCb = null;
      let settleReported = false;
      let ceilingClosed = true;
      let floorClosed = true;
      let drainingActive = false;
      let drainReported = false;
      let drainElapsed = 0;
      let drainMaxMs = 1350;
      let visualTheme = 'light';
      let ballsCanvas = null;
      let ballsCtx = null;
      const ballSpritesByTheme = { light: null, dark: null };
      let canvasDpr = 1;
      let bodySize = { W: 180, H: 100 };
      let suspended = new Set();
      let stabilized = new Set();
      let draggedIndex = null;
      let draggedBall = null;
      let rafId = null;
      let lastTime = 0;
      let accumulator = 0;
      let pileAtRest = false;
      const FIXED_DT = 1000 / 60;
      const MAX_SPEED = 24;
      const MAX_ANG_SPEED = 0.26;
      const baseTilt = boxDefs.map((_, i) => ({
        rx: [-9, -8, -10, -9, -8, -10, -9][i % 7],
        ry: [-11, 10, 12, -10, 11, -12, -10][i % 7]
      }));

      function boxPhysSize(bs) {
        return { w: bs.W * 1.05, h: bs.H * 1.13 };
      }

      const BALL_PALETTE = [
        { name: 'cream', hi: '#FFFBF2', lit: '#F6E8CC', mid: '#E3CB9F', core: '#C8AC7D', rim: '#9C8054', sheen: 'rgba(255,255,255,.16)' },
        { name: 'offwhite', hi: '#FFFFFF', lit: '#F8F5EE', mid: '#E6E0D3', core: '#C8C1B4', rim: '#989185', sheen: 'rgba(255,255,255,.20)' },
        { name: 'orange', hi: '#FFB79E', lit: '#F27B55', mid: '#E05730', core: '#B63E1B', rim: '#7E250C', sheen: 'rgba(255,235,220,.16)' },
        { name: 'powder', hi: '#EFF6FA', lit: '#D2E0E8', mid: '#B2C5D0', core: '#8DA4B2', rim: '#617988', sheen: 'rgba(255,255,255,.18)' },
        { name: 'charcoal', hi: '#82848B', lit: '#53555A', mid: '#38393D', core: '#232427', rim: '#111214', sheen: 'rgba(255,255,255,.12)' }
      ];

      function buildBallSpriteSet(mode) {
        const isDark = mode === 'dark';
        return BALL_PALETTE.map(p => {
          const c = document.createElement('canvas');
          c.width = 128; c.height = 128;
          const ctx = c.getContext && c.getContext('2d');
          if (!ctx || typeof ctx.createRadialGradient !== 'function') return c;
          const cx = 62, cy = 58, r = 52;
          // Ground/contact shadow (warmer soft in light, deeper directional in dark)
          const shX = cx + (isDark ? 6 : 4), shY = cy + (isDark ? 9 : 7);
          const sh = ctx.createRadialGradient(shX, shY, r * 0.25, shX, shY, r * 1.09);
          sh.addColorStop(0, isDark ? 'rgba(0, 0, 0, .52)' : 'rgba(38, 22, 10, .24)');
          sh.addColorStop(0.75, isDark ? 'rgba(0, 0, 0, .20)' : 'rgba(38, 22, 10, .09)');
          sh.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = sh;
          ctx.beginPath();
          ctx.arc(shX, shY, r * 1.09, 0, Math.PI * 2);
          ctx.fill();
          // Smooth 5-stop celluloid spherical diffuse lighting preserving original palette colours
          const g = ctx.createRadialGradient(cx - r * 0.36, cy - r * 0.36, r * 0.04, cx + r * 0.08, cy + r * 0.08, r * 1.06);
          g.addColorStop(0, p.hi);
          g.addColorStop(0.24, p.lit);
          g.addColorStop(0.58, p.mid);
          g.addColorStop(0.84, p.core);
          g.addColorStop(1, p.rim);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
          // Floor bounce tint (cream floor in light, subtle directional rim in dark)
          const b = ctx.createRadialGradient(cx + r * 0.42, cy + r * 0.44, r * 0.05, cx + r * 0.34, cy + r * 0.36, r * 0.85);
          b.addColorStop(0, isDark ? 'rgba(12, 10, 9, .26)' : 'rgba(255, 240, 216, .24)');
          b.addColorStop(1, isDark ? 'rgba(12, 10, 9, 0)' : 'rgba(255, 240, 216, 0)');
          ctx.fillStyle = b;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
          // Soft diffused matte-celluloid key light spot
          const sp = ctx.createRadialGradient(cx - r * 0.36, cy - r * 0.36, 0, cx - r * 0.36, cy - r * 0.36, r * 0.28);
          sp.addColorStop(0, isDark ? 'rgba(255, 250, 242, .44)' : 'rgba(255, 255, 255, .52)');
          sp.addColorStop(0.55, 'rgba(255, 255, 255, .14)');
          sp.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = sp;
          ctx.beginPath();
          ctx.arc(cx - r * 0.36, cy - r * 0.36, r * 0.28, 0, Math.PI * 2);
          ctx.fill();
          ctx.save();
          ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.clip();
          ctx.fillStyle="rgba(255,255,255,.45)";
          ctx.beginPath();ctx.ellipse(cx-20,cy-30,12,4,-.52,0,Math.PI*2);ctx.fill();
          ctx.fillStyle="rgba(255,255,255,.26)";ctx.fillRect(cx-5,cy-37,5,6);
          ctx.beginPath();ctx.arc(cx,cy,r-5,.12,2.17);ctx.strokeStyle=isDark?"#9acaff66":"#fff4d955";ctx.lineWidth=2.6;ctx.stroke();ctx.restore();
          // Bake the small highlight once instead of stroking every ball every frame.
          ctx.beginPath();
          ctx.arc(cx, cy, r * .56, -.45, .45);
          ctx.strokeStyle = p.sheen;
          ctx.lineWidth = r * .055;
          ctx.stroke();
          // Delicate limb darkening
          ctx.strokeStyle = isDark ? 'rgba(0, 0, 0, .24)' : 'rgba(20, 14, 10, .10)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(cx, cy, r - 0.5, 0, Math.PI * 2);
          ctx.stroke();
          return c;
        });
      }

      function ensureBallSprites(mode = visualTheme) {
        const key = mode === 'dark' ? 'dark' : 'light';
        if (!ballSpritesByTheme[key]) ballSpritesByTheme[key] = buildBallSpriteSet(key);
        return ballSpritesByTheme[key];
      }

      function setVisualTheme(mode) {
        visualTheme = mode === 'dark' ? 'dark' : 'light';
        ensureBallSprites(visualTheme);
        drawBallsCanvas(1);
      }

      function ensureBallsCanvas() {
        if (!ballsCanvas) {
          ballsCanvas = document.createElement('canvas');
          ballsCanvas.id = 'ballsCanvas';
          ballsCanvas.setAttribute('aria-hidden', 'true');
          pile.appendChild(ballsCanvas);
          ballsCtx = ballsCanvas.getContext && ballsCanvas.getContext('2d');
        }
        const { w, h } = stageBounds();
        canvasDpr = Math.min(isMobile() ? 1.15 : 2, window.devicePixelRatio || 1, Math.sqrt(1800000 / (w * h)));
        ballsCanvas.width = Math.round(w * canvasDpr);
        ballsCanvas.height = Math.round(h * canvasDpr);
      }

      function lerpBodyPose(b, alpha) {
        if (!b || b.isSleeping || alpha >= 0.999 || b._renderPrevX === undefined) {
          return { x: b.position.x, y: b.position.y, angle: b.angle || 0 };
        }
        const x = b._renderPrevX + (b.position.x - b._renderPrevX) * alpha;
        const y = b._renderPrevY + (b.position.y - b._renderPrevY) * alpha;
        let da = (b.angle || 0) - (b._renderPrevAng ?? (b.angle || 0));
        if (da > Math.PI) da -= Math.PI * 2;
        else if (da < -Math.PI) da += Math.PI * 2;
        return { x, y, angle: (b._renderPrevAng ?? (b.angle || 0)) + da * alpha };
      }

      function snapshotBodyPoses() {
        for(const {body:b} of links) if(b){
          b._renderPrevX=b.position.x;b._renderPrevY=b.position.y;b._renderPrevAng=b.angle;
        }
        for (let i = 0; i < boxBodies.length; i++) {
          if (suspended.has(i)) continue;
          const b = boxBodies[i];
          if (b) { b._renderPrevX = b.position.x; b._renderPrevY = b.position.y; b._renderPrevAng = b.angle || 0; }
        }
        for (let i = 0; i < ballItems.length; i++) {
          const b = ballItems[i].body;
          if (b) { b._renderPrevX = b.position.x; b._renderPrevY = b.position.y; b._renderPrevAng = b.angle || 0; }
        }
      }

      function drawBallsCanvas(alpha = 1) {
        if (!ballsCanvas || !ballsCtx || typeof ballsCtx.drawImage !== 'function') return;
        const sprites = ensureBallSprites();
        const { w, h } = stageBounds();
        ballsCtx.setTransform(canvasDpr, 0, 0, canvasDpr, 0, 0);
        ballsCtx.clearRect(0, 0, w, h);
        for (let i = 0; i < ballItems.length; i++) {
          const item = ballItems[i];
          const b = item.body;
          if (!b) continue;
          const pose = lerpBodyPose(b, alpha);
          const x = pose.x, y = pose.y, r = item.r;
          if (y < -r * 2.5 || y > h + r * 2.5 || x < -r * 2.5 || x > w + r * 2.5) continue;
          const sprite = sprites[item.colorIdx % sprites.length];
          const sizePx = r * 2.46;
          ballsCtx.drawImage(sprite, x - sizePx * (62 / 128), y - sizePx * (58 / 128), sizePx, sizePx);
        }
      }

      function stageBounds() {
        return {
          w: Math.max(240, window.innerWidth),
          h: Math.max(260, window.innerHeight)
        };
      }

      function rebuildWalls(withCeiling = ceilingClosed, withFloor = floorClosed) {
        walls.forEach(w => backend.remove(w));
        walls = [];
        ceilingClosed = withCeiling;
        floorClosed = withFloor;
        const { w, h } = stageBounds();
        const t = 160;
        const wallH = withFloor ? h + t * 2 : h * 3 + t * 2;
        const wallY = withFloor ? h / 2 : h;
        const specs = [
          [-t / 2, wallY, t, wallH],          // left
          [w + t / 2, wallY, t, wallH]        // right
        ];
        if (withFloor) specs.unshift([w / 2, h - 6 + t / 2, w + t * 2, t]); // floor
        if (withCeiling) specs.push([w / 2, -12 - t / 2, w + t * 2, t]); // ceiling with subtle headroom
        walls = specs.map(([x, y, ww, hh]) => {
          const wall = backend.makeRect(x, y, ww, hh, { isStatic: true, friction: 0.7, restitution: 0.12 });
          backend.add(wall);
          return wall;
        });
      }

      function computeInitialSlots(base) {
        const { w: sw, h: sh } = stageBounds();
        const slots = new Array(boxDefs.length);

        const placeRow = (indices, yBottom, gapX, angles) => {
          let totalW = gapX * Math.max(0, indices.length - 1);
          let maxH = 0;
          const sizes = indices.map(bi => {
            const s = boxSizeFor(bi, base);
            totalW += s.W;
            if (s.H > maxH) maxH = s.H;
            return s;
          });
          // Compress gap slightly on tight screens so all boxes stay comfortably inside stage walls
          const availW = sw - 20;
          const effGap = totalW > availW && indices.length > 1
            ? Math.max(2, gapX - (totalW - availW) / (indices.length - 1))
            : gapX;
          totalW = effGap * Math.max(0, indices.length - 1) + sizes.reduce((acc, s) => acc + s.W, 0);
          let xCursor = Math.max(10, (sw - totalW) / 2);
          indices.forEach((bi, idx) => {
            const s = sizes[idx];
            const angle = angles[idx] || 0;
            slots[bi] = {
              x: Math.max(s.W / 2 + 8, Math.min(sw - s.W / 2 - 8, xCursor + s.W / 2)),
              y: Math.max(s.H / 2 + 12, yBottom - s.H / 2),
              angle
            };
            xCursor += s.W + effGap;
          });
          return yBottom - maxH;
        };

        if (sw > 900) {
          // Art-directed desktop composition: continuous layered bottom band + 2 upper shoulder boxes
          const bottomRow = [5, 3, 6, 4, 1];
          placeRow(bottomRow, sh - 6, Math.max(6, base.W * 0.045), [-0.03, 0.02, -0.018, 0.025, -0.03]);
          const s5 = boxSizeFor(5, base), s3 = boxSizeFor(3, base);
          const s6 = boxSizeFor(6, base), s4 = boxSizeFor(4, base);
          const sEdu = boxSizeFor(2, base);
          const sAbout = boxSizeFor(0, base);
          const leftTop = Math.min(slots[5].y - s5.H * 0.5, slots[3].y - s3.H * 0.5);
          const rightTop = Math.min(slots[6].y - s6.H * 0.5, slots[4].y - s4.H * 0.5);
          slots[2] = {
            x: Math.max(sEdu.W / 2 + 14, (slots[5].x + slots[3].x) * 0.5),
            y: Math.max(sEdu.H / 2 + 16, leftTop - sEdu.H * 0.51),
            angle: -0.02
          };
          slots[0] = {
            x: Math.min(sw - sAbout.W / 2 - 14, (slots[6].x + slots[4].x) * 0.5),
            y: Math.max(sAbout.H / 2 + 16, rightTop - sAbout.H * 0.51),
            angle: 0.02
          };
        } else {
          // Art-directed mobile composition: compact 3-tier bottom cluster leaving airy negative space above
          const yTier1Top = placeRow([5, 3, 4], sh - 6, 4, [-0.03, 0.015, 0.035]);
          const yTier2Top = placeRow([1, 6], yTier1Top - 5, Math.max(8, base.W * 0.08), [-0.05, 0.04]);
          placeRow([2, 0], yTier2Top - 5, Math.max(12, base.W * 0.14), [0.045, -0.055]);
        }

        return slots;
      }

      function clearAvalancheExtras() {
        ballItems.forEach(bi => { if (bi.body) backend.remove(bi.body); });
        ballItems = [];
        avalancheQueue = [];
        avalancheActive = false;
        avalancheElapsed = 0;
      }

      function createBoxes(addToWorld = true) {
        const base = applyBoxCSSVars();
        const bsz0 = boxPhysSize(base);
        bodySize = { W: bsz0.w, H: bsz0.h };
        boxBodies.forEach(b => backend.remove(b));
        boxBodies = [];
        clearAvalancheExtras();
        suspended.clear();
        stabilized.clear();
        const slots = computeInitialSlots(base);
        for (let i = 0; i < boxDefs.length; i++) {
          const s = slots[i];
          const bs = boxSizeFor(i, base);
          const pSz = boxPhysSize(bs);
          const body = backend.makeRect(s.x, s.y, pSz.w, pSz.h, {
            angle: s.angle,
            density: 0.00185 + (i % 3) * 0.00016,
            restitution: 0.16,
            friction: 0.32,
            frictionStatic: 0.48,
            frictionAir: 0.016
          });
          body.boxIndex = i;
          body._enteredStage = addToWorld;
          if (addToWorld) backend.add(body);
          boxBodies.push(body);
        }
        if (addToWorld) {
          for (let k = 0; k < 24; k++) backend.step(FIXED_DT);
          syncAllDOM();
        }
      }

      function startAvalanche(reduced = false, callbacks = {}) {
        if (!boxBodies.length) createBoxes(false);
        const base = applyBoxCSSVars();
        const { w: sw, h: sh } = stageBounds();
        ensureBallsCanvas();
        clearAvalancheExtras();
        onSettlingCb = typeof callbacks.onSettling === 'function' ? callbacks.onSettling : null;
        onSettledCb = typeof callbacks.onSettled === 'function' ? callbacks.onSettled : null;
        settleReported = false;

        // Check live viewport/stage dimensions first, then size & count balls for true ~half-screen fill
        const mobileScreen = sw <= 900 || isMobile();
        const isPortrait = sh > sw * 1.2;
        const areaStage = sw * sh;
        let area7 = 0;
        for (let i = 0; i < boxDefs.length; i++) {
          const bs = boxSizeFor(i, base);
          area7 += bs.W * bs.H;
        }
        const avgR = mobileScreen
          ? Math.max(12, Math.min(16.5, Math.min(sw, sh) * 0.038))
          : Math.max(14.8, Math.min(18.2, Math.min(sw, sh) * 0.0235));
        // Rigid 2D bodies occupy extra void volume (~1.20x for tilted boxes, ~0.62-0.67 packing fraction for spheres)
        const halfScreenArea = areaStage * (isPortrait ? 0.46 : 0.48);
        const boxOccupiedArea = area7 * (isPortrait ? 1.20 : 1.15);
        const ballZoneArea = Math.max(areaStage * 0.14, halfScreenArea - boxOccupiedArea);
        const packFactor = isPortrait ? 0.62 : 0.67;
        const packedSphereArea = ballZoneArea * packFactor;
        const rawBallCount = Math.round(packedSphereArea / (Math.PI * avgR * avgR));
        const ballCount = mobileScreen
          ? Math.max(48, Math.min(104, rawBallCount))
          : Math.max(120, Math.min(265, rawBallCount));

        const ballSpecs = [];
        for (let idx = 0; idx < ballCount; idx++) {
          const offset = ((idx * 7) % 5) - 2; // -2..+2
          const r = avgR * (1 + offset * 0.065);
          ballSpecs.push({ r, colorIdx: (idx * 2 + (idx % 3)) % BALL_PALETTE.length });
        }

        if (reduced) {
          // Accessible reduced-motion fallback: bottom-half settled 7 designated boxes + ping-pong balls
          rebuildWalls(true);
          for (let i = 0; i < boxDefs.length; i++) {
            const bs = boxSizeFor(i, base);
            const b = boxBodies[i];
            if (b) {
              const tx = Math.max(bs.W * 0.5 + 14, Math.min(sw - bs.W * 0.5 - 14, (sw / 8) * (i + 1)));
              const ty = Math.max(sh * 0.56 + bs.H * 0.5, sh * (0.64 + (i % 3) * 0.1));
              backend.setPose(b, tx, ty, ((i % 3) - 1) * 0.03); backend.add(b);
              b._enteredStage = true;
            }
          }
          ballSpecs.forEach((bs, k) => {
            const r = bs.r;
            const bx = Math.max(r + 8, Math.min(sw - r - 8, ((k + 0.5) / ballSpecs.length) * (sw - 20) + 10));
            const by = Math.max(sh * 0.52 + r, sh * (0.54 + ((k * 37) % 42) / 100));
            const body = backend.makeCircle(bx, by, r, { restitution: 0.72, friction: 0.14, frictionAir: 0.01 });
            body._enteredStage = true;
            backend.add(body);
            ballItems.push({ body, r, colorIdx: bs.colorIdx });
          });
          spawnLinks(true);
          for (let k = 0; k < 28; k++) backend.step(FIXED_DT);
          syncAllDOM();
          drawBallsCanvas();
          if (onSettlingCb) { const cb = onSettlingCb; onSettlingCb = null; cb(); }
          if (!settleReported) {
            settleReported = true;
            if (onSettledCb) { const cb = onSettledCb; onSettledCb = null; cb(); }
          }
          return;
        }

        // Dynamic falling wave: temporarily open top ceiling while raining objects in from above
        scheduleDropWaves(ballSpecs, false, reduced);
      }

      function scheduleDropWaves(ballSource, reuseExistingBalls, reduced = false) {
        const { w: sw, h: sh } = stageBounds();
        const base = boxDimensions();
        const mobileScreen = sw <= 900 || isMobile();
        const lanes = Math.max(4, Math.floor(sw / (sw > 900 ? 150 : 88)));

        // Pull all 7 designated boxes & existing balls out momentarily until their wave drops from above
        for (let i = 0; i < boxBodies.length; i++) {
          const b = boxBodies[i];
          if (b && !suspended.has(i)) backend.remove(b);
        }
        if (reuseExistingBalls) {
          for (let i = 0; i < ballItems.length; i++) {
            const b = ballItems[i].body;
            if (b) {
              backend.remove(b);
              b._enteredStage = false;
              b._stillTicks = 0;
            }
          }
        }

        if (reduced) {
          rebuildWalls(true, true);
          for (let i = 0; i < boxDefs.length; i++) {
            const bs = boxSizeFor(i, base);
            const b = boxBodies[i];
            if (b && !suspended.has(i)) {
              const tx = Math.max(bs.W * 0.5 + 14, Math.min(sw - bs.W * 0.5 - 14, (sw / 8) * (i + 1)));
              const ty = Math.max(sh * 0.56 + bs.H * 0.5, sh * (0.64 + (i % 3) * 0.1));
              b._enteredStage = true;
              b._renderPrevX = tx; b._renderPrevY = ty; b._renderPrevAng = ((i % 3) - 1) * 0.03;
              backend.setStatic(b, false);
              backend.setPose(b, tx, ty, b._renderPrevAng);
              backend.add(b);
            }
          }
          ballSource.forEach((entry, k) => {
            const r = entry.r;
            const bx = Math.max(r + 8, Math.min(sw - r - 8, ((k + 0.5) / ballSource.length) * (sw - 20) + 10));
            const by = Math.max(sh * 0.52 + r, sh * (0.54 + ((k * 37) % 42) / 100));
            const b = entry.body;
            if (b) {
              b._enteredStage = true;
              b._stillTicks = 0;
              b._renderPrevX = bx; b._renderPrevY = by; b._renderPrevAng = 0;
              backend.setStatic(b, false);
              backend.setPose(b, bx, by, 0);
              backend.add(b);
            }
          });
          spawnLinks(true);
          for (let k = 0; k < 28; k++) backend.step(FIXED_DT);
          syncAllDOM();
          drawBallsCanvas();
          if (onSettlingCb) { const cb = onSettlingCb; onSettlingCb = null; cb(); }
          if (!settleReported) {
            settleReported = true;
            if (onSettledCb) { const cb = onSettledCb; onSettledCb = null; cb(); }
          }
          return;
        }

        rebuildWalls(false, true);
        boxes.forEach(b=>b.style.visibility="hidden");
        const queue = [];
        const totalItems = boxDefs.length + ballSource.length;
        const interactiveOrder = [5, 3, 6, 4, 1, 2, 0];
        const colFracs = [0.14, 0.39, 0.63, 0.86, 0.26, 0.51, 0.75];
        const interactiveSet = new Map();
        interactiveOrder.forEach((boxIdx, k) => {
          const slot = Math.min(totalItems - 4, Math.round(totalItems * (0.19 + k * 0.111)));
          interactiveSet.set(slot, { boxIdx, xFrac: colFracs[k % colFracs.length], lane: k % lanes });
        });

        const staggerMs = Math.min(mobileScreen?10:13,(mobileScreen?715:930)/totalItems);
        let bPtr = 0;
        for (let stepIdx = 0; stepIdx < totalItems; stepIdx++) {
          const tMs = stepIdx * staggerMs;
          const inter = interactiveSet.get(stepIdx);
          if (inter) {
            queue.push({ kind: 'interactive', idx: inter.boxIdx, xFrac: inter.xFrac, lane: inter.lane, time: tMs });
          } else if (bPtr < ballSource.length) {
            queue.push({
              kind: reuseExistingBalls ? 'existingBall' : 'ball',
              item: reuseExistingBalls ? ballSource[bPtr] : null,
              spec: reuseExistingBalls ? null : ballSource[bPtr],
              lane: (bPtr * 3 + 1) % lanes,
              time: tMs
            });
            bPtr++;
          }
        }
        while (bPtr < ballSource.length) {
          queue.push({
            kind: reuseExistingBalls ? 'existingBall' : 'ball',
            item: reuseExistingBalls ? ballSource[bPtr] : null,
            spec: reuseExistingBalls ? null : ballSource[bPtr],
            lane: bPtr % lanes,
            time: queue.length * staggerMs
          });
          bPtr++;
        }

        const lastSpawnTime = queue.length ? queue[queue.length - 1].time : 0;
        queue.push({kind:'links',time:lastSpawnTime+55});
        avalancheQueue = queue;
        avalancheActive = true;
        avalancheElapsed = 0;
        avalancheCloseAt = Math.max(mobileScreen?1010:1280, lastSpawnTime + (mobileScreen?420:500));
        avalancheDoneAt = avalancheCloseAt + 110;
        syncAllDOM();
        drawBallsCanvas();
        wakeSimulation();
      }

      function bodyExtentY(b) {
        if (!b) return 0;
        if (b.shape === 'circle') return b.r || 12;
        const hw = (b.w || bodySize.W) * 0.5, hh = (b.h || bodySize.H) * 0.5;
        return Math.abs(Math.sin(b.angle || 0)) * hw + Math.abs(Math.cos(b.angle || 0)) * hh;
      }

      function areAllDrained() {
        const { h: sh } = stageBounds();
        if(links.some(({body:b})=>b && b.position.y<=sh+bodyExtentY(b)+22)) return false;
        for (let i = 0; i < boxBodies.length; i++) {
          if (suspended.has(i)) continue;
          const b = boxBodies[i];
          if (b && b.position.y <= sh + bodyExtentY(b) + 26) return false;
        }
        for (let i = 0; i < ballItems.length; i++) {
          const b = ballItems[i].body;
          if (b && b.position.y <= sh + bodyExtentY(b) + 22) return false;
        }
        return true;
      }

      function drainWorld({ reduced = false, onDrained } = {}) {
        draggedIndex = null;
        draggedBall = null;
        avalancheActive = false;
        avalancheQueue = [];
        for(const {body} of links) if(body){
          backend.wake(body);
          backend.setVelocity(body,0,5);
        }
        drainingActive = true;
        drainReported = false;
        drainElapsed = 0;
        drainMaxMs = reduced ? 240 : 820;
        onDrainDoneCb = typeof onDrained === 'function' ? onDrained : null;

        // Open bottom floor while retaining side funnels so objects physically fall out of viewport
        rebuildWalls(false, false);
        backend.gravity.x = 0;
        backend.gravity.y = reduced ? 3.4 : 2.65;

        for (let i = 0; i < boxBodies.length; i++) {
          if (suspended.has(i)) continue;
          const b = boxBodies[i];
          if (!b) continue;
          if (b.isStatic) backend.setStatic(b, false);
          stabilized.delete(i);
          b._enteredStage = true;
          backend.wake(b);
          backend.setVelocity(b, (Math.random() - 0.5) * 3.2, 4.2 + Math.random() * 2.8);
          backend.setAngularVelocity(b, (Math.random() - 0.5) * 0.11);
        }
        for (let i = 0; i < ballItems.length; i++) {
          const b = ballItems[i].body;
          if (!b) continue;
          b._enteredStage = true;
          b._stillTicks = 0;
          backend.wake(b);
          backend.setVelocity(b, (Math.random() - 0.5) * 5.6, 4.8 + Math.random() * 3.6);
          backend.setAngularVelocity(b, (Math.random() - 0.5) * 0.18);
        }
        wakeSimulation();
      }

      function refillWorld(targetTheme, { reduced = false, onSettling, onSettled } = {}) {
        clearLinks();
        drainingActive = false;
        drainReported = false;
        onDrainDoneCb = null;
        setVisualTheme(targetTheme);
        if (!boxBodies.length) {
          startAvalanche(reduced, { onSettling, onSettled });
          return;
        }
        suspended.clear();
        stabilized.clear();
        draggedIndex = null;
        draggedBall = null;
        onSettlingCb = typeof onSettling === 'function' ? onSettling : null;
        onSettledCb = typeof onSettled === 'function' ? onSettled : null;
        settleReported = false;
        backend.gravity.x = 0;
        backend.gravity.y = 1;
        scheduleDropWaves(ballItems, true, reduced);
      }

      function spawnAvalancheItem(entry) {
        if(entry.kind==='links') return spawnLinks(false);
        const { w: sw } = stageBounds();
        const laneW = sw / Math.max(4, Math.floor(sw / (sw > 900 ? 150 : 88)));
        const randX = (entry.lane + 0.18 + Math.random() * 0.64) * laneW;

        if (entry.kind === 'interactive') {
          const i = entry.idx;
          const bs = boxSizeFor(i);
          const b = boxBodies[i];
          if (!b || suspended.has(i)) return;
          boxes[i].style.visibility="";
          const baseX = typeof entry.xFrac === 'number'
            ? entry.xFrac * sw + (Math.random() - 0.5) * (sw * 0.06)
            : randX;
          const x = Math.max(bs.W * 0.56 + 10, Math.min(sw - bs.W * 0.56 - 10, baseX));
          const y = -(bs.H * 1.16) - 18 - Math.random() * 24;
          b._enteredStage = false;
          b._renderPrevX = x; b._renderPrevY = y; b._renderPrevAng = 0;
          backend.setPose(b, x, y, (Math.random() - 0.5) * 0.44);
          b._renderPrevAng = b.angle;
          backend.add(b);
          backend.setVelocity(b, (Math.random() - 0.5) * 3.2, 6.2 + Math.random() * 2.4);
          backend.setAngularVelocity(b, (Math.random() - 0.5) * 0.029);
          return;
        }

        if (entry.kind === 'ball' || entry.kind === 'existingBall') {
          const sp = entry.kind === 'existingBall' ? entry.item : entry.spec;
          const x = Math.max(sp.r + 8, Math.min(sw - sp.r - 8, (0.04 + Math.random() * 0.92) * sw));
          const y = -sp.r - 14 - Math.random() * 45;
          let body;
          if (entry.kind === 'existingBall') {
            body = entry.item.body;
            if (!body) return;
            backend.setStatic(body, false);
            backend.setPose(body, x, y, 0);
            body._enteredStage = false;
            body._stillTicks = 0;
            body._renderPrevX = x; body._renderPrevY = y; body._renderPrevAng = 0;
            backend.add(body);
          } else {
            body = backend.makeCircle(x, y, sp.r, {
              restitution: 0.72 + Math.random() * 0.06,
              friction: 0.14,
              frictionAir: 0.012,
              density: 0.00105
            });
            body._enteredStage = false;
            body._renderPrevX = x; body._renderPrevY = y; body._renderPrevAng = 0;
            backend.add(body);
            ballItems.push({ body, r: sp.r, colorIdx: sp.colorIdx });
          }
          backend.setVelocity(body, (Math.random() - 0.5) * 4.8, 7.4 + Math.random() * 3.2);
          backend.setAngularVelocity(body, (Math.random() - 0.5) * 0.16);
        }
      }

      function dampSlowBodiesAndSettle() {
        const nowTs = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        for (let i = 0; i < ballItems.length; i++) {
          const b = ballItems[i].body;
          if (!b || b.isStatic || b.isSleeping || !b._enteredStage || b === draggedBall || (b._pushGraceUntil || 0) > nowTs) continue;
          const vx = b.velocity.x || 0, vy = b.velocity.y || 0, av = b.angularVelocity || 0;
          const spdSq = vx * vx + vy * vy;
          const dispSq = b._renderPrevX !== undefined
            ? (b.position.x - b._renderPrevX) ** 2 + (b.position.y - b._renderPrevY) ** 2
            : spdSq;
          // Damp slow rolling oscillation in pockets without touching lively bounces
          if (spdSq < 0.75 && Math.abs(backend.gravity.x) < .15) {
            const nvx = vx * 0.84, nvy = vy * 0.84, nav = av * 0.76;
            if (window.Matter && b.parts) {
              window.Matter.Body.setVelocity(b, { x: nvx, y: nvy });
              window.Matter.Body.setAngularVelocity(b, nav);
            } else {
              b.velocity.x = nvx; b.velocity.y = nvy; b.angularVelocity = nav;
            }
          }
          if (dispSq < 0.06 && spdSq < 0.12 && Math.abs(av) < 0.025) {
            b._stillTicks = (b._stillTicks || 0) + 1;
            if (b._stillTicks >= 22) {
              b._stillTicks = 0;
              if (window.Matter && b.parts) {
                window.Matter.Body.setVelocity(b, { x: 0, y: 0 });
                window.Matter.Body.setAngularVelocity(b, 0);
                window.Matter.Sleeping.set(b, true);
              } else {
                b.velocity.x = 0; b.velocity.y = 0; b.angularVelocity = 0;
                b.isSleeping = true;
              }
            }
          } else {
            b._stillTicks = 0;
          }
        }
      }

      function clampBodyInsideStage(b) {
        if (b.isStatic || b.isSleeping) return;
        if(b.shape==='rect'&&!drainingActive){
          // Keep the printed face readable with a soft angular limit.
          const a=Math.abs(b.angle),sgn=Math.sign(b.angle);
          if(a>.55&&b.angularVelocity*sgn>0){
            const w=b.angularVelocity*Math.max(0,1-(a-.55)*2.6);
            if(b.parts)Matter.Body.setAngularVelocity(b,w);else b.angularVelocity=w
          }
          if(a>.94){
            if(b.parts)Matter.Body.setAngle(b,sgn*.94);else b.angle=sgn*.94
          }
        }
        const { w: sw, h: sh } = stageBounds();
        let extX, extY;
        if (b.shape === 'circle') {
          extX = extY = b.r;
        } else {
          const hw = (b.w || bodySize.W) * 0.5, hh = (b.h || bodySize.H) * 0.5;
          const c = Math.abs(Math.cos(b.angle)), s = Math.abs(Math.sin(b.angle));
          extX = Math.min(sw * 0.45, c * hw + s * hh);
          extY = Math.min(sh * 0.45, s * hw + c * hh);
        }
        const minX = extX, maxX = Math.max(minX, sw - extX);
        const minY = -12 + extY, maxY = Math.max(minY, sh - 6 - extY);

        if (!b._enteredStage && b.position.y >= minY) b._enteredStage = true;

        let nx = b.position.x, ny = b.position.y;
        let vx = b.velocity.x, vy = b.velocity.y;
        let clamped = false;
        const bounceX = (b.shape === 'circle' && Math.abs(vx) > 2.4) ? -0.55 : 0;
        const bounceY = (b.shape === 'circle' && Math.abs(vy) > 2.4) ? -0.55 : 0;
        // Clamp softly at the wall slop limit rather than snapping back 8px inward (eliminates pinched ball ping-pong)
        const limMinX = Math.max(extX * 0.35, minX - 2);
        const limMaxX = Math.min(sw - extX * 0.35, maxX + 2);
        const limMinY = Math.max(extY * 0.35, minY);
        const limMaxY = Math.min(sh - extY * 0.35, maxY + 2);
        if (nx < limMinX) { nx = limMinX; if (vx < 0) vx *= bounceX; clamped = true; }
        else if (nx > limMaxX) { nx = limMaxX; if (vx > 0) vx *= bounceX; clamped = true; }
        if (!drainingActive) {
          if ((b._enteredStage || ceilingClosed) && ny < limMinY) { ny = limMinY; if (vy < 0) vy *= bounceY; clamped = true; }
          else if (floorClosed && ny > limMaxY) { ny = limMaxY; if (vy > 0) vy *= bounceY; clamped = true; }
        }

        const maxSpd = drainingActive ? 34 : (b.shape === 'circle' ? 28 : MAX_SPEED);
        const speed = Math.hypot(vx, vy);
        if (speed > maxSpd) {
          const ratio = maxSpd / speed;
          vx *= ratio; vy *= ratio;
          if (window.Matter && b.parts) window.Matter.Body.setVelocity(b, { x: vx, y: vy });
          else { b.velocity.x = vx; b.velocity.y = vy; }
        } else if (clamped) {
          if (window.Matter && b.parts) {
            window.Matter.Body.setPosition(b, { x: nx, y: ny });
            window.Matter.Body.setVelocity(b, { x: vx, y: vy });
          } else {
            b.position.x = nx; b.position.y = ny;
            b.velocity.x = vx; b.velocity.y = vy;
          }
        }
        if (Math.abs(b.angularVelocity) > MAX_ANG_SPEED) {
          const av = Math.sign(b.angularVelocity) * MAX_ANG_SPEED;
          if (window.Matter && b.parts) window.Matter.Body.setAngularVelocity(b, av);
          else b.angularVelocity = av;
        }
      }

      function syncBoxDOM(i, alpha = 1) {
        if (suspended.has(i)) return;
        const box = boxes[i], b = boxBodies[i];
        if (!box || !b || box.classList.contains('held')) return;
        const { h: sh } = stageBounds();
        const pose = lerpBodyPose(b, alpha);
        const deg = pose.angle * 180 / Math.PI;
        const vxTilt = Math.max(-8, Math.min(8, (b.velocity.x || 0) * 0.45));
        const gxTilt = Math.max(-5, Math.min(5, backend.gravity.x * 5));
        const t = baseTilt[i];
        const px = pose.x.toFixed(2) + 'px';
        const py = pose.y.toFixed(2) + 'px';
        const rx = t.rx + 'deg';
        const ry = (t.ry + vxTilt + gxTilt).toFixed(2) + 'deg';
        const rz = deg.toFixed(2) + 'deg';
        const shOp = (0.8 * Math.max(0, Math.cos(pose.angle))).toFixed(2);
        const depthZ = String(15 + Math.max(0, Math.min(13, Math.round((pose.y / Math.max(1, sh)) * 13))));
        const cache = box._cssCache || (box._cssCache = {});
        // A single transform avoids invalidating inherited variables on every face.
        const transform = `translate3d(${px},${py},0) translate(-50%,-50%) rotateX(${rx}) rotateY(${ry}) rotateZ(${rz})`;
        if (cache.transform !== transform) {
          cache.transform = transform;
          box.style.transform = transform;
        }
        if (cache.zi !== depthZ) { cache.zi = depthZ; box.style.zIndex = depthZ; }
        if (cache.shOp !== shOp) {
          cache.shOp = shOp;
          const sh = box.querySelector('.shadow');
          if (sh) sh.style.opacity = shOp;
        }
      }

      function syncAllDOM(alpha = 1) {
        for(const {body,el} of links) if(body){
          const {x,y,angle}=lerpBodyPose(body,alpha);
          el.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%) rotate('+angle+'rad)';
        }
        for (let i = 0; i < boxBodies.length; i++) syncBoxDOM(i, alpha);
      }

      function allSleeping() {
        if(links.some(link=>link.body && !link.body.isSleeping)) return false;
        if (avalancheActive && avalancheQueue.length > 0) return false;
        for (let i = 0; i < boxBodies.length; i++) {
          if (suspended.has(i)) continue;
          const b = boxBodies[i];
          if (b && !b.isStatic && !b.isSleeping) return false;
        }
        for (let i = 0; i < ballItems.length; i++) {
          const b = ballItems[i].body;
          if (b && !b.isStatic && !b.isSleeping) return false;
        }
        return true;
      }

      // Link prizes use the same gravity, collision solver and drag controller as boxes.
      const links = [...document.querySelectorAll('.linkPrize')].map(el=>({el,body:null}));
      function clearLinks(){
        for(const link of links){
          if(link.body) backend.remove(link.body);
          link.body=null;
          link.el.hidden=true;
        }
      }
      function spawnLinks(reduced){
        clearLinks();
        const {w,h}=stageBounds();
        links.forEach((link,i)=>{
          link.el.hidden=false;
          const width=link.el.offsetWidth,height=link.el.offsetHeight;
          const left=Math.max(width/2+8,w*.2);
          const b=backend.makeRect(i?w-left:left,reduced?h*.43:-height,width,height,{
            radius:height*.46,angle:i ? .14 : -.14,density:.00145,
            restitution:.38,friction:.3,frictionAir:.014
          });
          b._enteredStage=reduced;
          link.body=b;
          backend.add(b);
          if(!reduced) backend.setVelocity(b,i?-.65:.65,8);
        });
      }

      function tick(now) {
        if (document.hidden) { rafId = null; return; }
        if (!lastTime) lastTime = now;
        const frameDt = Math.min(50, Math.max(0, now - lastTime));
        lastTime = now;

        if (drainingActive) {
          drainElapsed += frameDt;
          if (!drainReported && (areAllDrained() || drainElapsed >= drainMaxMs)) {
            drainReported = true;
            if (onDrainDoneCb) { const cb = onDrainDoneCb; onDrainDoneCb = null; cb(); }
          }
        }

        if (avalancheActive) {
          avalancheElapsed += frameDt;
          while (avalancheQueue.length > 0 && avalancheQueue[0].time <= avalancheElapsed) {
            spawnAvalancheItem(avalancheQueue.shift());
          }
          if (avalancheQueue.length === 0 && onSettlingCb) {
            const cb = onSettlingCb;
            onSettlingCb = null;
            cb();
          }
          if (avalancheQueue.length === 0 && avalancheElapsed >= avalancheCloseAt) {
            if (!ceilingClosed) {
              for (const b of boxBodies) if (b) b._enteredStage = true;
              for (const bi of ballItems) if (bi.body) bi.body._enteredStage = true;
              rebuildWalls(true, floorClosed);
            }
            if (avalancheElapsed >= avalancheDoneAt) avalancheActive = false;
          }
        }

        if (dragCtrl) dragCtrl.stepDrag();
        if (keyCtrl) keyCtrl.stepKeys(now);

        // A swinging claw can animate for seconds after the pile has settled.
        // Skip the solver and reuse the canvas until a body actually wakes.
        const resting = pileAtRest && !drainingActive && !avalancheActive && allSleeping();
        accumulator = resting ? 0 : accumulator + frameDt;
        let substeps = 0;
        let stepped = false;
        while (accumulator >= FIXED_DT && substeps < 3) {
          snapshotBodyPoses();
          backend.step(FIXED_DT);
          if (!drainingActive) dampSlowBodiesAndSettle();
          for (let i = 0; i < boxBodies.length; i++) {
            if (!suspended.has(i)) clampBodyInsideStage(boxBodies[i]);
          }
          for (let i = 0; i < ballItems.length; i++) clampBodyInsideStage(ballItems[i].body);
          for(const {body} of links) if(body) clampBodyInsideStage(body);
          accumulator -= FIXED_DT;
          substeps++;
          stepped = true;
        }
        if (substeps >= 3) accumulator = 0;

        const sleepingNow = !drainingActive && allSleeping();
        if (!drainingActive && !settleReported && avalancheQueue.length === 0 && ((sleepingNow && avalancheElapsed >= avalancheCloseAt) || !avalancheActive)) {
          settleReported = true;
          if (onSettledCb) { const cb = onSettledCb; onSettledCb = null; cb(); }
        }
        const renderAlpha = sleepingNow ? 1 : (stepped || !sleepingNow ? Math.max(0, Math.min(1, accumulator / FIXED_DT)) : 1);
        if (!resting) {
          syncAllDOM(renderAlpha);
          drawBallsCanvas(renderAlpha);
        }
        pileAtRest = sleepingNow;
        const swingActive = swingCtrl ? swingCtrl.step(frameDt / 1000) : false;

        const keepRunning = drainingActive || avalancheActive || !sleepingNow || swingActive || draggedIndex !== null || draggedBall !== null || (keyCtrl && keyCtrl.isActive());
        if (keepRunning) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
          lastTime = 0;
        }
      }

      function wakeSimulation() {
        if (document.hidden) return;
        if (!rafId) {
          lastTime = 0;
          rafId = requestAnimationFrame(tick);
        }
      }

      function wakeAllBodies() {
        for (const {body} of links) if(body) backend.wake(body);
        for (let i = 0; i < boxBodies.length; i++) {
          if (!suspended.has(i) && !stabilized.has(i)) backend.wake(boxBodies[i]);
        }
        for (let i = 0; i < ballItems.length; i++) backend.wake(ballItems[i].body);
        wakeSimulation();
      }

      let wakeX = 0, wakeY = 1;
      function setGravity(gx, gy) {
        if (!Number.isFinite(gx) || !Number.isFinite(gy)) return;
        const wasTilted = backend.gravity.x !== 0;
        backend.gravity.x = gx;
        backend.gravity.y = gy;
        // Accumulate gentle changes. Comparing adjacent sensor events misses slow rolls.
        if (Math.hypot(gx - wakeX, gy - wakeY) >= .055 || (wasTilted && gx === 0)) {
          wakeX = gx; wakeY = gy;
          wakeAllBodies();
        }
      }

      function applyShakeImpulse(ix = 0, iy = 0) {
        if (prefersReduced || busy || currentIndex !== null) return;
        const clampedX = Math.max(-1, Math.min(1, ix));
        const clampedY = Math.max(-1, Math.min(1, iy));
        for (let i = 0; i < boxBodies.length; i++) {
          if (suspended.has(i) || stabilized.has(i)) continue;
          const b = boxBodies[i];
          const dvx = (Math.random() - 0.5) * 4.4 + clampedX * 6.5;
          const dvy = -(2.8 + Math.random() * 2.6) + clampedY * 5.2;
          const vx = Math.max(-11, Math.min(11, (b.velocity.x || 0) + dvx));
          const vy = Math.max(-11, Math.min(11, (b.velocity.y || 0) + dvy));
          backend.setVelocity(b, vx, vy);
          backend.setAngularVelocity(b, Math.max(-0.14, Math.min(0.14, (b.angularVelocity || 0) + (Math.random() - 0.5) * 0.12)));
        }
        for (const bi of ballItems) {
          const b = bi.body;
          if (!b) continue;
          const dvx = (Math.random() - 0.5) * 7.5 + clampedX * 9.5;
          const dvy = -(4.2 + Math.random() * 4.0) + clampedY * 7.2;
          backend.setVelocity(b, Math.max(-16, Math.min(16, (b.velocity.x || 0) + dvx)), Math.max(-16, Math.min(16, (b.velocity.y || 0) + dvy)));
        }
        if (swingCtrl) swingCtrl.kick((Math.random() - 0.5) * 4.5 + clampedX * 14, (Math.random() - 0.5) * 8 + clampedX * 22);
        wakeAllBodies();
      }

      function findBallAt(x, y, extraPad = 12) {
        let best = null;
        let bestDist = Infinity;
        for (let i = 0; i < ballItems.length; i++) {
          const item = ballItems[i];
          const b = item.body;
          if (!b || b.isStatic) continue;
          const d = Math.hypot(x - b.position.x, y - b.position.y);
          if (d <= item.r + extraPad && d < bestDist) {
            bestDist = d;
            best = { item, body: b, r: item.r, dist: d };
          }
        }
        return best;
      }

      function pushBallsNear(x, y, vx, vy, radius = 22) {
        const nowTs = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
        let hitAny = false;
        const speed = Math.hypot(vx, vy);
        for (let i = 0; i < ballItems.length; i++) {
          const item = ballItems[i];
          const b = item.body;
          if (!b || b.isStatic || b === draggedBall) continue;
          const dx = b.position.x - x;
          const dy = b.position.y - y;
          const reach = item.r + radius;
          const dist = Math.hypot(dx, dy);
          if (dist >= reach) continue;
          hitAny = true;
          const falloff = 1 - dist / reach;
          const nx = dist > 1e-3 ? dx / dist : (Math.abs(vx) > 0.1 ? Math.sign(vx) : 1);
          const ny = dist > 1e-3 ? dy / dist : -0.6;
          const repulse = 1.6 + falloff * 3.4;
          const targetVx = Math.max(-18, Math.min(18, (b.velocity.x || 0) * 0.45 + vx * 0.62 * (0.45 + falloff * 0.55) + nx * repulse));
          const targetVy = Math.max(-18, Math.min(18, (b.velocity.y || 0) * 0.45 + vy * 0.62 * (0.45 + falloff * 0.55) + ny * repulse));
          b._pushGraceUntil = nowTs + 180;
          backend.wake(b);
          backend.setVelocity(b, targetVx, targetVy);
          if (speed > 0.3 || Math.abs(targetVx) > 0.2) {
            const spin = Math.max(-0.22, Math.min(0.22, (targetVx * 0.014) + ((nx * vy - ny * vx) * 0.008)));
            backend.setAngularVelocity(b, spin);
          }
        }
        if (hitAny) wakeAllBodies();
        return hitAny;
      }

      function getLiveCenter(i) {
        const b = boxBodies[i];
        if (!b) return { x: stage.clientWidth / 2, y: stage.clientHeight * 0.7 };
        return { x: b.position.x, y: b.position.y };
      }

      function getBoxPose(i) {
        const b = boxBodies[i];
        const s = boxSizeFor(i);
        const t = baseTilt[i] || { rx: -11, ry: 0 };
        if (!b) return { x: stage.clientWidth / 2, y: stage.clientHeight * 0.7, angle: 0, rx: t.rx, ry: t.ry, ...s };
        return { x: b.position.x, y: b.position.y, angle: b.angle || 0, rx: t.rx, ry: t.ry, ...s };
      }

      function stabilizeBox(i) {
        const b = boxBodies[i];
        if (!b || suspended.has(i)) return;
        stabilized.add(i);
        backend.setStatic(b, true);
      }

      function suspendBox(i) {
        const b = boxBodies[i];
        if (!b) return;
        stabilized.delete(i);
        suspended.add(i);
        backend.remove(b);
      }

      function restoreBox(i, x, y) {
        const b = boxBodies[i];
        if (!b) return;
        suspended.delete(i);
        stabilized.delete(i);
        backend.setStatic(b, false);
        b._renderPrevX = x; b._renderPrevY = y; b._renderPrevAng = 0;
        backend.setPose(b, x, y, 0);
        backend.add(b);
        backend.setVelocity(b, (Math.random() - 0.5) * 0.6, 0.9);
        backend.setAngularVelocity(b, (Math.random() - 0.5) * 0.025);
        clampBodyInsideStage(b);
        syncBoxDOM(i, 1);
        wakeAllBodies();
      }

      let lastView = stageBounds();
      function onResize() {
        const before=lastView;
        lastView=stageBounds();
        const sx=lastView.w/before.w, sy=lastView.h/before.h;
        const waiting=new Set(avalancheQueue.filter(e=>e.kind==='interactive').map(e=>e.idx));
        if(boxBodies.length&&!drainingActive){
          for(const b of [...boxBodies,...ballItems.map(i=>i.body),...links.map(i=>i.body).filter(Boolean)]){
            if(b._enteredStage && !b.isStatic){
              backend.setPose(b,b.position.x*sx,b.position.y*sy,b.angle);
              b._renderPrevX=b.position.x;b._renderPrevY=b.position.y
            }
          }
        }
        const oldW = bodySize.W, oldH = bodySize.H;
        const base = applyBoxCSSVars();
        const newSz = boxPhysSize(base);
        const newW = newSz.w, newH = newSz.h;
        rebuildWalls();
        if (!boxBodies.length) {
          bodySize = { W: newW, H: newH };
          return;
        }
        if (Math.abs(newW - oldW) > 1 || Math.abs(newH - oldH) > 1) {
          bodySize = { W: newW, H: newH };
          for (let i = 0; i < boxBodies.length; i++) {
            const oldB = boxBodies[i];
            const bs = boxSizeFor(i, base);
            const pSz = boxPhysSize(bs);
            const wasSuspended = suspended.has(i);
            const wasStatic = stabilized.has(i);
            const pos = { x: oldB.position.x, y: oldB.position.y };
            const ang = oldB.angle;
            if (!wasSuspended) backend.remove(oldB);
            const nb = backend.makeRect(pos.x, pos.y, pSz.w, pSz.h, {
              angle: ang,
              isStatic: false,
              density: 0.00185 + (i % 3) * 0.00016,
              restitution: 0.16,
              friction: 0.32,
              frictionStatic: 0.48,
              frictionAir: 0.016
            });
            if (wasStatic) backend.setStatic(nb, true);
            nb._enteredStage = oldB._enteredStage !== false;
            nb.boxIndex = i;
            boxBodies[i] = nb;
            if (!wasSuspended && !waiting.has(i)) {
              clampBodyInsideStage(nb);
              backend.add(nb);
            }
          }
        } else {
          for (let i = 0; i < boxBodies.length; i++) {
            if (!suspended.has(i)) clampBodyInsideStage(boxBodies[i]);
          }
        }
        for (let i = 0; i < ballItems.length; i++) clampBodyInsideStage(ballItems[i].body);
        if (ballsCanvas) ensureBallsCanvas();
        syncAllDOM();
        drawBallsCanvas();
        if (!drainingActive) wakeAllBodies();
        else wakeSimulation();
      }

      function init() {
        ensureBallSprites();
        rebuildWalls();
        applyBoxCSSVars();
      }

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
          lastTime = 0;
        } else {
          lastTime = 0;
          wakeSimulation();
        }
      });

      return {
        linkBody: el=>links.find(link=>link.el===el)?.body,
        engineName: backend.name,
        backend,
        get bodies() { return boxBodies; },
        get draggedIndex() { return draggedIndex; },
        set draggedIndex(v) { draggedIndex = v; },
        get draggedBall() { return draggedBall; },
        set draggedBall(v) { draggedBall = v; },
        findBallAt,
        pushBallsNear,
        isSuspended: i => suspended.has(i),
        isStabilized: i => stabilized.has(i),
        init,
        startAvalanche,
        drainWorld,
        refillWorld,
        areAllDrained,
        setVisualTheme,
        onResize,
        setGravity,
        applyShakeImpulse,
        getLiveCenter,
        getBoxPose,
        stabilizeBox,
        suspendBox,
        restoreBox,
        wakeSimulation,
        wakeAllBodies,
        stageBounds,
        syncBoxDOM,
        get decoBodies() { return []; },
        get ballBodies() { return ballItems.map(b => b.body); }
      };
    })();

    // -------------------------------------------------------------------------
    // Subtle damped inertial swinging + unified mechanical claw kinematics
    // -------------------------------------------------------------------------
    const swingCtrl = (() => {
      const clawState = { angle: 0, vel: 0 };
      const cableState = { x: 0, vel: 0 };
      const chainState = { angle: 0, vel: 0 };
      const rig = {
        x: (stage.clientWidth || 1280) / 2, targetX: (stage.clientWidth || 1280) / 2,
        rodH: 130, targetRodH: 130,
        span: 210, targetSpan: 210,
        openFrac: 1, targetOpen: 1,
        anim: null,
        openAnim: null,
        grabDamp: false,
        attached: null,
        initialized: false
      };
      const easeInOutCubic = t => t*t*(3-2*t);let prevDraw;
      const CLAW_ANCHOR_U = 136; // SVG units from top housing rim (y=0) to box top-center contact pocket
      const chainWrap = document.getElementById('chainWrap');
      const clawSvg = document.getElementById('clawSvg');
      const rodBase = document.getElementById('clawRodBase');
      const rodThreads = document.getElementById('clawRodThreads');
      const threadPat = document.getElementById('steelThreadPat');
      const cableShadow = document.getElementById('clawCableShadow');
      const cableBody = document.getElementById('clawCableBody');
      const cableCoils = document.getElementById('clawCableCoils');
      const cableHi = document.getElementById('clawCableHi');
      const clawHead = document.getElementById('clawHead');
      const clawPiston = document.getElementById('clawPiston');
      const clawYoke = document.getElementById('clawYoke');
      const strutUpperL = document.getElementById('strutUpperL');
      const strutUpperR = document.getElementById('strutUpperR');
      const strutLowerL = document.getElementById('strutLowerL');
      const strutLowerR = document.getElementById('strutLowerR');
      const pincerL = document.getElementById('pincerL');
      const pincerR = document.getElementById('pincerR');
      const pinElbowL = document.getElementById('pinElbowL');
      const pinElbowR = document.getElementById('pinElbowR');
      const pinYokeL = document.getElementById('pinYokeL');
      const pinYokeR = document.getElementById('pinYokeR');
      let lastClawX = null;

      function renderRig() {
        let key=[rig.x,rig.rodH,rig.span,rig.openFrac,cableState.x.toFixed(2),rig.attached ? clawState.angle.toFixed(2) : 0,rig.attached?.index,rig.attached?.liftBlend].join(',');
        if(key===prevDraw)return;prevDraw=key;
        claw.style.left = `${rig.x.toFixed(2)}px`;
        claw.style.setProperty('--rodH', `${rig.rodH.toFixed(2)}px`);
        claw.style.setProperty('--span', `${rig.span.toFixed(2)}px`);

        const spanPx = Math.max(96, rig.span);
        if (clawSvg) {
          const uPerPx = 240 / spanPx;
          const headTopU = Math.max(16, rig.rodH * uPerPx);
          const totalH_u = headTopU + 205;
          const svgH_px = totalH_u / uPerPx;

          clawSvg.setAttribute('viewBox', `0 0 240 ${totalH_u.toFixed(1)}`);
          clawSvg.style.width = `${spanPx.toFixed(2)}px`;
          clawSvg.style.height = `${svgH_px.toFixed(2)}px`;

          // Suspension threaded steel shaft anchored seamlessly into top housing cap (y = headTopU)
          const rodHeightU = headTopU + 38; // from y=-24 down to headTopU+14 inside collar
          if (rodBase) rodBase.setAttribute('height', rodHeightU.toFixed(1));
          if (rodThreads) rodThreads.setAttribute('height', rodHeightU.toFixed(1));
          if (threadPat) threadPat.setAttribute('patternTransform', `translate(0, ${headTopU.toFixed(2)})`);

          // Analytical 4-bar linkage + translating central piston
          const open = Math.max(0, Math.min(1, rig.openFrac));
          const thetaDeg = 126 + 14 * open;
          const theta = thetaDeg * Math.PI / 180;
          const L1 = 52, L2 = 50, Ux = 101, Uy = 45, Px = 108;
          const Ex = Ux + L1 * Math.cos(theta);
          const Ey = Uy + L1 * Math.sin(theta);
          const dx = Px - Ex;
          const dy = Math.sqrt(Math.max(16, L2 * L2 - dx * dx));
          const Py = Ey + dy;

          const lowerDegL = Math.atan2(Ey - Py, Ex - Px) * 180 / Math.PI;
          const lowerDegR = 180 - lowerDegL;
          const jawDegL = 3.2 + 9.2 * open;

          if (clawHead) clawHead.setAttribute('transform', `translate(0, ${headTopU.toFixed(2)})`);
          if (clawPiston) clawPiston.setAttribute('height', Math.max(8, Py - 53).toFixed(2));
          if (clawYoke) clawYoke.setAttribute('transform', `translate(0, ${Py.toFixed(2)})`);

          if (strutUpperL) strutUpperL.setAttribute('transform', `translate(${Ux},${Uy}) rotate(${thetaDeg.toFixed(2)})`);
          if (strutUpperR) strutUpperR.setAttribute('transform', `translate(${240 - Ux},${Uy}) rotate(${(180 - thetaDeg).toFixed(2)})`);
          if (strutLowerL) strutLowerL.setAttribute('transform', `translate(${Px},${Py.toFixed(2)}) rotate(${lowerDegL.toFixed(2)})`);
          if (strutLowerR) strutLowerR.setAttribute('transform', `translate(${240 - Px},${Py.toFixed(2)}) rotate(${lowerDegR.toFixed(2)})`);

          if (pincerL) pincerL.setAttribute('transform', `translate(${Ex.toFixed(2)},${Ey.toFixed(2)}) rotate(${jawDegL.toFixed(2)})`);
          if (pincerR) pincerR.setAttribute('transform', `translate(${(240 - Ex).toFixed(2)},${Ey.toFixed(2)}) rotate(${(-jawDegL).toFixed(2)})`);

          if (pinElbowL) { pinElbowL.setAttribute('cx', Ex.toFixed(2)); pinElbowL.setAttribute('cy', Ey.toFixed(2)); }
          if (pinElbowR) { pinElbowR.setAttribute('cx', (240 - Ex).toFixed(2)); pinElbowR.setAttribute('cy', Ey.toFixed(2)); }
          if (pinYokeL) { pinYokeL.setAttribute('cy', Py.toFixed(2)); }
          if (pinYokeR) { pinYokeR.setAttribute('cy', Py.toFixed(2)); }

          // Continuous coiled orange cable: top behind glass nav -> down beside housing/piston -> compact U-bend -> into yoke bottom port
          const portX = 124.5;
          const portY = headTopU + Py + 10;
          const bendStartY = headTopU + Math.max(76, Py - 5);
          const loopApexY = portY + 13;
          const bowX = 140 + (cableState.x * uPerPx * 0.9);
          const dMain = `M 140 -24 Q ${bowX.toFixed(1)} ${(headTopU * 0.48).toFixed(1)} 140 ${bendStartY.toFixed(1)} C 140 ${loopApexY.toFixed(1)} ${portX} ${loopApexY.toFixed(1)} ${portX} ${portY.toFixed(1)}`;
          const dHi = `M 139.2 -24 Q ${(bowX - 0.8).toFixed(1)} ${(headTopU * 0.48).toFixed(1)} 139.2 ${bendStartY.toFixed(1)} C 139.2 ${(loopApexY - 1.2).toFixed(1)} ${portX} ${(loopApexY - 1.2).toFixed(1)} ${portX} ${portY.toFixed(1)}`;

          const sh = window.innerHeight || 800;
          const idleR = isMobile() ? 94 : Math.max(106, Math.min(sh * .19, 152));
          const stretch = Math.max(0.84, Math.min(1.48, 0.92 + (rig.rodH - idleR) / 520));
          const dashOn = (1.35 * stretch).toFixed(2), dashOff = (2.05 * stretch).toFixed(2);
          const hiOn = (1.15 * stretch).toFixed(2), hiOff = (2.25 * stretch).toFixed(2);

          if (cableShadow) cableShadow.setAttribute('d', dMain);
          if (cableBody) cableBody.setAttribute('d', dMain);
          if (cableCoils) { cableCoils.setAttribute('d', dMain); cableCoils.setAttribute('stroke-dasharray', `${dashOn} ${dashOff}`); }
          if (cableHi) { cableHi.setAttribute('d', dHi); cableHi.setAttribute('stroke-dasharray', `${hiOn} ${hiOff}`); }
        }

        // Weld held box center directly to live claw pincer socket on every frame (zero CSS transition drift)
        if (rig.attached !== null) {
          const att = rig.attached;
          const box = boxes[att.index];
          if (box) {
            const anchorOff = boxSizeFor(att.index).H * 0.44;
            const anchorDistY = rig.rodH + CLAW_ANCHOR_U * (spanPx / 240);
            const swingRad = clawState.angle * Math.PI / 180;
            const gripX = rig.x - Math.sin(swingRad) * anchorDistY;
            const gripY = Math.cos(swingRad) * anchorDistY;
            const bx = gripX - Math.sin(swingRad) * anchorOff + att.offX*(1-att.liftBlend);
            const by = gripY + Math.cos(swingRad) * anchorOff + att.offY*(1-att.liftBlend);
            const b = att.liftBlend;
            const targetRx = -5, targetRy = isMobile() ? 0 : 8;
            const rx = att.startRx + (targetRx - att.startRx) * b;
            const ry = att.startRy + (targetRy - att.startRy) * b;
            const rz = att.startRz * (1 - b) + clawState.angle * b;
            att.liveX = bx;
            att.liveY = by;
            att.liveRz = rz;
            box.style.setProperty('--held-x', `${bx.toFixed(2)}px`);
            box.style.setProperty('--held-y', `${by.toFixed(2)}px`);
            box.style.setProperty('--held-rx', `${rx.toFixed(2)}deg`);
            box.style.setProperty('--held-ry', `${ry.toFixed(2)}deg`);
            box.style.setProperty('--held-rz', `${rz.toFixed(2)}deg`);
          }
        }
      }

      function dampForGrab(active = true) {
        rig.grabDamp = !!active;
        if (active) { clawState.vel *= 0.25; physics.wakeSimulation(); }
      }

      function attachBox(i) {
        rig.grabDamp = false;
        const p = physics.getBoxPose(i);
        const box = boxes[i];
        rig.attached = {
          index: i,
          offX:p.x-rig.x,offY:p.y-(rig.rodH+CLAW_ANCHOR_U*rig.span/240+p.H*.44),
          startRx: p.rx,
          startRy: p.ry,
          startRz: (p.angle || 0) * 180 / Math.PI,
          liftBlend: 0,
          liveX: p.x,
          liveY: p.y,
          liveRz: (p.angle || 0) * 180 / Math.PI
        };
        if(box){box.style.removeProperty("transform");box.classList.add("held");box._cssCache={}}
        renderRig();
        physics.wakeSimulation();
      }

      function detachBox() {
        const att = rig.attached;
        rig.attached = null;
        if (!att) return null;
        const box = boxes[att.index];
        const rx = att.startRx + (-8 - att.startRx) * att.liftBlend;
        const ry = att.startRy + ((isMobile() ? 0 : 12) - att.startRy) * att.liftBlend;
        if (box) {
          box.style.setProperty('--px', `${att.liveX.toFixed(2)}px`);
          box.style.setProperty('--py', `${att.liveY.toFixed(2)}px`);
          box.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
          box.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
          box.style.setProperty('--rz', `${att.liveRz.toFixed(2)}deg`);
          box.classList.remove('held');
        }
        return { x: att.liveX, y: att.liveY, rz: att.liveRz };
      }

      function snapToTarget() {
        rig.anim = null;
        rig.openAnim = null;
        rig.x = rig.targetX;
        rig.rodH = rig.targetRodH;
        rig.span = rig.targetSpan;
        rig.openFrac = rig.targetOpen;
        clawState.angle = 0; clawState.vel = 0;
        cableState.x = 0; cableState.vel = 0;
        if (rig.attached) rig.attached.liftBlend = 1;
        claw.style.setProperty('--claw-swing', '0deg');
        lastClawX = rig.x;
        renderRig();
      }

      function setClawTarget(xPx, rodHeight, spanPx, immediate = false, durSec = 0.32) {
        rig.targetX = xPx;
        rig.targetRodH = rodHeight;
        rig.targetSpan = spanPx;
        if (immediate || !rig.initialized || prefersReduced) {
          rig.anim = null;
          rig.x = xPx;
          rig.rodH = rodHeight;
          rig.span = spanPx;
          rig.targetOpen = claw.classList.contains('open') ? 1 : 0;
          rig.openFrac = rig.targetOpen;
          if (rig.attached) rig.attached.liftBlend = 1;
          rig.initialized = true;
          lastClawX = xPx;
          renderRig();
          if (immediate || prefersReduced) return;
        }
        rig.anim = {
          fromX: rig.x,
          fromRodH: rig.rodH,
          fromSpan: rig.span,
          fromLift: rig.attached ? rig.attached.liftBlend : 1,
          t: 0,
          dur: durSec*.72, started: performance.now()
        };
        physics.wakeSimulation();
      }

      function setClawOpen(open, immediate = false) {
        claw.classList.toggle('open', open);
        const want = open ? 1 : 0;
        rig.targetOpen = want;
        if (immediate || prefersReduced) {
          rig.openAnim = null;
          rig.openFrac = want;
          renderRig();
          return;
        }
        if (Math.abs(rig.openFrac - want) > 0.002) {
          rig.openAnim = { fromOpen: rig.openFrac, t: 0, dur: 0.15, started: performance.now() };
        }
        physics.wakeSimulation();
      }

      function kick(clawImpulse = 0, chainImpulse = 0) {
        if (prefersReduced) return;
        clawState.vel += clawImpulse;
        cableState.vel += -clawImpulse * 0.6;
        chainState.vel += chainImpulse;
        physics.wakeSimulation();
      }

      function setChainAngle(deg) {
        chainState.angle = Math.max(-14, Math.min(14, deg));
        chainState.vel = 0;
        if (chainWrap && !chainWrap.classList.contains('dragging')) {
          chainWrap.style.setProperty('--swing', chainState.angle.toFixed(2) + 'deg');
        }
        physics.wakeSimulation();
      }

      function reset() {
        clawState.angle = 0; clawState.vel = 0;
        cableState.x = 0; cableState.vel = 0;
        chainState.angle = 0; chainState.vel = 0;
        rig.x = rig.targetX;
        rig.rodH = rig.targetRodH;
        rig.span = rig.targetSpan;
        rig.openFrac = rig.targetOpen;
        claw.style.setProperty('--claw-swing', '0deg');
        renderRig();
        if (chainWrap) chainWrap.style.setProperty('--swing', '0deg');
      }

      function step(dtSec) {
        if (prefersReduced) { if(rig.anim||rig.openAnim)snapToTarget();reset();return false; }
        if (pulling) return false;
        const dt = Math.min(0.05, Math.max(0.004, dtSec || 0.016));

        rig.targetOpen = claw.classList.contains('open') ? 1 : 0;
        if (rig.anim) {
          rig.anim.t = Math.min(rig.anim.dur, (performance.now()-rig.anim.started)/1000);
          const e = easeInOutCubic(rig.anim.t / rig.anim.dur);
          rig.x = rig.anim.fromX + (rig.targetX - rig.anim.fromX) * e;
          rig.rodH = rig.anim.fromRodH + (rig.targetRodH - rig.anim.fromRodH) * e;
          rig.span = rig.anim.fromSpan + (rig.targetSpan - rig.anim.fromSpan) * e;
          if (rig.attached) rig.attached.liftBlend = rig.anim.fromLift + (1 - rig.anim.fromLift) * e;
          if (rig.anim.t >= rig.anim.dur) {
            rig.x = rig.targetX; rig.rodH = rig.targetRodH; rig.span = rig.targetSpan;
            if (rig.attached) rig.attached.liftBlend = 1;
            rig.anim = null;
          }
        } else {
          const moveAlpha = 1 - Math.exp(-10 * dt);
          rig.x += (rig.targetX - rig.x) * moveAlpha;
          rig.rodH += (rig.targetRodH - rig.rodH) * moveAlpha;
          rig.span += (rig.targetSpan - rig.span) * moveAlpha;
          if (rig.attached && rig.attached.liftBlend < 1) {
            rig.attached.liftBlend += (1 - rig.attached.liftBlend) * moveAlpha;
            if (1 - rig.attached.liftBlend < 0.004) rig.attached.liftBlend = 1;
          }
        }

        if (rig.openAnim) {
          rig.openAnim.t = Math.min(rig.openAnim.dur, (performance.now()-rig.openAnim.started)/1000);
          const eo = easeInOutCubic(rig.openAnim.t / rig.openAnim.dur);
          rig.openFrac = rig.openAnim.fromOpen + (rig.targetOpen - rig.openAnim.fromOpen) * eo;
          if (rig.openAnim.t >= rig.openAnim.dur) {
            rig.openFrac = rig.targetOpen;
            rig.openAnim = null;
          }
        } else {
          rig.openFrac += (rig.targetOpen - rig.openFrac) * (1 - Math.exp(-16 * dt));
        }

        if (Math.abs(rig.targetX - rig.x) < 0.08) rig.x = rig.targetX;
        if (Math.abs(rig.targetRodH - rig.rodH) < 0.08) rig.rodH = rig.targetRodH;
        if (Math.abs(rig.targetSpan - rig.span) < 0.08) rig.span = rig.targetSpan;
        if (Math.abs(rig.targetOpen - rig.openFrac) < 0.002) rig.openFrac = rig.targetOpen;

        // Track rendered claw horizontal velocity for subtle lag
        if (lastClawX !== null && !rig.grabDamp) {
          const dx = rig.x - lastClawX;
          if (Math.abs(dx) > 0.25) {
            clawState.vel += Math.max(-12, Math.min(12, dx * (rig.attached?.115:.21)));
            cableState.vel += Math.max(-8, Math.min(8, -dx * 0.22));
          }
        }
        lastClawX = rig.x;

        const gx = physics.backend.gravity.x || 0;
        const clawTarget = rig.grabDamp ? 0 : Math.max(-3.2, Math.min(3.2, -gx * 3.0));
        const chainTarget = Math.max(-8, Math.min(8, -gx * 7.5));

        // Damped spring integration
        const kClaw = rig.grabDamp ? 122 : 46, dClaw = rig.grabDamp ? 21 : rig.attached ? 8.1 : 4.6;
        clawState.vel += ((clawTarget - clawState.angle) * kClaw - clawState.vel * dClaw) * dt;
        clawState.angle = Math.max(-32, Math.min(32, clawState.angle + clawState.vel * dt));

        const kCable = 46, dCable = 8.4;
        cableState.vel += ((-cableState.x) * kCable - cableState.vel * dCable) * dt;
        cableState.x = Math.max(-5, Math.min(5, cableState.x + cableState.vel * dt));

        claw.style.setProperty('--claw-swing', clawState.angle.toFixed(2) + 'deg');
        renderRig();

        let chainMoving = false;
        if (chainWrap && !chainWrap.classList.contains('dragging')) {
          const kChain = 32, dChain = 5.4;
          chainState.vel += ((chainTarget - chainState.angle) * kChain - chainState.vel * dChain) * dt;
          chainState.angle = Math.max(-14, Math.min(14, chainState.angle + chainState.vel * dt));
          chainWrap.style.setProperty('--swing', chainState.angle.toFixed(2) + 'deg');
          chainMoving = Math.abs(chainState.angle - chainTarget) > 0.03 || Math.abs(chainState.vel) > 0.05;
        }

        const rigMoving = !!rig.anim || !!rig.openAnim ||
          rig.x !== rig.targetX ||
          rig.rodH !== rig.targetRodH ||
          rig.span !== rig.targetSpan ||
          rig.openFrac !== rig.targetOpen ||
          (rig.attached && rig.attached.liftBlend < 1);
        const clawMoving = rigMoving || Math.abs(clawState.angle - clawTarget) > 0.02 || Math.abs(clawState.vel) > 0.04 || Math.abs(cableState.x) > 0.03 || Math.abs(cableState.vel) > 0.04;
        return clawMoving || chainMoving;
      }

            function pull(x,len,deg){
        setClawTarget(x,len,clawSpan(),true);
        clawState.angle=prefersReduced?0:deg;clawState.vel=0;
        cableState.x=-deg*.24;
        claw.style.setProperty('--claw-swing',clawState.angle+'deg');
        renderRig();
      }
      function travel(){
        if(prefersReduced)return Promise.resolve();
        return new Promise(resolve=>{
          const anim=rig.anim,open=rig.openAnim;
          function check(){
            if((anim&&rig.anim===anim)||(open&&rig.openAnim===open)) requestAnimationFrame(check);
            else resolve()
          }
          check()
        })
      }
      return {pull,travel,kick, setChainAngle, setClawTarget, setClawOpen, dampForGrab, attachBox, detachBox, snapToTarget, getAnchorU: () => CLAW_ANCHOR_U, reset, step };

    })();

    // -------------------------------------------------------------------------
    // Interactive drag, push & throw for boxes and ping-pong balls
    // -------------------------------------------------------------------------
    const dragCtrl = (() => {
      let active = null;
      let suppressClick = { index: null, until: 0 };
      const DRAG_THRESHOLD_BOX = 6;
      const DRAG_THRESHOLD_BALL = 2;

      function stagePoint(clientX, clientY) {
        const r = stage.getBoundingClientRect();
        return { x: clientX - r.left, y: clientY - r.top };
      }

      function onPointerDown(e) {
        if (!entered || busy || currentIndex !== null || isWorldTransitioning()) return;
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        const target = e.target;
        const hasClosest = target && typeof target.closest === 'function';
        const prize=hasClosest && target.closest('.linkPrize');
        const boxEl = hasClosest ? target.closest('.box,.linkPrize a') : null;

        if (boxEl) {
          const i = prize ? prize.id : Number(boxEl.dataset.index);
          if (!prize && (!Number.isInteger(i) || physics.isSuspended(i) || physics.isStabilized(i))) return;
          const pt = stagePoint(e.clientX, e.clientY);
          const body = prize ? physics.linkBody(prize) : physics.bodies[i];
          if(!body) return;
          if(e.isTrusted&&boxEl.setPointerCapture)boxEl.setPointerCapture(e.pointerId);
          active = {
            kind: 'box', prize,
            index: i,
            boxEl,
            body,
            pointerId: e.pointerId,
            startClientX: e.clientX,
            startClientY: e.clientY,
            targetX: pt.x,
            targetY: pt.y,
            grabOffsetX: pt.x - body.position.x,
            grabOffsetY: pt.y - body.position.y,
            moved: false,
            samples: [{ x: pt.x, y: pt.y, t: performance.now() }]
          };
          return;
        }

        // Skip top bar, pull chain, mascot note overlay, open overlay, or interactive chrome
        if (hasClosest && target.closest('#topbar, #chainWrap, #mascot-stage, #contentLayer, button, a')) return;
        const pt = stagePoint(e.clientX, e.clientY);
        const pad = e.pointerType === 'touch' ? 18 : 12;
        const hitBall = physics.findBallAt(pt.x, pt.y, pad);
        if (hitBall) {
          const b = hitBall.body;
          physics.backend.wake(b);
          active = {
            kind: 'ball',
            body: b,
            pointerId: e.pointerId,
            startClientX: e.clientX,
            startClientY: e.clientY,
            targetX: pt.x,
            targetY: pt.y,
            prevX: pt.x,
            prevY: pt.y,
            grabOffsetX: (pt.x - b.position.x) * 0.35,
            grabOffsetY: (pt.y - b.position.y) * 0.35,
            moved: false,
            samples: [{ x: pt.x, y: pt.y, t: performance.now() }]
          };
          pile.style.cursor = 'grabbing';
        } else {
          active = {
            kind: 'sweep',
            pointerId: e.pointerId,
            startClientX: e.clientX,
            startClientY: e.clientY,
            targetX: pt.x,
            targetY: pt.y,
            prevX: pt.x,
            prevY: pt.y,
            moved: false,
            samples: [{ x: pt.x, y: pt.y, t: performance.now() }]
          };
        }
      }

      function onPointerMove(e) {
        const pt = stagePoint(e.clientX, e.clientY);
        if (!active) {
          if (entered && !busy && currentIndex === null && !isWorldTransitioning() && e.pointerType !== 'touch') {
            const overBox = e.target && typeof e.target.closest === 'function' && e.target.closest('.box, #topbar, #chainWrap, #contentLayer,#claw');
            pile.style.cursor = !overBox && physics.findBallAt(pt.x, pt.y, 6) ? 'grab' : '';
          }
          return;
        }
        if (e.pointerId !== active.pointerId) return;

        const threshold = active.kind === 'box' ? DRAG_THRESHOLD_BOX : DRAG_THRESHOLD_BALL;
        if (!active.moved) {
          if (Math.hypot(e.clientX - active.startClientX, e.clientY - active.startClientY) <= threshold) return;
          active.moved = true;
          if (active.kind === 'box') {
            active.boxEl.classList.add('dragging-box');
            if (active.body) active.body._isDragged = true;
            physics.draggedIndex = active.index;
          } else if (active.kind === 'ball') {
            active.body._isDragged = true;
            physics.draggedBall = active.body;
          }
          physics.wakeAllBodies();
        }

        const { w: sw, h: sh } = physics.stageBounds();
        const padEdge = active.kind === 'box' ? 24 : 10;
        active.prevX = active.targetX;
        active.prevY = active.targetY;
        active.targetX = Math.max(padEdge, Math.min(sw - padEdge, pt.x));
        active.targetY = Math.max(padEdge, Math.min(sh - padEdge, pt.y));

        const now = performance.now();
        active.samples.push({ x: active.targetX, y: active.targetY, t: now });
        while (active.samples.length > 6 || (active.samples.length > 2 && now - active.samples[0].t > 90)) {
          active.samples.shift();
        }

        if (active.kind === 'sweep') {
          const vx = Math.max(-18, Math.min(18, (active.targetX - active.prevX) * 0.9));
          const vy = Math.max(-18, Math.min(18, (active.targetY - active.prevY) * 0.9));
          physics.pushBallsNear(active.targetX, active.targetY, vx, vy, e.pointerType === 'touch' ? 26 : 22);
        }
      }

      function computeThrowVelocity(samples, maxSpd) {
        const first = samples[0], last = samples[samples.length - 1];
        const dt = Math.max(16, (last?.t || 0) - (first?.t || 0));
        const vx = first && last ? ((last.x - first.x) / dt) * 16 : 0;
        const vy = first && last ? ((last.y - first.y) / dt) * 16 : 0;
        return {
          vx: Math.max(-maxSpd, Math.min(maxSpd, vx)),
          vy: Math.max(-maxSpd, Math.min(maxSpd, vy))
        };
      }

      function finishDrag(e) {
        if (!active || e.pointerId !== active.pointerId) return;
        const cur = active;
        active = null;
        if (cur.kind === 'box') {
          physics.draggedIndex = null;
          if (cur.body) cur.body._isDragged = false;
          cur.boxEl.classList.remove('dragging-box');
          if (cur.moved) {
            suppressClick = { index: cur.index, until: performance.now() + 220 };
            const b = cur.prize ? cur.body : physics.bodies[cur.index];
            if (b && !physics.isSuspended(cur.index) && !physics.isStabilized(cur.index)) {
              const v = computeThrowVelocity(cur.samples, 16);
              physics.backend.setVelocity(b, v.vx, v.vy);
              physics.wakeAllBodies();
            }
          }
          return;
        }

        if (cur.kind === 'ball') {
          physics.draggedBall = null;
          if (cur.body) cur.body._isDragged = false;
          pile.style.cursor = '';
          if (cur.moved && cur.body) {
            const v = computeThrowVelocity(cur.samples, 20);
            cur.body._pushGraceUntil = performance.now() + 200;
            physics.backend.wake(cur.body);
            physics.backend.setVelocity(cur.body, v.vx, v.vy);
            physics.backend.setAngularVelocity(cur.body, Math.max(-0.22, Math.min(0.22, v.vx * 0.015)));
            physics.wakeAllBodies();
          }
          return;
        }

        pile.style.cursor = '';
      }

      function stepDrag() {
        if (!active || !active.moved) return;
        if (active.kind === 'box') {
          const b = active.prize ? active.body : physics.bodies[active.index];
          if (!b || physics.isSuspended(active.index) || physics.isStabilized(active.index)) return;
          const desiredX = active.targetX - active.grabOffsetX * 0.4;
          const desiredY = active.targetY - active.grabOffsetY * 0.4;
          const dx = desiredX - b.position.x;
          const dy = desiredY - b.position.y;
          physics.backend.setVelocity(b, Math.max(-18, Math.min(18, dx * 0.34)), Math.max(-18, Math.min(18, dy * 0.34)));
          physics.backend.setAngularVelocity(b, Math.max(-0.14, Math.min(0.14, (dx * 0.0022) - b.angle * 0.08)));
          physics.wakeAllBodies();
        } else if (active.kind === 'ball') {
          const b = active.body;
          if (!b || b.isStatic) return;
          const desiredX = active.targetX - active.grabOffsetX;
          const desiredY = active.targetY - active.grabOffsetY;
          const dx = desiredX - b.position.x;
          const dy = desiredY - b.position.y;
          const vx = Math.max(-20, Math.min(20, dx * 0.42));
          const vy = Math.max(-20, Math.min(20, dy * 0.42));
          b._pushGraceUntil = performance.now() + 180;
          physics.backend.wake(b);
          physics.backend.setVelocity(b, vx, vy);
          physics.backend.setAngularVelocity(b, Math.max(-0.22, Math.min(0.22, vx * 0.014)));
          physics.wakeAllBodies();
        }
      }

      function consumeClickBlock(i) {
        if (suppressClick.index === i && performance.now() <= suppressClick.until) {
          suppressClick.index = null;
          return true;
        }
        return false;
      }

      for(const anchor of document.querySelectorAll('.linkPrize a')){
        anchor.draggable=false;
        let dragged=false;
        anchor.addEventListener('pointerdown',e=>{
          dragged=false;
          onPointerDown(e);
        });
        anchor.addEventListener('pointerup',()=>{dragged=!!active?.moved});
        anchor.addEventListener('click',e=>{
          if(e.detail && (dragged || isWorldTransitioning())) e.preventDefault();
          e.stopPropagation();
        });
      }
      pile.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerup', finishDrag);
      window.addEventListener('pointercancel', finishDrag);

      return { stepDrag, consumeClickBlock };
    })();

    // -------------------------------------------------------------------------
    // Keyboard-controlled gravity (Arrow keys / WASD when idle)
    // -------------------------------------------------------------------------
    const keyCtrl = (() => {
      const held = new Set();
      let pulseUntil = 0;
      let pulseVec = { x: 0, y: 1 };
      const keyMap = {
        ArrowLeft: [-1, 0], KeyA: [-1, 0],
        ArrowRight: [1, 0], KeyD: [1, 0],
        ArrowUp: [0, -1], KeyW: [0, -1],
        ArrowDown: [0, 1], KeyS: [0, 1]
      };

      function computeVector() {
        let kx = 0, ky = 0;
        for (const k of held) {
          const v = keyMap[k];
          if (v) { kx += v[0]; ky += v[1]; }
        }
        if (kx === 0 && ky === 0) return null;
        const len = Math.hypot(kx, ky) || 1;
        return { x: kx / len, y: ky / len };
      }

      window.addEventListener('keydown', e => {
        if (!entered || busy || currentIndex !== null || isWorldTransitioning()) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target && e.target.closest && e.target.closest('.reveal, input, textarea, select, [contenteditable]')) return;
        if (e.code === 'KeyR' || e.code === 'Digit0') {
          held.clear();
          pulseUntil = 0;
          physics.setGravity(0, 1);
          return;
        }
        if (!keyMap[e.code]) return;
        if (e.code.startsWith('Arrow')) e.preventDefault();
        held.add(e.code);
        const vec = computeVector();
        if (vec) {
          pulseVec = vec;
          pulseUntil = performance.now() + 260;
          physics.setGravity(vec.x, vec.y);
          swingCtrl.kick(-vec.x * 1.4, -vec.x * 2.5);
        }
      });

      window.addEventListener('keyup', e => {
        if (!held.delete(e.code)) return;
        if (held.size === 0 && performance.now() >= pulseUntil) {
          physics.setGravity(0, 1);
        } else {
          const vec = computeVector();
          if (vec) physics.setGravity(vec.x, vec.y);
        }
      });

      window.addEventListener('blur', () => {
        if (!held.size && !pulseUntil) return;
        held.clear();
        pulseUntil = 0;
        physics.setGravity(0, 1);
      });

      function stepKeys(now) {
        if (busy || currentIndex !== null || isWorldTransitioning()) { held.clear(); pulseUntil = 0; return; }
        const vec = computeVector();
        if (vec) {
          physics.setGravity(vec.x, vec.y);
        } else if (pulseUntil > 0) {
          if (now < pulseUntil) {
            physics.setGravity(pulseVec.x, pulseVec.y);
          } else {
            pulseUntil = 0;
            physics.setGravity(0, 1);
          }
        }
      }

      return {
        isActive: () => held.size > 0 || performance.now() < pulseUntil,
        stepKeys
      };
    })();

    // -------------------------------------------------------------------------
    // Mobile sensor controller (DeviceOrientationEvent + DeviceMotionEvent)
    // -------------------------------------------------------------------------
    const motionCtrl = (() => {
      const hasOrient = 'DeviceOrientationEvent' in window;
      const hasMotion = 'DeviceMotionEvent' in window;
      const supported = hasOrient || hasMotion;
      const needsPermission =
        (hasOrient && typeof DeviceOrientationEvent.requestPermission === 'function') ||
        (hasMotion && typeof DeviceMotionEvent.requestPermission === 'function');

      let enabled = false;
      let orientListening = false;
      let motionListening = false;
      let allowedOrient = false, allowedMotion = false;
      let lastOrientation = -Infinity, lastSample = -Infinity, lastAngle;
      let pendingOrientation = null;
      const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      let smoothGx = 0, smoothGy = 1;
      let hpLow = { x: 0, y: 0, z: 0, init: false };
      let lastShakeAt = 0;

      function getScreenAngle() {
        const raw = (screen.orientation && typeof screen.orientation.angle === 'number')
          ? screen.orientation.angle
          : (typeof window.orientation === 'number' ? window.orientation : 0);
        return ((raw % 360) + 360) % 360;
      }

      function mapToScreen(dx, dy, a = getScreenAngle()) {
        if (a === 90) return { x: dy, y: -dx };
        if (a === 180) return { x: -dx, y: -dy };
        if (a === 270) return { x: -dy, y: dx };
        return { x: dx, y: dy };
      }

      function applyTilt(x, y, now) {
        if (keyCtrl.isActive() || document.hidden) return;
        const angle = getScreenAngle();
        const tilt = mapToScreen(x, y, angle);
        // Keep a floor when the phone lies flat. A mild roll must overcome static friction.
        const side = Math.max(0, Math.abs(tilt.x) - .035);
        const gx = Math.sign(tilt.x) * Math.min(1.45, side * 7.5);
        const gy = tilt.y < -.45 ? Math.max(-1, tilt.y) : Math.max(.6, Math.min(1, tilt.y));
        // A rotation changes axes. Never blend the old screen direction into the new one.
        const alpha = angle !== lastAngle ? 1 : 1 - Math.exp(-Math.max(1, now - lastSample) / 45);
        lastAngle = angle;
        lastSample = now;
        smoothGx += (gx - smoothGx) * alpha;
        smoothGy += (gy - smoothGy) * alpha;
        if (!gx && Math.abs(smoothGx) < .03) smoothGx = 0;
        physics.setGravity(smoothGx, smoothGy);
      }

      function onOrientation(e) {
        if (!enabled || prefersReduced || busy || currentIndex !== null || isWorldTransitioning()) return;
        if (!Number.isFinite(e.beta) || !Number.isFinite(e.gamma) || Math.abs(e.beta)>180 || Math.abs(e.gamma)>90) return;
        // DevTools may emit a single reading while the prizes are still dropping.
        if (!entered) {
          pendingOrientation = { beta: e.beta, gamma: e.gamma };
          return;
        }
        const b = e.beta * Math.PI / 180;
        const g = e.gamma * Math.PI / 180;
        lastOrientation = performance.now();
        applyTilt(Math.cos(b) * Math.sin(g), Math.sin(b), lastOrientation);
      }

      function onMotion(e) {
        if (!enabled || prefersReduced || busy || currentIndex !== null || !entered || isWorldTransitioning()) return;
        let ax = 0, ay = 0, az = 0;
        for (const reading of [e.acceleration,e.accelerationIncludingGravity]){
          if(reading && [reading.x,reading.y,reading.z].some(n=>n!=null&&(!Number.isFinite(n)||Math.abs(n)>1000)))return;
        }
        const gravity = e.accelerationIncludingGravity;
        const sampleTime = performance.now();
        if (sampleTime - lastOrientation > 350 && gravity &&
            Number.isFinite(gravity.x) && Number.isFinite(gravity.y)) {
          const sign = apple ? 1 : -1;
          applyTilt(sign * gravity.x / 9.81, -sign * gravity.y / 9.81, sampleTime);
        }
        const acc = e.acceleration;
        if (acc && (acc.x != null || acc.y != null || acc.z != null)) {
          ax = acc.x || 0; ay = acc.y || 0; az = acc.z || 0;
        } else if (e.accelerationIncludingGravity) {
          const ag = e.accelerationIncludingGravity;
          const x = ag.x || 0, y = ag.y || 0, z = ag.z || 0;
          if (!hpLow.init) { hpLow = { x, y, z, init: true }; return; }
          hpLow.x = hpLow.x * 0.8 + x * 0.2;
          hpLow.y = hpLow.y * 0.8 + y * 0.2;
          hpLow.z = hpLow.z * 0.8 + z * 0.2;
          ax = x - hpLow.x; ay = y - hpLow.y; az = z - hpLow.z;
        } else {
          return;
        }

        const mag = Math.hypot(ax, ay, az);
        const now = performance.now();
        if (mag > 12 && now - lastShakeAt > 130) {
          lastShakeAt = now;
          const mapped = mapToScreen(ax, -ay);
          const norm = Math.min(1, mag / 26);
          const ix = Math.max(-1, Math.min(1, (mapped.x / 22) * norm));
          const iy = Math.max(-1, Math.min(1, (mapped.y / 22) * norm));
          physics.applyShakeImpulse(ix, iy);
        }
      }

      function attach(useOrient = true, useMotion = true) {
        if (useOrient && hasOrient && !orientListening) {
          orientListening = true;
          window.addEventListener('deviceorientation', onOrientation, { passive: true });
        }
        if (useMotion && hasMotion && !motionListening) {
          motionListening = true;
          window.addEventListener('devicemotion', onMotion, { passive: true });
        }
        enabled = orientListening || motionListening;
      }

      function detach() {
        if (orientListening) {
          orientListening = false;
          window.removeEventListener('deviceorientation', onOrientation);
        }
        if (motionListening) {
          motionListening = false;
          window.removeEventListener('devicemotion', onMotion);
        }
      }

      function activateFromGesture() {
        if (!supported || prefersReduced || enabled) return Promise.resolve(enabled);
        if (!needsPermission) {
          attach(true, true);
          return Promise.resolve(true);
        }


        // Start iOS permission requests synchronously within the user gesture stack
        function request(api) {
          if (!api) return Promise.resolve('denied');
          try {
            return typeof api.requestPermission === 'function'
              ? Promise.resolve(api.requestPermission()).catch(() => 'denied')
              : Promise.resolve('granted');
          } catch { return Promise.resolve('denied'); }
        }
        const orientReq = request(window.DeviceOrientationEvent);
        const motionReq = request(window.DeviceMotionEvent);
        return Promise.all([orientReq, motionReq]).then(([orientState, motionState]) => {
          const okOrient = allowedOrient = orientState === 'granted';
          const okMotion = allowedMotion = motionState === 'granted';
          if (prefersReduced) return false;
          if (okOrient || okMotion) {
            attach(okOrient, okMotion);
            return true;
          }
          enabled = false;
          return false;
        }).catch(() => {
          enabled = false;
          return false;
        });
      }

      function activateOnReady() {
        if (!supported || prefersReduced || enabled) return;
        attach(!needsPermission || allowedOrient, !needsPermission || allowedMotion);
      }

      function disable() {
        enabled = false;
        detach();
        pendingOrientation = null;
        lastSample = lastOrientation = -Infinity;
        physics.setGravity(0, 1);
      }

      // On devices without explicit permission gates, attach passively right away (active once entered)
      if (!simpleView && supported && !needsPermission && !prefersReduced) {
        attach(true, true);
      }

      return {
        activateFromGesture,
        activateOnReady,
        startPlay() {
          if (pendingOrientation) onOrientation(pendingOrientation);
          pendingOrientation = null;
        },
        disable,
        isActive: () => enabled && !prefersReduced && busy === false && currentIndex === null && !isWorldTransitioning()
      };
    })();

    function setClawAt(xPx, rodHeight, span, reach, immediate = false, durSec = 0.32) {
      claw.style.setProperty('--reach', `${reach}px`);
      swingCtrl.setClawTarget(xPx, rodHeight, span, immediate, durSec);
    }
    function size() { return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--boxW')) || 150 }
    function clawSpanForBox(i = null) {
      const boxW = i !== null ? physics.getBoxPose(i).W : size();
      return Math.max(105, Math.min(boxW * 1.3, isMobile()?173:275));
    }
    function clawSpan() { return clawSpanForBox(null); }
    function idleRodH() {
      const sh = stage.clientHeight || window.innerHeight;
      return isMobile() ? Math.min(194, Math.max(104,sh*.207)) : Math.max(72,Math.min(sh * .155, 147));
    }
    function rodHForAnchor(anchorY, spanPx) {
      return Math.max(28, anchorY - swingCtrl.getAnchorU() * (spanPx / 240));
    }
    function getBoxGrabAnchor(i) {
      const p = physics.getBoxPose(i);
      const ang = p.angle || 0;
      const cos = Math.cos(ang), sin = Math.sin(ang);
      // Upward face top-center anchor accounting for live 2D angle and box height
      const dir = cos >= 0 ? 1 : -1;
      const anchorX = p.x + dir * sin * (p.H * 0.42);
      const anchorY = p.y - Math.abs(cos) * (p.H * 0.44);
      const span = clawSpanForBox(i);
      return { x: anchorX, y: anchorY, span, rodH: rodHForAnchor(anchorY, span), pose: p };
    }
    function centerClawIdle(immediate = false) {
      claw.classList.remove('sway');
      swingCtrl.dampForGrab(false);
      swingCtrl.setClawOpen(true, immediate);
      setClawAt(stage.clientWidth / 2, idleRodH(), clawSpan(), size() * .36, immediate);
    }
    function boxCenterPx(i) { return physics.getLiveCenter(i); }
    function moveAboveBox(i) {
      const a = getBoxGrabAnchor(i);
      claw.classList.remove('sway');
      swingCtrl.dampForGrab(false);
      swingCtrl.setClawOpen(true);
      setClawAt(a.x, idleRodH(), a.span, a.pose.W * .36, false, 0.40);
    }
    function moveGrabBox(i) {
      const a = getBoxGrabAnchor(i);
      swingCtrl.dampForGrab(true);
      setClawAt(a.x, a.rodH, a.span, a.pose.W * .36, false, 0.46);
    }
    function heldPoint(i = currentIndex) {
      const sw = stage.clientWidth || window.innerWidth;
      const sh = stage.clientHeight || window.innerHeight;
      const s = i !== null && i !== undefined ? boxSizeFor(i) : boxDimensions();
      if(isMobile() && sh<=565)return {x:sw*.149,y:Math.min(178,sh*.46)};
      return isMobile()
        ? { x: sw * .5, y: Math.max(164, Math.min(186, sh * .217)) }
        : { x: Math.max(s.W * .79 + 12, sw * .15), y: Math.max(198, sh * .385) };
    }
    function moveHeldDisplay(i = currentIndex, immediate = false) {
      const idx = i !== null && i !== undefined ? i : currentIndex;
      const c = heldPoint(idx);
      const s = idx !== null && idx !== undefined ? boxSizeFor(idx) : boxDimensions();
      const span = clawSpanForBox(idx !== null && idx !== undefined ? idx : null);
      const anchorY = c.y - s.H * 0.44;
      setClawAt(c.x, rodHForAnchor(anchorY, span), span, s.W * .36, immediate, 0.49);
    }
    function clearContent() {contentLayer.innerHTML = '';}
    function setHeldBox(i) { swingCtrl.attachBox(i); }

    function counterHTML(end, label, suffix = '', decimals = 0, plus = '') {
      return `<div class="counterCard"><div class="counterVal"><span class="count" data-end="${end}" data-decimals="${decimals}">0${decimals ? '.' + '0'.repeat(decimals) : ''}</span>${htmlText(suffix)}${plus}</div><div class="tiny">${htmlText(label)}</div></div>`
    }

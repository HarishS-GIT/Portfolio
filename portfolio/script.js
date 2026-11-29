/* ===== CONFIG ===== */
const WHATSAPP = '916379308884';
const EMAIL = 'harishmdu17@gmail.com';

/* ===== DATA ===== */
const skills = {
  'AI & LLM': ['LLMs', 'LangChain', 'LangGraph', 'Vector DB', 'RAG', 'Prompt Engineering', 'AI Agents'],
  'Machine Learning': ['Scikit-learn', 'PyTorch', 'TensorFlow / Keras', 'Deep Learning', 'CNN', 'OpenCV', 'Feature Engineering'],
  'Python & Backend': ['Python', 'FastAPI', 'REST APIs', 'NumPy', 'Pandas', 'SciPy', 'Matplotlib', 'Seaborn'],
  'Data & Analytics': ['Power BI', 'DAX', 'Power Query', 'MySQL', 'PostgreSQL', 'Excel', 'ETL'],
  'App Development': ['Flutter', 'Dart', 'Tkinter', 'Core Java'],
  'Tools & Cloud': ['Git & GitHub', 'MLOps', 'Cloud Computing', 'Render']
};
const projects = [
  { t: 'Online Payment Fraud Detection (MLOps)', d: 'End-to-end fraud classifier using Random Forest (94% accuracy), served as a REST API with FastAPI.', tech: ['Python', 'Scikit-learn', 'FastAPI'], a: '#7c5cff', b: '#ff4fd8', i: '🛡️', l: 'ML · API', g: 'https://github.com/HarishS-GIT/Online-Payment-Fraud-detection-Using-MLOps' },
  { t: 'Sign Language to Text & Speech', d: 'Real-time webcam CNN that recognises 29 hand-gesture classes and converts them to text and speech.', tech: ['TensorFlow', 'CNN', 'OpenCV'], a: '#00b3ff', b: '#00e5a8', i: '🤟', l: 'DEEP LEARNING', g: 'https://github.com/HarishS-GIT?tab=repositories' },
  { t: 'Sales Performance Dashboard', d: 'Interactive Power BI dashboard over 10,000+ records tracking revenue, profit, AOV and growth KPIs.', tech: ['Power BI', 'DAX', 'Power Query'], a: '#ffb300', b: '#ff5e62', i: '📊', l: 'BI · ANALYTICS', g: 'https://github.com/HarishS-GIT/Sales-Performance-Reporting-Dashboard' },
  { t: 'Customer Shopping Data Analysis', d: 'End-to-end customer behaviour analytics with Python, PostgreSQL and Power BI to uncover purchasing patterns.', tech: ['Python', 'PostgreSQL', 'Power BI'], a: '#00c9a7', b: '#3a7bd5', i: '🛒', l: 'DATA ANALYSIS', g: 'https://github.com/HarishS-GIT/customer-shopping-data-analysis' },
  { t: 'Vending Machine System', d: 'Tkinter GUI app with inventory management, payment simulation and MySQL-backed transactions.', tech: ['Python', 'Tkinter', 'MySQL'], a: '#f857a6', b: '#ff5858', i: '🥤', l: 'PYTHON · SQL', g: 'https://github.com/HarishS-GIT/SIT-VendingMachine' },
  { t: 'Student Grade Management System', d: 'Python application to store student marks, compute totals, percentages and grades.', tech: ['Python', 'File I/O'], a: '#4776e6', b: '#8e54e9', i: '🎓', l: 'PYTHON', g: 'https://github.com/HarishS-GIT/Student-Grade-Management-System' },
  { t: 'Bus Reservation System', d: 'Core Java console application for booking and managing bus seat reservations.', tech: ['Core Java', 'OOP'], a: '#11998e', b: '#38ef7d', i: '🚌', l: 'JAVA', g: 'https://github.com/HarishS-GIT/Bus-Reservation-System--Core-Java' }
];

/* ===== RENDER DATA ===== */
document.getElementById('skillGrid').innerHTML = Object.entries(skills).map(([k, v]) =>
  `<div class="glass sk tilt rv"><h4>${k}</h4><div class="tags">${v.map(s => `<span>${s}</span>`).join('')}</div></div>`).join('');
document.getElementById('projGrid').innerHTML = projects.map(p =>
  `<article class="glass proj tilt rv" style="--a:${p.a};--b:${p.b}">
    <div class="thumb"><span class="big">${p.i}</span><span class="lbl">${p.l}</span></div>
    <div class="pb"><h4>${p.t}</h4><p>${p.d}</p>
    <div class="tags">${p.tech.map(s => `<span>${s}</span>`).join('')}</div>
    <div class="pl"><a href="${p.g}" target="_blank" rel="noopener">GitHub ↗</a></div></div></article>`).join('');
document.getElementById('yr').textContent = new Date().getFullYear();

/* ===== TYPING ===== */
const words = ['AI Engineer', 'LLM & LangChain Developer', 'Machine Learning Engineer', 'Python Developer'];
let wi = 0, ci = 0, del = false;
(function type() {
  const el = document.getElementById('typed'), w = words[wi];
  el.textContent = w.slice(0, ci += del ? -1 : 1);
  let s = del ? 40 : 90;
  if (!del && ci === w.length) { del = true; s = 1400; }
  else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; s = 400; }
  setTimeout(type, s);
})();

/* ===== 3D TILT ===== */
const fine = matchMedia('(pointer:fine)').matches;
document.querySelectorAll('.tilt').forEach(el => {
  if (!fine) return;
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)`;
  });
  el.addEventListener('mouseleave', () => el.style.transform = '');
});

/* ===== REVEAL + COUNTERS ===== */
const io = new IntersectionObserver(en => en.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.rv,.tl,.card').forEach(e => { e.classList.add('rv'); io.observe(e); });
document.querySelectorAll('[data-n]').forEach(el => {
  const n = +el.dataset.n, s = el.dataset.s || ''; let c = 0;
  const step = () => { c += Math.ceil(n / 60); if (c >= n) c = n; el.textContent = c.toLocaleString() + s; if (c < n) requestAnimationFrame(step); };
  step();
});

/* ===== MENU + GLOW ===== */
const menu = document.getElementById('menu');
document.getElementById('burger').onclick = () => menu.classList.toggle('open');
menu.querySelectorAll('a').forEach(a => a.onclick = () => menu.classList.remove('open'));
const glow = document.getElementById('glow');
addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });

/* ===== CONTACT FORM: WhatsApp + Email (no backend) ===== */
document.getElementById('form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  if (d._honey) return;
  const note = document.getElementById('note');
  const text = `*New portfolio enquiry*\nName: ${d.name}\nEmail: ${d.email}\nSubject: ${d.subject || '-'}\n\n${d.message}`;
  // 1) Email via FormSubmit (free, no server). First submission sends an activation mail to the inbox.
  try {
    await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: d.name, email: d.email, subject: d.subject || 'Portfolio enquiry', message: d.message, _subject: 'New message from your portfolio' })
    });
  } catch (_) { }
  // 2) WhatsApp with the message pre-filled
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank');
  note.textContent = 'Thanks! Your message was sent by email. Press Send in WhatsApp to finish.';
  f.reset();
});

/* ===== THREE.JS BACKGROUND ===== */
(function () {
  if (typeof THREE === 'undefined') return;
  const canvas = document.getElementById('bg');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(60, 1, .1, 100); cam.position.z = 9;

  // particles
  const N = 1400, pos = new Float32Array(N * 3);
  for (let i = 0; i < N * 3; i++) pos[i] = (Math.random() - .5) * 40;
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x8fa2ff, size: .04, transparent: true, opacity: .8 }));
  scene.add(pts);

  // floating shapes
  const shapes = [];
  const mats = [0x7c5cff, 0x00e5ff, 0xff4fd8].map(c => new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: .5 }));
  const geos = [new THREE.IcosahedronGeometry(1.3, 1), new THREE.TorusKnotGeometry(.8, .25, 90, 12), new THREE.OctahedronGeometry(1), new THREE.TorusGeometry(.9, .3, 12, 30), new THREE.TetrahedronGeometry(1)];
  geos.forEach((g, i) => {
    const m = new THREE.Mesh(g, mats[i % 3]);
    m.position.set((i % 2 ? 1 : -1) * (4 + Math.random() * 3), (Math.random() - .5) * 9, -2 - Math.random() * 6);
    m.userData.s = .003 + Math.random() * .006; m.userData.o = Math.random() * 6;
    scene.add(m); shapes.push(m);
  });

  let mx = 0, my = 0, sy = 0;
  addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  addEventListener('scroll', () => sy = scrollY);
  function resize() { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();

  const clock = new THREE.Clock();
  (function loop() {
    const t = clock.getElapsedTime();
    shapes.forEach(m => { m.rotation.x += m.userData.s; m.rotation.y += m.userData.s * 1.4; m.position.y += Math.sin(t + m.userData.o) * .003; });
    pts.rotation.y = t * .02 + mx * .3; pts.rotation.x = my * .2;
    cam.position.x += (mx * 1.5 - cam.position.x) * .04;
    cam.position.y += (-my * 1.2 - sy * .002 - cam.position.y) * .04;
    cam.lookAt(0, -sy * .002, 0);
    renderer.render(scene, cam);
    requestAnimationFrame(loop);
  })();
})();

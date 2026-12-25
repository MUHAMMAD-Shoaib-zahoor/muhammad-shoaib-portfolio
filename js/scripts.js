/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

let mX = 0, mY = 0, rX = 0, rY = 0;

/* Mouse only: touch screens keep their normal behaviour */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) document.addEventListener('mousemove', e => {
  document.documentElement.classList.add('has-cursor');
  mX = e.clientX;
  mY = e.clientY;
  cursorDot.style.left = mX + 'px';
  cursorDot.style.top  = mY + 'px';
});

(function animRing() {
  rX += (mX - rX) * 0.12;
  rY += (mY - rY) * 0.12;
  cursorRing.style.left = rX + 'px';
  cursorRing.style.top  = rY + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, .skill-pill, .tech-tag, .project-card, .res, .contact-card, .stat-item, .marquee-item').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
});

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */
const progressBar = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
  const total    = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (window.scrollY / total) * 100;
  progressBar.style.width = progress + '%';
}, { passive: true });

/* ============================================================
   NAVBAR — scroll style + hamburger + active section
   ============================================================ */
const navbar    = document.getElementById('navbar');
const navLinks  = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');
const allLinks  = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActive();
}, { passive: true });

hamburger.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

function setMenu(open) {
  hamburger.classList.toggle('open', open);
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    setMenu(false);
    hamburger.focus();
  }
});

allLinks.forEach(link => {
  link.addEventListener('click', () => {
    setMenu(false);
  });
});

const sections = document.querySelectorAll('section[id]');

function updateActive() {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const top  = sec.offsetTop;
    const bot  = top + sec.offsetHeight;
    const id   = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!link) return;
    if (scrollY >= top && scrollY < bot) {
      allLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

/* ============================================================
   TYPEWRITER
   ============================================================ */
const typeEl = document.getElementById('typewriter');
const titles = [
  'SDET | QA Automation Engineer',
  'Playwright & Cypress Frameworks',
  'AI-Agent QA Workflows',
  'Web, Mobile & API Automation',
];

let tIdx = 0, cIdx = 0, deleting = false;

function typeWriter() {
  const cur = titles[tIdx];
  typeEl.textContent = deleting
    ? cur.substring(0, cIdx - 1)
    : cur.substring(0, cIdx + 1);

  deleting ? cIdx-- : cIdx++;

  let speed = deleting ? 45 : 75;

  if (!deleting && cIdx === cur.length) {
    speed = 2000;
    deleting = true;
  } else if (deleting && cIdx === 0) {
    deleting = false;
    tIdx = (tIdx + 1) % titles.length;
    speed = 350;
  }

  setTimeout(typeWriter, speed);
}
if (!reduceMotion) typeWriter();

/* ============================================================
   PARTICLE CANVAS (Hero background)
   ============================================================ */
const accentRgb = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim();
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas, { passive: true });

class Particle {
  constructor() { this.reset(true); }

  reset(random) {
    this.x  = random ? Math.random() * canvas.width  : (Math.random() > 0.5 ? 0 : canvas.width);
    this.y  = random ? Math.random() * canvas.height : (Math.random() > 0.5 ? 0 : canvas.height);
    this.vx = (Math.random() - 0.5) * 0.45;
    this.vy = (Math.random() - 0.5) * 0.45;
    this.r  = Math.random() * 1.5 + 0.5;
    this.a  = Math.random() * 0.45 + 0.15;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgb(${accentRgb} / ${this.a})`;
    ctx.fill();
  }
}

const particles = Array.from({ length: 90 }, () => new Particle());

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgb(${accentRgb} / ${(1 - dist / 130) * 0.15})`;
        ctx.lineWidth   = 0.6;
        ctx.stroke();
      }
    }
  }
}

function animParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  if (!reduceMotion) requestAnimationFrame(animParticles);
}
animParticles();

/* ============================================================
   CODE WINDOW TABS
   ============================================================ */
const codeTabs = [...document.querySelectorAll('.code-tabs [role="tab"]')];

function selectTab(tab) {
  codeTabs.forEach(t => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
}

codeTabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const next = codeTabs[(i + 1) % codeTabs.length];
    selectTab(next);
    next.focus();
  });
});

/* ============================================================
   LIFECYCLE WINDOW
   The CSS timer bar under the active step drives the autoplay:
   when its animation ends, the next step opens.
   ============================================================ */
const run       = document.getElementById('lifecycleRun');
const runList   = run.querySelector('.run-steps');
const runSteps  = [...runList.querySelectorAll('[role="tab"]')];
const runToggle = document.getElementById('runToggle');
let   stepIdx   = 0;
let   userPaused = false, inView = false, hovering = false;

function showStep(i) {
  stepIdx = (i + runSteps.length) % runSteps.length;
  runSteps.forEach((step, n) => {
    const on = n === stepIdx;
    step.setAttribute('aria-selected', String(on));
    step.tabIndex = on ? 0 : -1;
    step.classList.toggle('done', n < stepIdx);
    document.getElementById(step.getAttribute('aria-controls')).classList.toggle('on', on);
  });
  /* Keep the active step visible in the mobile strip without moving the page */
  const step = runSteps[stepIdx];
  runList.scrollTo({ left: step.offsetLeft - runList.offsetLeft - 16, behavior: reduceMotion ? 'auto' : 'smooth' });
}

function updateRun() {
  run.classList.toggle('stopped', userPaused);
  run.classList.toggle('paused', !inView || hovering);
  runToggle.setAttribute('aria-label', userPaused ? 'Play steps' : 'Pause steps');
  runToggle.firstElementChild.className = `fas ${userPaused ? 'fa-play' : 'fa-pause'}`;
}

run.classList.add('live');
updateRun();

runList.addEventListener('animationend', e => {
  if (e.animationName === 'step-timer') showStep(stepIdx + 1);
});
runToggle.addEventListener('click', () => { userPaused = !userPaused; updateRun(); });
runSteps.forEach((step, i) => step.addEventListener('click', () => {
  userPaused = true;
  updateRun();
  showStep(i);
}));
runList.addEventListener('keydown', e => {
  const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
  if (!move) return;
  e.preventDefault();
  userPaused = true;
  updateRun();
  showStep(stepIdx + move);
  runSteps[stepIdx].focus({ preventScroll: true });
});
const runStages = run.querySelector('.run-stages');
runStages.addEventListener('mouseenter', () => { hovering = true;  updateRun(); });
runStages.addEventListener('mouseleave', () => { hovering = false; updateRun(); });
new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; updateRun(); }, { threshold: 0.35 }).observe(run);

/* ============================================================
   BACK TO TOP
   ============================================================ */
const backBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backBtn.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

backBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});

/* ============================================================
   CONTACT FORM — validation, then opens the visitor's email app
   ============================================================ */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  contactForm.querySelectorAll('.form-group').forEach(group => {
    const input = group.querySelector('input, textarea');
    group.classList.remove('error');

    if (!input.value.trim()) {
      group.classList.add('error');
      valid = false;
    }
  });

  if (!valid) {
    contactForm.querySelector('.error input, .error textarea').focus();
    return;
  }

  const data = new FormData(contactForm);
  const subject = encodeURIComponent(data.get('subject'));
  const body = encodeURIComponent(`${data.get('message')}

${data.get('name')}`);
  window.location.href = `mailto:zackzahoor81@gmail.com?subject=${subject}&body=${body}`;
  formSuccess.textContent = 'Your email app should now be open. If not, write to zackzahoor81@gmail.com.';
  formSuccess.classList.add('show');
});

/* Clear error state on input */
contactForm.querySelectorAll('input, textarea').forEach(el => {
  el.addEventListener('input', () => {
    el.closest('.form-group').classList.remove('error');
  });
});

/* ============================================================
   AOS — Animate On Scroll
   ============================================================ */
AOS.init({
  duration: 680,
  easing:   'ease-out-cubic',
  once:     true,
  offset:   70,
  disable:  reduceMotion,
});

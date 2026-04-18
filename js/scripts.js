/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const cursorDot  = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

let mX = 0, mY = 0, rX = 0, rY = 0;

document.addEventListener('mousemove', e => {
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

document.querySelectorAll('a, button, .skill-pill, .tech-tag, .project-card, .highlight-card, .contact-card, .stat-item, .marquee-item').forEach(el => {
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
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

allLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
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
  'Software Test Engineer (SDET)',
  'QA Automation Specialist',
  'Playwright & Cypress Expert',
  'Test Automation Architect',
  'API & Mobile Testing Pro',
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
typeWriter();

/* ============================================================
   PARTICLE CANVAS (Hero background)
   ============================================================ */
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
    ctx.fillStyle = `rgba(0,255,136,${this.a})`;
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
        ctx.strokeStyle = `rgba(0,255,136,${(1 - dist / 130) * 0.15})`;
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
  requestAnimationFrame(animParticles);
}
animParticles();

/* ============================================================
   STATS COUNTER ANIMATION
   ============================================================ */
function countUp(el, target, duration) {
  const step = target / (duration / 16);
  let val = 0;
  const t = setInterval(() => {
    val += step;
    if (val >= target) { el.textContent = target; clearInterval(t); }
    else               { el.textContent = Math.floor(val); }
  }, 16);
}

const statsObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-number').forEach(el => {
        countUp(el, parseInt(el.dataset.target), 1400);
      });
      statsObs.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObs.observe(statsEl);

/* ============================================================
   SKILL CIRCLES ANIMATION
   ============================================================ */
const CIRC = 2 * Math.PI * 42;  // ≈ 263.9 for r=42

function animateCircles() {
  document.querySelectorAll('.circle-wrap').forEach(wrap => {
    const pct    = parseInt(wrap.dataset.percent, 10);
    const circle = wrap.querySelector('.circle-progress');
    circle.style.strokeDashoffset = CIRC * (1 - pct / 100);
  });
}

/* Trigger slightly after page load (hero is already visible) */
setTimeout(animateCircles, 600);

/* ============================================================
   BACK TO TOP
   ============================================================ */
const backBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  backBtn.classList.toggle('show', window.scrollY > 400);
}, { passive: true });

backBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   CONTACT FORM — floating-label validation + mock send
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
    } else if (input.type === 'email') {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      if (!ok) { group.classList.add('error'); valid = false; }
    }
  });

  if (!valid) return;

  const btn  = contactForm.querySelector('button[type="submit"]');
  const span = btn.querySelector('span');
  btn.disabled  = true;
  span.textContent = 'Sending…';

  setTimeout(() => {
    contactForm.reset();
    btn.disabled     = false;
    span.textContent = 'Send Message';
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 4500);
  }, 1200);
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
});

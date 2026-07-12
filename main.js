/* ============================================================
   ASHQ — PREMIUM JS
   ============================================================ */

// ===== CURSOR GLOW =====
const cursorGlow = document.getElementById('cursor-glow');
document.addEventListener('mousemove', e => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ===== MOBILE MENU =====
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileOverlay = document.getElementById('mobile-overlay');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  mobileOverlay.classList.toggle('open');
});
function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  mobileOverlay.classList.remove('open');
}

// ===== HERO CANVAS PARTICLES =====
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

let W, H, particles = [];

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

const COLORS = [
  [212, 168, 67],   // gold
  [180, 140, 50],   // gold dark
  [139, 26, 26],    // red
  [107, 15, 26],    // burgundy
];

class Particle {
  constructor() { this.init(); }
  init() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.r = Math.random() * 1.2 + 0.2;
    this.vx = (Math.random() - 0.5) * 0.25;
    this.vy = -(Math.random() * 0.35 + 0.05);
    this.life = Math.random() * 200;
    this.maxLife = Math.random() * 180 + 80;
    const c = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.r_ = c[0]; this.g_ = c[1]; this.b_ = c[2];
    this.baseAlpha = Math.random() * 0.45 + 0.1;
  }
  tick() {
    this.x += this.vx;
    this.y += this.vy;
    this.life++;
    if (this.life > this.maxLife || this.y < -10) this.init();
  }
  draw() {
    const t = this.life / this.maxLife;
    const a = t < 0.2 ? t / 0.2 : t > 0.8 ? (1 - t) / 0.2 : 1;
    ctx.globalAlpha = this.baseAlpha * a;
    ctx.fillStyle = `rgb(${this.r_},${this.g_},${this.b_})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particles = Array.from({ length: 90 }, () => {
    const p = new Particle();
    p.life = Math.random() * p.maxLife;
    return p;
  });
}

function animateCanvas() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.tick(); p.draw(); });
  requestAnimationFrame(animateCanvas);
}

resizeCanvas();
initParticles();
animateCanvas();
window.addEventListener('resize', () => { resizeCanvas(); initParticles(); }, { passive: true });

// ===== HERO LOGO PARALLAX =====
const heroLogo = document.getElementById('hero-logo');
document.addEventListener('mousemove', e => {
  if (!heroLogo) return;
  const dx = (e.clientX / W - 0.5) * 12;
  const dy = (e.clientY / H - 0.5) * 8;
  heroLogo.style.transform = `translate(${dx}px, ${dy}px)`;
}, { passive: true });

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();
  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(ease * target).toLocaleString('ar-EG');
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString('ar-EG');
  }
  requestAnimationFrame(step);
}

// ===== INTERSECTION OBSERVER (REVEAL + COUNTERS) =====
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter-val').forEach(el => counterObs.observe(el));

// ===== ACTIVE NAV HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) cur = s.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === `#${cur}` ? 'var(--gold-3)' : '';
  });
}, { passive: true });

// ===== CONTACT FORM =====
function handleSubmit(e) {
  e.preventDefault();
  const btn  = document.getElementById('submit-btn');
  const text = document.getElementById('submit-text');
  const msg  = document.getElementById('success-msg');

  btn.disabled = true;
  text.textContent = 'جاري الإرسال...';

  setTimeout(() => {
    btn.disabled = false;
    text.textContent = 'أرسلي طلبك';
    msg.classList.add('show');
    e.target.reset();
    setTimeout(() => msg.classList.remove('show'), 5000);
  }, 1600);
}

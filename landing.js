// Animated node network behind the hero
const canvas = document.getElementById('nodes');
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = { x: -999, y: -999 };
let w, h, nodes;

function setup() {
  w = canvas.width = canvas.offsetWidth;
  h = canvas.height = canvas.offsetHeight;
  nodes = Array.from({ length: Math.min(90, Math.round(w * h / 11000)) }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4
  }));
}

function line(a, b, max) {
  const d = Math.hypot(a.x - b.x, a.y - b.y);
  if (d > max) return;
  ctx.strokeStyle = `rgba(157,182,242,${.45 * (1 - d / max)})`;
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  // a bright signal travels along some of the links
  if (!still && (a.x * 7 | 0) % 9 === 0) {
    const t = (performance.now() / 1500 + a.y / 100) % 1;
    ctx.fillRect(a.x + (b.x - a.x) * t - 1.5, a.y + (b.y - a.y) * t - 1.5, 3, 3);
  }
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(157,182,242,.8)';
  nodes.forEach((n, i) => {
    if (!still) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    ctx.beginPath(); ctx.arc(n.x, n.y, 2, 0, Math.PI * 2); ctx.fill();
    for (let j = i + 1; j < nodes.length; j++) line(n, nodes[j], 130);
    line(n, mouse, 180);
  });
  if (!still) requestAnimationFrame(draw);
}

const hero = window;
hero.addEventListener('pointermove', e => {
  const r = canvas.getBoundingClientRect();
  mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
});
document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
addEventListener('resize', () => { setup(); if (still) draw(); });
setup(); draw();

// Contact form: opens the visitor's email app with the message filled in
const form = document.getElementById('contactForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`;
  location.href = `mailto:prodeveloper.webdeveloper@gmail.com?subject=${encodeURIComponent('New project enquiry')}&body=${encodeURIComponent(body)}`;
  document.getElementById('formStatus').textContent = 'Press send in your email app to finish. No email app? Use WhatsApp.';
});

document.getElementById('year').textContent = new Date().getFullYear();

if (!still) {
  // Rotating word in the headline
  const word = document.getElementById('word');
  const words = ['business', 'shop', 'gym', 'restaurant'];
  let k = 0;
  setInterval(() => {
    word.classList.add('out');
    setTimeout(() => { word.textContent = words[++k % words.length]; word.classList.remove('out'); }, 300);
  }, 2600);

  // Fade sections in as they are scrolled to
  const seen = new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('in'); seen.unobserve(x.target); }
  }), { threshold: .1 });
  document.querySelectorAll('h2, .card, .about > div, form, .socials').forEach(el => {
    el.classList.add('reveal'); seen.observe(el);
  });
}

const splash = document.getElementById('splash');
const enterBtn = document.getElementById('enterBtn');
const mainSite = document.getElementById('mainSite');
const openLetterBtn = document.getElementById('openLetterBtn');
const openHafezBtn = document.getElementById('openHafezBtn');
const newFalBtn = document.getElementById('newFalBtn');
const sparkleBtn = document.getElementById('sparkleBtn');
const letterModal = document.getElementById('letterModal');
const hafezModal = document.getElementById('hafezModal');
const hafezPoem = document.getElementById('hafezPoem');
const hafezMeaning = document.getElementById('hafezMeaning');
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

const fals = [
  {
    poem: "یوسف گمگشته بازآید به کنعان غم مخور\nکلبه احزان شود روزی گلستان غم مخور",
    meaning: "تعبیر: روزهای سخت می‌گذرند و خیلی زود خبرهای خوب و آرامش به زندگی‌ات برمی‌گردد؛ امیدت را حفظ کن."
  },
  {
    poem: "مژده ای دل که مسیحا نفسی می‌آید\nکه ز انفاس خوشش بوی کسی می‌آید",
    meaning: "تعبیر: به زودی گره‌ای از کارت باز می‌شود و حضور یا خبری خوش، دلت را گرم و شاد می‌کند."
  },
  {
    poem: "درخت دوستی بنشان که کام دل به بار آرد\nنهال دشمنی برکن که رنج بی‌شمار آرد",
    meaning: "تعبیر: با مهربانی، صبر و گذشت، مسیر موفقیت و دلخوشی‌های بزرگ‌تر برایت هموار می‌شود."
  },
  {
    poem: "رسید مژده که ایام غم نخواهد ماند\nچنان نماند چنین نیز هم نخواهد ماند",
    meaning: "تعبیر: هیچ شرایطی همیشگی نیست؛ به زودی فصل تازه‌ای پر از اتفاق‌های روشن در راه است."
  }
];

document.body.classList.add('locked');

const staggerTargets = mainSite.querySelectorAll(
  '.badge, .photo-box, .hero-title, .subtitle, .btn-group, .wishes, .actions, .footer'
);
staggerTargets.forEach((el, idx) => {
  el.classList.add('stagger');
  el.style.transitionDelay = `${140 + idx * 75}ms`;
});

function revealSite() {
  splash.classList.add('hide');
  splash.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('locked');
  requestAnimationFrame(() => {
    mainSite.classList.add('revealed');
  });
  createBurst(80);
}

enterBtn.addEventListener('click', revealSite);

function openModal(modal) {
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('locked');
}

function closeModal(modal) {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (!letterModal.classList.contains('open') && !hafezModal.classList.contains('open')) {
    document.body.classList.remove('locked');
  }
}

let lastFalIndex = -1;
function showRandomFal() {
  let idx;
  do {
    idx = Math.floor(Math.random() * fals.length);
  } while (idx === lastFalIndex && fals.length > 1);
  lastFalIndex = idx;
  hafezPoem.textContent = fals[idx].poem;
  hafezMeaning.textContent = fals[idx].meaning;
}

openLetterBtn.addEventListener('click', () => {
  openModal(letterModal);
  createBurst(130);
});

openHafezBtn.addEventListener('click', () => {
  showRandomFal();
  openModal(hafezModal);
  createBurst(95);
});

newFalBtn.addEventListener('click', () => {
  showRandomFal();
  createBurst(60);
});

document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.getAttribute('data-close'));
    if (target) closeModal(target);
  });
});

[letterModal, hafezModal].forEach((modal) => {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal(letterModal);
    closeModal(hafezModal);
  }
});

let particles = [];
let animationId = null;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createBurst(count = 120) {
  const colors = ['#e11d48', '#e5b94c', '#fae8b4', '#ffffff', '#fb7185'];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 120,
      r: Math.random() * 4.5 + 2.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 1.8,
      speedX: (Math.random() - 0.5) * 2.8,
      alpha: Math.random() * 0.4 + 0.6
    });
  }
  if (!animationId) animate();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.y += p.speedY;
    p.x += p.speedX;

    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (p.y > canvas.height + 20) {
      particles.splice(i, 1);
    }
  }

  if (particles.length > 0) {
    animationId = requestAnimationFrame(animate);
  } else {
    animationId = null;
  }
}

sparkleBtn.addEventListener('click', () => {
  createBurst(110);
});

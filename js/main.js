let currentLang = 'fr';

const originalFR = new Map();
document.querySelectorAll('[data-i18n]').forEach(el => {
  originalFR.set(el.getAttribute('data-i18n'), el.innerHTML);
});

function applyTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (lang === 'fr') {
      if (originalFR.has(key)) el.innerHTML = originalFR.get(key);
    } else {
      const val = TRANSLATIONS[lang][key];
      if (val !== undefined) el.innerHTML = val;
    }
  });
  document.getElementById('langToggle').textContent = lang === 'fr' ? 'EN' : 'FR';
  document.documentElement.lang = lang;
  currentLang = lang;
  renderProjects(document.querySelector('.filter-btn.active')?.dataset.filter || 'all');

  const tocTitle = document.getElementById('ppTocTitle');  
  if (tocTitle) {
    tocTitle.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS['en'])['pp.toc'];
  }
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyTranslations(currentLang === 'fr' ? 'en' : 'fr');
});

/* ── Dark / Light mode ─────────────────── */
const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeBtn.textContent = isDark ? '🌙' : '☀️';
});


/* ── Carousel certifications ──────────────*/
(function () {
  const track   = document.getElementById('certTrack');
  const dotsEl  = document.getElementById('certDots');
  const prevBtn = document.getElementById('certPrev');
  const nextBtn = document.getElementById('certNext');
  if (!track) return;

  const slides = Array.from(track.querySelectorAll('.cert-slide'));
  const total  = slides.length;
  let cur = 0;

  /* Crée un dot par slide */
  function buildDots() {
    dotsEl.innerHTML = '';
    slides.forEach((_, i) => {
      const d = document.createElement('div');
      d.className = 'cert-dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(d);
    });
  }

  function goTo(n) {
    cur = Math.max(0, Math.min(n, total - 1));

    /* Calcule le décalage pour centrer la slide [cur] */
    const carousel = document.querySelector('.cert-carousel');
    const carW     = carousel.offsetWidth;
    const gap      = 14;
    const sW       = (carW - gap * 2) / 3;  /* 1/3 de la largeur */
    const step     = sW + gap;
    /* -step : recule d'1 cran pour que [cur] soit au centre (index 1 des 3) */
    const offset   = cur * step - step;
    track.style.transform = `translateX(${-Math.max(0, offset)}px)`;

    /* Marque active + branche les clics sur les previews */
    slides.forEach((s, i) => {
      const active = i === cur;
      s.classList.toggle('active', active);
      s.onclick = active ? null : () => goTo(i);
    });

    /* Dots */
    dotsEl.querySelectorAll('.cert-dot')
      .forEach((d, i) => d.classList.toggle('active', i === cur));

    /* Flèches : désactivées aux extrémités */
    prevBtn.disabled = cur === 0;
    nextBtn.disabled = cur === total - 1;
  }

  buildDots();
  requestAnimationFrame(() => goTo(0));

  prevBtn.addEventListener('click', () => goTo(cur - 1));
  nextBtn.addEventListener('click', () => goTo(cur + 1));

  /* Swipe tactile */
  let sx = 0;
  track.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const d = sx - e.changedTouches[0].clientX;
    if (Math.abs(d) > 40) goTo(d > 0 ? cur + 1 : cur - 1);
  });

  /* Recalcul au resize */
  window.addEventListener('resize', () => goTo(cur), { passive: true });
})();


/* ── Filtres projets ─────────────────────────────────────────── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});


/* ── Toggle TOC (table des matières) ────────────────────────── */
document.getElementById('ppTocHeader').addEventListener('click', () => {
  document.getElementById('ppTocList').classList.toggle('collapsed');
  document.getElementById('ppTocArrow').classList.toggle('open');
});


/* ── Fermeture page projet avec Escape ──────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProjectPage();
});


/* ── Scroll reveal ────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ── Nav active au scroll ────── */
const pageSections = document.querySelectorAll('section[id]');
const navAnchors   = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  pageSections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 80) current = s.id;
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}, { passive: true });


/* ── Init ─── */
renderProjects();

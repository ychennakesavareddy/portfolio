/* ═══════════════════════════════════════════════════
   CHENNA KESAVA REDDY — PORTFOLIO SCRIPT
═══════════════════════════════════════════════════ */

'use strict';

// ─── UTILITIES ───────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const on = (el, ev, fn, opts) => el?.addEventListener(ev, fn, opts);
const qs = (sel) => document.querySelector(sel);

function debounce(fn, ms = 100) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

// ─── PRELOADER ───────────────────────────────────
(function initPreloader() {
  const preloader = qs('#preloader');
  const cmdEl    = qs('#preloaderCmd');
  const logoMask = qs('.preloader-logo-mask');
  if (!preloader) return;

  const text = ' loading portfolio...';
  const totalDuration = text.length * 60; // matches typing speed below

  let i = 0;

  // Start logo reveal in sync with typing
  if (logoMask) {
    logoMask.style.transition = `clip-path ${totalDuration}ms linear`;
    requestAnimationFrame(() => {
      logoMask.classList.add('reveal');
    });
  }

  function typeChar() {
    if (!cmdEl) return;
    if (i < text.length) {
      cmdEl.textContent += text[i++];
      setTimeout(typeChar, 60);
    }
  }

  typeChar();

  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), totalDuration + 500);
  });
})();

// ─── THEME TOGGLE ────────────────────────────────
(function initTheme() {
  const btn   = qs('#themeToggle');
  const icon  = qs('#themeIcon');
  const saved = localStorage.getItem('theme') || 'dark';

  function applyTheme(t) {
    document.body.setAttribute('data-theme', t);
    localStorage.setItem('theme', t);
    if (icon) {
      icon.className = t === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
  }

  applyTheme(saved);

  on(btn, 'click', () => {
    const current = document.body.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
})();

// ─── NAVBAR ──────────────────────────────────────
(function initNavbar() {
  const navbar   = qs('#navbar');
  const hamburger= qs('#navHamburger');
  const drawer   = qs('#navDrawer');
  const overlay  = qs('#navOverlay');
  const closeBtn = qs('#drawerClose');

  // Scroll effect
  function onScroll() {
    if (!navbar) return;
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveLink();
  }

  on(window, 'scroll', debounce(onScroll, 10), { passive: true });
  onScroll();

  // Mobile drawer
  function openDrawer() {
    drawer?.classList.add('open');
    overlay?.classList.add('open');
    overlay?.removeAttribute('aria-hidden');
    hamburger?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
  }

  function closeDrawer() {
    drawer?.classList.remove('open');
    overlay?.classList.remove('open');
    overlay?.setAttribute('aria-hidden', 'true');
    hamburger?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  }

  on(hamburger, 'click', openDrawer);
  on(closeBtn, 'click', closeDrawer);
  on(overlay, 'click', closeDrawer);

  // Close on drawer link click
  $$('.drawer-link').forEach(link => on(link, 'click', closeDrawer));

  // Active link highlighting
  function updateActiveLink() {
    const sections = $$('section[id]');
    const navH = navbar?.offsetHeight || 68;
    let current = '';

    sections.forEach(sec => {
      const top = sec.offsetTop - navH - 80;
      if (window.scrollY >= top) current = sec.id;
    });

    $$('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  // Smooth scroll for all anchor links
  $$('a[href^="#"]').forEach(anchor => {
    on(anchor, 'click', function (e) {
      const target = qs(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = navbar?.offsetHeight || 68;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

// ─── HERO TYPEWRITER ─────────────────────────────
(function initTypewriter() {
  const el = qs('#heroRole');
  if (!el) return;

  const roles = [
    'AI Engineer',
    'Machine Learning Engineer',
    'Full Stack Developer',
    'DevOps Engineer',
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let pause    = false;

  function tick() {
    const word = roles[roleIdx];
    if (pause) { pause = false; return setTimeout(tick, 1400); }

    if (!deleting) {
      el.textContent = word.slice(0, ++charIdx);
      if (charIdx === word.length) { pause = true; deleting = true; return setTimeout(tick, 60); }
      setTimeout(tick, 70);
    } else {
      el.textContent = word.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        return setTimeout(tick, 400);
      }
      setTimeout(tick, 38);
    }
  }

  setTimeout(tick, 800);
})();

// ─── ANIMATED COUNTERS ───────────────────────────
(function initCounters() {
  const counters = $$('[data-count]');
  if (!counters.length) return;

  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1600;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }

    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
})();

// ─── SCROLL REVEAL ───────────────────────────────
(function initScrollReveal() {
  const els = $$('[data-reveal]');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const delay = Array.from(entry.target.parentElement?.children || []).indexOf(entry.target) * 80;
        setTimeout(() => entry.target.classList.add('revealed'), delay);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
})();

// ─── PROJECT FILTER ──────────────────────────────
(function initProjectFilter() {
  const filterBtns = $$('.filter-btn');
  const cards      = $$('.project-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    on(btn, 'click', () => {
      const filter = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Filter cards
      cards.forEach(card => {
        const cats = card.dataset.category || 'all';
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !show);
      });
    });
  });
})();

// ─── BACK TO TOP ─────────────────────────────────
(function initBackToTop() {
  const btn = qs('#backTop');
  if (!btn) return;

  on(window, 'scroll', debounce(() => {
    if (window.scrollY > 400) {
      btn.hidden = false;
    } else {
      btn.hidden = true;
    }
  }, 100), { passive: true });

  on(btn, 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ─── CONTACT FORM ────────────────────────────────
(function initContactForm() {
  const form       = qs('#contactForm');
  const submitBtn  = qs('#submitBtn');
  const msgEl      = qs('#contactMessage');
  const charEl     = qs('#formChar');
  const successEl  = qs('#formSuccess');

  if (!form) return;

  // Character counter
  on(msgEl, 'input', () => {
    const len = msgEl.value.length;
    if (charEl) {
      charEl.textContent = `${len} / 1000`;
      charEl.style.color = len > 900 ? '#FF4D6D' : len > 700 ? '#FF9F0A' : '';
    }
  });

  // Real-time validation
  function validateField(input) {
    const errEl = qs(`#${input.id}Error`);
    if (!errEl) return true;
    let msg = '';

    if (input.validity.valueMissing) {
      msg = 'This field is required.';
    } else if (input.validity.typeMismatch && input.type === 'email') {
      msg = 'Please enter a valid email.';
    } else if (input.validity.tooShort) {
      msg = `Minimum ${input.minLength} characters.`;
    }

    errEl.textContent = msg;
    input.classList.toggle('error', !!msg);
    return !msg;
  }

  $$('input, textarea', form).forEach(input => {
    on(input, 'blur', () => validateField(input));
    on(input, 'input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });

  // Submit
  on(form, 'submit', async (e) => {
    e.preventDefault();

    // Check honeypot
    const hp = form.querySelector('[name="hp"]');
    if (hp?.value.trim()) return;

    // Validate all
    const inputs = $$('input:not([name="hp"]), textarea', form);
    const valid = inputs.map(validateField).every(Boolean);
    if (!valid) return;

    // Loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate send (replace with EmailJS / fetch call)
    try {
      await sendEmail({
        name:    form.querySelector('[name="name"]').value.trim(),
        email:   form.querySelector('[name="email"]').value.trim(),
        subject: form.querySelector('[name="subject"]').value.trim(),
        message: form.querySelector('[name="message"]').value.trim(),
      });

      form.reset();
      if (charEl) charEl.textContent = '0 / 1000';
      if (successEl) successEl.hidden = false;
      showToast('Message sent! I\'ll reply within 24 hours.', 'success');
    } catch (err) {
      showToast('Send failed. Email me directly: chenna.dev@chennareddy.in', 'error');
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
    }
  });

  async function sendEmail(data) {
    // EmailJS integration — replace with your credentials
    if (typeof emailjs !== 'undefined') {
      return emailjs.send('service_iqapsu6', 'template_8rzbdy9', {
        name:    data.name,
        email:   data.email,
        subject: data.subject,
        message: data.message,
        date:    new Date().toLocaleDateString('en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' }),
        time:    new Date().toLocaleTimeString('en-US', { hour:'2-digit', minute:'2-digit', hour12:true }),
        year:    new Date().getFullYear(),
      });
    }

    // Fallback: open mail client
    const mailto = `mailto:chenna.dev@chennareddy.in?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`)}`;
    window.open(mailto, '_blank');
    return Promise.resolve();
  }
})();

// ─── TOAST ───────────────────────────────────────
function showToast(message, type = 'success') {
  const toast = qs('#toast');
  if (!toast) return;

  toast.textContent = message;
  toast.className = `toast ${type}`;

  requestAnimationFrame(() => {
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  });
}

// ─── FOOTER YEAR ─────────────────────────────────
(function initYear() {
  const el = qs('#footerYear');
  if (el) el.textContent = new Date().getFullYear();
})();

// ─── LOAD EMAILJS ────────────────────────────────
(function initEmailJS() {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js';
  script.onload = () => {
    if (typeof emailjs !== 'undefined') {
      emailjs.init('aG0681gVNUZSmwOsZ');
    }
  };
  document.head.appendChild(script);
})();

// ─── ACTIVE NAV ON LOAD ──────────────────────────
window.addEventListener('load', () => {
  // Trigger scroll once to set active state
  window.dispatchEvent(new Event('scroll'));
});

// ─── KEYBOARD ACCESSIBILITY ──────────────────────
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const drawer = qs('#navDrawer');
    if (drawer?.classList.contains('open')) {
      qs('#drawerClose')?.click();
    }
  }
});

// ─── CURSOR GLOW (subtle ambient effect, desktop only) ───
(function initCursorGlow() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip touch

  const hero = qs('#hero');
  if (!hero) return;

  let raf;
  let mx = 0, my = 0;

  on(hero, 'mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const rect = hero.getBoundingClientRect();
      const x = ((mx - rect.left) / rect.width) * 100;
      const y = ((my - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', `${x}%`);
      hero.style.setProperty('--my', `${y}%`);
    });
  });
})();

// ─── LAZY IMAGE FALLBACK ──────────────────────────
$$('img').forEach(img => {
  on(img, 'error', () => {
    if (img.dataset.fallback) img.src = img.dataset.fallback;
  });
});
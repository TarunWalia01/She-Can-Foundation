/* script.js — extracted from index.html */

/* ----------------------------------------------------------
   1. DARK MODE TOGGLE
   Persists choice in localStorage so it survives page reload.
---------------------------------------------------------- */
const root        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

// Apply saved preference immediately (prevents flash)
const savedTheme = localStorage.getItem('scf-theme') || 'light';
root.setAttribute('data-theme', savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next    = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('scf-theme', next);
    themeToggle.setAttribute('aria-label', `Switch to ${current} mode`);
  });
}


/* ----------------------------------------------------------
   2. HAMBURGER MENU (mobile)
---------------------------------------------------------- */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileNav.setAttribute('aria-hidden', !isOpen);
  });

  // Close mobile nav when a link is clicked
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });
}


/* ----------------------------------------------------------
   3. SCROLL-REVEAL  (IntersectionObserver API)
   Adds .visible to .reveal and .reveal-group elements
   when they enter the viewport.
---------------------------------------------------------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after reveal to save memory
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }   // trigger when 12% of element is visible
);

document.querySelectorAll('.reveal, .reveal-group').forEach(el => {
  revealObserver.observe(el);
});


/* ----------------------------------------------------------
   4. ANIMATED COUNTERS
   Counts up to [data-count] value when scrolled into view.
---------------------------------------------------------- */
function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-count'), 10);
  const duration = 1800;      // ms
  const step     = 16;        // ~60fps
  const increment = target / (duration / step);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    // Format large numbers with commas
    el.textContent = Math.floor(current).toLocaleString();
  }, step);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll('[data-count]').forEach(el => {
  counterObserver.observe(el);
});


/* ----------------------------------------------------------
   5. SMOOTH SCROLL UTILITY
   scrollToSection(id) — called from buttons' onclick.
---------------------------------------------------------- */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}


/* ----------------------------------------------------------
   6. DYNAMIC FOOTER YEAR
   Keeps the copyright year always current.
---------------------------------------------------------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

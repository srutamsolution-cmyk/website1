/* ═══════════════════════════════════════════════════════════
   SRUTAM SOLUTION — Navigation Module
   ═══════════════════════════════════════════════════════════ */

const Nav = (() => {
  'use strict';

  const NAV_EL      = document.getElementById('nav');
  const HAMBURGER   = document.getElementById('hamburger');
  const MOBILE_MENU = document.getElementById('mobileMenu');
  const NAV_LINKS   = document.querySelectorAll('.nav__links a, .nav__mobile a');

  let menuOpen = false;

  /* ── Scroll behavior ── */
  function onScroll() {
    if (!NAV_EL) return;
    NAV_EL.classList.toggle('scrolled', window.scrollY > 60);
  }

  /* ── Mobile menu toggle ── */
  function toggleMenu() {
    menuOpen = !menuOpen;
    if (MOBILE_MENU) MOBILE_MENU.classList.toggle('open', menuOpen);

    // Animate hamburger lines
    const spans = HAMBURGER?.querySelectorAll('span');
    if (spans && spans.length >= 3) {
      spans[0].style.transform = menuOpen ? 'rotate(45deg) translate(4px, 5px)' : '';
      spans[1].style.opacity   = menuOpen ? '0' : '';
      spans[2].style.transform = menuOpen ? 'rotate(-45deg) translate(4px, -5px)' : '';
    }
  }

  function closeMenu() {
    if (!menuOpen) return;
    menuOpen = false;
    if (MOBILE_MENU) MOBILE_MENU.classList.remove('open');
    const spans = HAMBURGER?.querySelectorAll('span');
    if (spans) spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }

  /* ── Smooth anchor scroll ── */
  function handleAnchorClick(e) {
    const href = e.currentTarget.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    closeMenu();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ── Active link highlight on scroll ── */
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.id;
    });

    NAV_LINKS.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  /* ── Init ── */
  function init() {
    window.addEventListener('scroll', () => { onScroll(); updateActiveLink(); }, { passive: true });
    HAMBURGER?.addEventListener('click', toggleMenu);
    NAV_LINKS.forEach(link => link.addEventListener('click', handleAnchorClick));

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (menuOpen && !NAV_EL?.contains(e.target) && !MOBILE_MENU?.contains(e.target)) {
        closeMenu();
      }
    });
  }

  return { init };
})();

export default Nav;

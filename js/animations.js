/* ═══════════════════════════════════════════════════════════
   SRUTAM SOLUTION — Scroll Animations Module
   ═══════════════════════════════════════════════════════════
   Uses IntersectionObserver for performant scroll reveals.
   Add class "reveal", "reveal-left", or "reveal-right" to any
   element. Add "delay-1" through "delay-6" for stagger effects.
   ═══════════════════════════════════════════════════════════ */

const Animations = (() => {
  'use strict';

  const REVEAL_CLASSES = ['.reveal', '.reveal-left', '.reveal-right'];

  /* ── Create observer ── */
  function createObserver() {
    return new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Unobserve after trigger (one-shot animation)
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -50px 0px',
      }
    );
  }

  let observer;

  /* ── Counter animation for stats ── */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    function step(timestamp) {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);

      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  /* ── Observe stat numbers ── */
  function observeCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(el => counterObserver.observe(el));
  }

  /* ── Parallax on hero ── */
  function initParallax() {
    const heroVideo = document.querySelector('.hero__video');
    if (!heroVideo) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroVideo.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    }, { passive: true });
  }

  /* ── Init ── */
  function init() {
    observer = createObserver();

    const elements = document.querySelectorAll(REVEAL_CLASSES.join(','));
    elements.forEach(el => observer.observe(el));

    observeCounters();
    initParallax();
  }

  return { init };
})();

export default Animations;

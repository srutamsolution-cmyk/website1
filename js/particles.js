/* ═══════════════════════════════════════════════════════════
   SRUTAM SOLUTION — Particle System Module
   ═══════════════════════════════════════════════════════════
   Generates floating blue particles in the hero section.
   Fully configurable via PARTICLE_CONFIG.
   ═══════════════════════════════════════════════════════════ */

const Particles = (() => {
  'use strict';

  const PARTICLE_CONFIG = {
    container:     '#particles',
    initialCount:  20,           // Particles spawned on init
    intervalMs:    1400,         // New particle every N ms
    minSize:       0.8,          // px
    maxSize:       3.0,          // px
    minDuration:   10,           // seconds
    maxDuration:   22,           // seconds
    maxDelay:      5,            // seconds animation delay
    colors: [
      'rgba(0, 178, 245, 0.8)',  // accent-secondary
      'rgba(1, 120, 207, 0.7)',  // accent-primary
      'rgba(56, 113, 193, 0.6)', // accent-deep
    ],
  };

  let containerEl = null;
  let intervalId  = null;
  let active      = true;

  /* ── Create single particle ── */
  function createParticle() {
    if (!containerEl || !active) return;

    const el = document.createElement('div');
    el.className = 'hero__particle';

    const cfg  = PARTICLE_CONFIG;
    const size = Math.random() * (cfg.maxSize - cfg.minSize) + cfg.minSize;
    const dur  = Math.random() * (cfg.maxDuration - cfg.minDuration) + cfg.minDuration;
    const del  = Math.random() * cfg.maxDelay;
    const x    = Math.random() * 100;
    const color = cfg.colors[Math.floor(Math.random() * cfg.colors.length)];

    el.style.cssText = [
      `width: ${size}px`,
      `height: ${size}px`,
      `left: ${x}%`,
      `bottom: -10px`,
      `background: ${color}`,
      `animation-duration: ${dur}s`,
      `animation-delay: ${del}s`,
    ].join(';');

    containerEl.appendChild(el);

    // Remove from DOM after animation completes
    const totalMs = (dur + del) * 1000 + 500;
    setTimeout(() => el.remove(), totalMs);
  }

  /* ── Pause on page hidden (performance) ── */
  function handleVisibilityChange() {
    active = !document.hidden;
    if (active) startInterval();
    else stopInterval();
  }

  function startInterval() {
    if (intervalId) return;
    intervalId = setInterval(createParticle, PARTICLE_CONFIG.intervalMs);
  }

  function stopInterval() {
    clearInterval(intervalId);
    intervalId = null;
  }

  /* ── Init ── */
  function init() {
    containerEl = document.querySelector(PARTICLE_CONFIG.container);
    if (!containerEl) return;

    // Spawn initial batch
    for (let i = 0; i < PARTICLE_CONFIG.initialCount; i++) {
      createParticle();
    }

    // Continue spawning
    startInterval();

    // Pause when tab is hidden
    document.addEventListener('visibilitychange', handleVisibilityChange);
  }

  /* ── Destroy ── */
  function destroy() {
    stopInterval();
    active = false;
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  }

  return { init, destroy };
})();

export default Particles;

/* ═══════════════════════════════════════════════════════════
   SRUTAM SOLUTION — Main Entry Point
   ═══════════════════════════════════════════════════════════
   Initialises all modules. Add new modules here.
   ═══════════════════════════════════════════════════════════ */

import Nav        from './nav.js';
import Animations from './animations.js';
import Particles  from './particles.js';
import Theme      from './theme.js';

/* ── App Init ── */
function init() {
  Theme.init();
  Nav.init();
  Animations.init();
  Particles.init();
  initForm();
}

/* ── Contact Form ── */
function initForm() {
  const btn = document.getElementById('submitBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const name  = document.getElementById('inputName')?.value.trim();
    const email = document.getElementById('inputEmail')?.value.trim();
    const msg   = document.getElementById('inputMessage')?.value.trim();

    if (!name || !email || !msg) {
      shakeButton(btn);
      return;
    }

    // Success state
    btn.textContent  = 'Message Sent ✓';
    btn.style.background = '#0EA472';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent  = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
    }, 4000);
  });
}

function shakeButton(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.4s ease';
  setTimeout(() => el.style.animation = '', 400);
}

/* ── Run on DOM ready ── */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

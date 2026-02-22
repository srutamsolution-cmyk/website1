/* ═══════════════════════════════════════════════════════════
   SRUTAM SOLUTION — Theme Toggle (Day/Night Mode)
   ═══════════════════════════════════════════════════════════
   Default: Light Mode (White)
   Toggle: Dark Mode (Black)
   ═══════════════════════════════════════════════════════════ */

class Theme {
  constructor() {
    this.STORAGE_KEY = 'srutam-theme-mode';
    this.LIGHT_MODE = 'light-mode';
    this.DARK_MODE = 'dark-mode';
    this.toggleBtn = null;
  }

  /**
   * Initialize theme system
   * Default to light mode (white) on first visit
   */
  init() {
    this.toggleBtn = document.getElementById('themeToggle');
    if (!this.toggleBtn) return;

    // Load saved theme or default to light
    const savedTheme = localStorage.getItem(this.STORAGE_KEY) || this.LIGHT_MODE;
    this.setTheme(savedTheme);

    // Attach event listener
    this.toggleBtn.addEventListener('click', () => this.toggle());
  }

  /**
   * Set theme and update UI
   */
  setTheme(theme) {
    const isLightMode = theme === this.LIGHT_MODE;

    // Update body class
    document.body.classList.toggle(this.LIGHT_MODE, isLightMode);
    document.body.classList.toggle(this.DARK_MODE, !isLightMode);

    // Update button emoji
    if (this.toggleBtn) {
      this.toggleBtn.textContent = isLightMode ? '🌙' : '☀️';
      this.toggleBtn.title = isLightMode ? 'Switch to Dark Mode' : 'Switch to Light Mode';
    }

    // Save preference
    localStorage.setItem(this.STORAGE_KEY, theme);
  }

  /**
   * Toggle between light and dark modes
   */
  toggle() {
    const currentTheme = document.body.classList.contains(this.LIGHT_MODE)
      ? this.LIGHT_MODE
      : this.DARK_MODE;

    const newTheme = currentTheme === this.LIGHT_MODE ? this.DARK_MODE : this.LIGHT_MODE;
    this.setTheme(newTheme);
  }

  /**
   * Get current theme
   */
  getCurrentTheme() {
    return document.body.classList.contains(this.LIGHT_MODE)
      ? this.LIGHT_MODE
      : this.DARK_MODE;
  }

  /**
   * Check if light mode is active
   */
  isLightMode() {
    return this.getCurrentTheme() === this.LIGHT_MODE;
  }
}

export default new Theme();

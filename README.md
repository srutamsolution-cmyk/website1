# SRUTAM Solution — Website

> Enterprise eLearning & Corporate Training — Official Website

---

## 📁 File Structure

```
srutam-solution/
│
├── index.html                 ← Main HTML (single source of truth for markup)
│
├── css/
│   ├── variables.css          ← 🎨 BRAND TOKENS — Edit this to update brand
│   ├── reset.css              ← Browser reset & base defaults
│   ├── global.css             ← Reusable components (buttons, forms, cards, animations)
│   ├── nav.css                ← Navigation styles
│   ├── hero.css               ← Hero section styles
│   ├── sections.css           ← All page section styles
│   └── responsive.css         ← Media queries / breakpoints
│
├── js/
│   ├── main.js                ← Entry point — initialises all modules
│   ├── nav.js                 ← Nav scroll, mobile menu, active links
│   ├── animations.js          ← Scroll reveal, counters, parallax
│   └── particles.js           ← Hero particle system (configurable)
│
├── assets/
│   ├── images/                ← Add images here (logos, team photos, etc.)
│   ├── videos/                ← Add hero background video here
│   │   └── hero-bg.mp4        ← Replace with your video (1920x1080 min, ≤15MB)
│   └── fonts/                 ← Add self-hosted Gotham/Avenir font files here
│
└── README.md                  ← This file
```

---

## 🎨 Brand Guidelines Applied

| Token | Value | Usage |
|---|---|---|
| `--color-black` | `#101010` | Primary background |
| `--color-blue-core` | `#0178CF` | Primary brand blue |
| `--color-blue-light` | `#00B2F5` | Highlights, accents |
| `--color-blue-deep` | `#3871C1` | Gradients, secondary |
| `--color-white` | `#FFFFFF` | Text on dark |
| `--font-primary` | Montserrat / Gotham | Headings, labels, CTAs |
| `--font-secondary` | Nunito / Avenir | Body text, descriptions |

---

## 🚀 How to Run

### Option A — Live Server (recommended)
```bash
# With VS Code: install "Live Server" extension → right-click index.html → Open with Live Server
```

### Option B — Python server
```bash
cd srutam-solution
python3 -m http.server 8080
# Open: http://localhost:8080
```

### Option C — Node.js server
```bash
npx serve .
```

> ⚠️ JS modules (`import`/`export`) require a server — they won't work from `file://` directly.

---

## ✏️ How to Update Content

### Update brand colors
→ Edit `css/variables.css` → `:root` block. All other files inherit automatically.

### Update fonts
→ Edit `css/variables.css` → `--font-primary` / `--font-secondary`.
→ To use self-hosted Gotham/Avenir: add font files to `assets/fonts/`, then add `@font-face` declarations at the top of `css/variables.css`.

### Replace hero video
→ Add your video to `assets/videos/hero-bg.mp4`
→ Update the `<source src="...">` in `index.html`
→ Recommended: H.264 MP4, 1920x1080, ≤15MB, muted/looping

### Add a new section
1. Write HTML in `index.html`
2. Add styles to `css/sections.css`
3. Add reveal classes (`.reveal`, `.reveal-left`, etc.) — animations are automatic

### Add a new page
1. Duplicate `index.html`
2. Keep the `<link>` and `<script>` references
3. Replace the `<main>` content

---

## 🔧 Module Reference

### `particles.js` — Config
```js
const PARTICLE_CONFIG = {
  initialCount: 20,      // particles on load
  intervalMs:   1400,    // spawn rate (ms)
  minSize:      0.8,     // min size (px)
  maxSize:      3.0,     // max size (px)
  minDuration:  10,      // min float time (seconds)
  maxDuration:  22,      // max float time (seconds)
};
```

### `animations.js` — Counter animation
Add `data-count="200" data-suffix="+"` to any `.stat-num` element.

### Reveal classes
| Class | Effect |
|---|---|
| `.reveal` | Fade up from below |
| `.reveal-left` | Slide in from left |
| `.reveal-right` | Slide in from right |
| `.delay-1` through `.delay-6` | Stagger by 0.1s increments |

---

## 📦 Dependencies

None. Pure HTML / CSS / Vanilla JS. No frameworks, no build step required.

Optional future upgrades:
- Add **Vite** for bundling + hot reload
- Add **GSAP** for advanced animations
- Add **Alpine.js** for lightweight interactivity

---

## 📞 Contact

**SRUTAM Solution**  
hello@srutamsolution.com  
+1 (555) 012-6789  
123 Innovation Drive, Tech Park, Suite 400

# Assets Folder

Place your media files here:

## /images
- `hero-poster.jpg` — Still image shown before hero video loads (1920x1080)
- `logo.svg` — Brand logo SVG
- `favicon.ico` — Browser favicon

## /videos
- `hero-bg.mp4` — Hero background video
  - Format: H.264 MP4
  - Resolution: 1920x1080 minimum
  - Duration: 15–30s loop
  - File size: Keep under 15MB for fast loading
  - Tip: Compress with HandBrake (CRF 28, slow preset)

## /fonts
- Add Gotham and Avenir font files here (.woff2 format recommended)
- Then add @font-face declarations to css/variables.css

### Font @font-face example (add to variables.css):
```css
@font-face {
  font-family: 'Gotham';
  src: url('../assets/fonts/Gotham-Bold.woff2') format('woff2');
  font-weight: 700;
  font-display: swap;
}
```

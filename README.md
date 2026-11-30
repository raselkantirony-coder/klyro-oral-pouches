# KLYRO Oral Pouches – Landing Page

Black-theme, animation-heavy landing page for **KLYRO Spearmint Oral Pouches** (80mg, 20 pouches, Made in Sweden).
Static site: plain HTML + CSS + JS. No build step.

## Structure
```
index.html          # page + SEO meta + JSON-LD (Brand, Product, FAQPage)
assets/css/style.css
assets/js/main.js   # GSAP animations, particles, age gate, FAQ, etc.
assets/img/         # logo, product photos, favicon, og-image
robots.txt  sitemap.xml
```
GSAP + ScrollTrigger load from cdnjs; fonts (Rajdhani, Inter) from Google Fonts.

## Run locally
Open `index.html`, or `python3 -m http.server` and visit http://localhost:8000

## Deploy (GitHub Pages)
Repo → Settings → Pages → Deploy from branch → `main` / root.

## Before going live
1. Replace `https://YOUR-DOMAIN.com` in `index.html`, `robots.txt`, `sitemap.xml` with your real domain.
2. Add your real contact email/phone (footer + `#contact-us`). The form is a demo: connect it to Formspree, Netlify Forms, etc.
3. Replace images in `assets/img/` with higher-resolution originals if available (current sources are small).
4. Product contains nicotine: check local advertising and age-verification laws before publishing.

# KLYRO Oral Pouches – Landing Page

Black-theme, animation-heavy landing page for **KLYRO Spearmint Oral Pouches** (80mg, 20 pouches, Made in Sweden).
Static site: plain HTML + CSS + JS. No build step.

## Structure
```
index.html          # page + SEO meta + JSON-LD (Brand, Product, FAQPage)
assets/css/style.css
assets/js/main.js   # GSAP animations, particles, age gate, FAQ, etc.
assets/img/         # logo, product photos, favicon, og-image
robots.txt  .htaccess (cPanel)  netlify.toml  vercel.json
docs/sitemap.xml.template
```
GSAP 3.12.5 + ScrollTrigger and the fonts (Rajdhani, Inter) are self-hosted in `assets/vendor/` and `assets/fonts/`: no CDN needed (see `assets/vendor/GSAP-LICENSE.txt` if present / gsap.com/standard-license).

## Run locally
Open `index.html`, or `python3 -m http.server` and visit http://localhost:8000

## Deploy (any host)
- **GitHub Pages:** push to `main`, then Settings → Pages → Source: **GitHub Actions** (workflow included). Or Source: Deploy from branch → `main` / root.
- **Netlify:** drag & drop the folder, or connect the repo (`netlify.toml` included).
- **Vercel:** import the repo (`vercel.json` included).
- **Any web hosting / cPanel:** upload everything to `public_html`.

## Before going live
1. **Domain:** none is confirmed, so canonical, `og:image` and sitemap are intentionally NOT set. Once you have a domain: add `<link rel="canonical">`, `og:url`, `og:image` (use `assets/img/og-image.jpg`) to `index.html`, copy `docs/sitemap.xml.template` to `sitemap.xml` (fill in the URL) and uncomment the Sitemap line in `robots.txt`.
2. **Contact form** is disabled (no backend). Connect Formspree/Netlify Forms/your API, then remove `disabled` and the `.fnote` notice.
3. **Age gate** is a self-declaration only, not age verification.
4. **Content to verify with the brand:** the marketing images say "Made in Sweden", "Fresh breath anytime, anywhere" and (in the original collage) "Nicotine free", while the can label says "Originating from Sweden" and 80 mg nicotine. The page follows the can label.
5. **CSP / headers** are in `netlify.toml`, `vercel.json`, `.htaccess`. GitHub Pages cannot set headers.
6. Check local nicotine advertising and age-verification laws before publishing.

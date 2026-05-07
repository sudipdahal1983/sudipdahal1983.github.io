# Sudip Dahal — Portfolio

A static, single-page portfolio and résumé site for **Sudip Dahal, FCA, LLB, MBS, DIP IFR, Cert PFM** — Fellow Chartered Accountant, licensed Insolvency Practitioner, and Proprietor of S. Dahal & Associates, Chartered Accountants. Built with plain HTML, CSS and vanilla JavaScript so it runs anywhere, including GitHub Pages, with no build step.

## File structure

```
.
├── index.html
├── .nojekyll                      # tells GitHub Pages not to run Jekyll
├── README.md
└── assets/
    ├── Sudip-Dahal-CV.pdf         # served by the "Download CV" button
    ├── css/style.css
    ├── js/main.js
    └── img/favicon.svg
```

## Preview locally

From this folder, run any static file server. Two easy options:

```bash
# Python 3 (built in on macOS / most Linux distros)
python3 -m http.server 8000

# or Node (if you prefer)
npx --yes serve .
```

Then open <http://localhost:8000> in your browser.

## Updating the CV

Replace `assets/Sudip-Dahal-CV.pdf` with the latest PDF, keeping the same filename. The "Download CV" buttons in the navigation and hero will pick it up automatically.

## Things to personalise before going live

Search the source for `TODO` to find every spot that needs your input:

1. **Live URL** — `index.html` `<head>`: replace `https://example.github.io/sudip-dahal/` in the canonical and Open Graph tags with the actual GitHub Pages URL.
2. **Open Graph image** *(optional)* — to add a preview image when the link is shared on LinkedIn / messaging apps, drop a 1200×630 PNG into `assets/img/` and add `<meta property="og:image" content="assets/img/og-image.png">` inside the `<head>`.
3. **LinkedIn profile** *(optional)* — if a LinkedIn profile is desired, add it under the Contact section in `index.html` and inside the `sameAs` array of the JSON-LD block.

## Deploy to GitHub Pages

1. **Create a GitHub repository** (any name; `sudip-dahal-portfolio` is a good choice).
2. **Initialise git in this folder, commit and push:**

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**
   - On GitHub, open the repo → **Settings** → **Pages**.
   - Under **Source**, select **Deploy from a branch**.
   - Choose **Branch: `main`** and **Folder: `/ (root)`**, then **Save**.
   - GitHub will build and publish the site within a minute or two.

4. **Find the URL**
   - The site will be live at `https://<your-username>.github.io/<your-repo>/`.
   - Open `index.html`'s `<head>` and replace the placeholder canonical / Open Graph URL with this real one for accurate SEO and link previews.

5. **Custom domain (optional)**
   - Buy a domain, set a `CNAME` record pointing to `<your-username>.github.io`, and configure it under **Settings → Pages → Custom domain**.

## Browser support

Targets evergreen browsers (Chrome, Edge, Firefox, Safari) on desktop and mobile. No transpilation, no polyfills required.

## Accessibility & performance notes

- Semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`).
- Skip-to-content link, visible focus outlines, ARIA labels for icon-only controls.
- Reduced-motion media query disables animations for users who prefer it.
- No analytics, no tracking — Lighthouse Performance / Accessibility / Best Practices / SEO should comfortably score 95+.

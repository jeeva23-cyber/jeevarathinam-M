# Jeevarathinam M — Portfolio

A clean, responsive one-page portfolio website built using only **HTML**, **CSS**, and **vanilla JavaScript** — no frameworks, no `npm`, and no build step required.

## Files

- `index.html` — Semantic HTML5 page structure (`header`, `nav`, `main`, `section`, `article`, `footer`) and portfolio content
- `style.css` — Mobile-first CSS3 stylesheet with Light/Dark CSS custom properties, CSS Grid, Flexbox, and `clamp()` typography
- `script.js` — `PORTFOLIO_CONFIG` link/photo configuration, system-aware Light/Dark `localStorage` persistence, mobile menu, active nav highlighting, and fade-in observer
- `assets/` — Place your profile image at `assets/photo.jpg` (case-sensitive)
- `.nojekyll` — Allows GitHub Pages to serve files directly without Jekyll processing

## CSS3 & Responsive Architecture

- **CSS Grid:** Used for two-dimensional section layouts across **Hero** (`.hero-grid`), **About** (`.two-col-grid`), **Education** (`.timeline-list`), **Skills** (`.three-col-grid`), and **Projects** (`.three-col-grid`), expanding from 1 column on phones to 2 columns on tablets and 3 columns on desktop.
- **Flexbox:** Used for horizontal and vertical alignment inside the sticky navbar (`.nav-container`, `.nav-links`, `.nav-controls`), action button groups (`.hero-actions`, `.project-links`, `.contact-actions`), skill chip lists (`.chip-list`), card layouts (`.card`, `.card-top`), and the footer (`.footer-inner`).
- **Mobile-First Media Queries:** Base rules target phones (`360px+`), with progressive `min-width` breakpoints at `@media (min-width: 600px)` for tablets and `@media (min-width: 1024px)` for desktop navigation and multi-column grids.
- **CSS Custom Properties (Light/Dark Mode):** Theme colors (`--bg`, `--bg-card`, `--text`, `--text-muted`, `--border`, `--accent`, etc.) are defined under `:root` / `[data-theme="dark"]` and `[data-theme="light"]`, paired with fluid `clamp()` font sizes and spacing tokens.

## How to Run Locally

Double-click `index.html` to open it directly in any modern browser.

## How to Edit Content & Links

1. **Text & Sections:** Edit `index.html` directly to update bio, education, skills, projects, experience, hackathon, or contact details.
2. **Profile Photo:** Save your photo as `assets/photo.jpg` (exact lowercase filename) and set `profilePhoto: "assets/photo.jpg"` in `script.js`. If empty or missing, the `"JM"` initials badge is shown automatically.
3. **Resume, GitHub, LinkedIn & Project Links:** Open `script.js` and fill in the URLs inside `PORTFOLIO_CONFIG`. Any button whose URL is empty (`""`) stays hidden automatically.

## Deploy to GitHub Pages

1. Push `index.html`, `style.css`, `script.js`, `README.md`, `.nojekyll`, and `assets/` to your GitHub repository (for example, `main` branch).
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **main** and **/ (root)**, then click **Save**.
4. Your site will go live at `https://<your-username>.github.io/<repository-name>/`.

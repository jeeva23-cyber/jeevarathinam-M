# Jeevarathinam M — Portfolio

A clean, responsive one-page portfolio website built using only **HTML**, **CSS**, and **vanilla JavaScript** — no frameworks, no `npm`, and no build step required.

## Files

- `index.html` — Semantic page structure and portfolio content
- `style.css` — Mobile-first dark navy space/electronics theme with cyan accent
- `script.js` — `PORTFOLIO_CONFIG` link/photo configuration, mobile menu, active nav highlighting, and fade-in observer
- `assets/` — Place your profile image at `assets/photo.jpg` (case-sensitive)
- `.nojekyll` — Allows GitHub Pages to serve files directly without Jekyll processing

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

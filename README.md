# Vimal Kumar — Portfolio

A dark, dashboard-styled personal portfolio built with plain HTML/CSS/JS. No build step, no dependencies — just open `index.html` or deploy as-is.

## Before you publish — fill these in

1. **Contact info** in `index.html` (footer section, near the bottom):
   - Replace `youremail@example.com` with your real email
   - Replace `github.com/yourusername` with your GitHub profile URL
   - Replace `linkedin.com/in/yourprofile` with your LinkedIn URL

2. **Project links** — the "View repository →" links on GANTIGRAVITY and the Eye Disease Prediction System currently point to `#`. Update the `href` on each `.project-link` to the real GitHub repo URLs once they're public.

3. **Résumé download** — the "Download Résumé" button is a placeholder. Add your résumé PDF to this folder (e.g. `resume.pdf`) and update:
   ```html
   <a href="resume.pdf" class="btn btn-ghost" id="resume-link">Download Résumé</a>
   ```

## Deploy to GitHub Pages

1. Create a new repository on GitHub, e.g. `yourusername.github.io` (for a root domain) or any name (for a project page).
2. Push these three files (`index.html`, `style.css`, `script.js`) to the repo:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/yourusername/YOUR-REPO-NAME.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set the source branch to `main` and folder to `/ (root)`.
4. Your site will be live at `https://yourusername.github.io/YOUR-REPO-NAME/` (or `https://yourusername.github.io/` if you used the special repo name).

## Structure
- `index.html` — page content and structure
- `style.css` — all styling (dark theme, layout, animations)
- `script.js` — scroll-reveal animation + reduced-motion handling

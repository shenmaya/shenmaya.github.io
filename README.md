# Maya Shen — Personal Website

A clean, minimalist personal website inspired by [al-folio](https://github.com/alshedivat/al-folio), built with plain HTML, CSS, and vanilla JavaScript so it deploys directly on GitHub Pages with zero build steps or Jekyll plugin issues.

Live site: [https://shenmaya.github.io/](https://shenmaya.github.io/)

## Structure

- `index.html` — About page (bio, profile photo, selected publications, social links)
- `publications.html` — Full publications list with category filters, expandable abstracts, and one-click BibTeX copy
- `cv.html` — Structured CV / Resume with PDF download button
- `fun.html` — "For Fun" page with hobbies, photo snapshots, and favorites
- `assets/css/style.css` — All styles and light/dark theme color variables
- `assets/js/main.js` — Theme toggle, mobile nav, publication drawers, and filters
- `.nojekyll` — Tells GitHub Pages to serve the static files directly without running Jekyll

## Quick Guide to Editing

1. **Bio & Social Links:** Edit `index.html` (look for `<!-- EDIT: ... -->` comments).
2. **Profile Photo:** Save your photo in `assets/img/` (e.g., `assets/img/profile.jpg`) and update the `<img>` `src` in `index.html`.
3. **Publications:** Edit `publications.html` (and the top highlights in `index.html`). Copy any `<li class="pub-item">` block to add a new paper.
4. **CV & PDF:** Edit `cv.html` and place your PDF at `assets/pdf/cv.pdf` so the **Download PDF** button links to it.
5. **For Fun Page:** Edit `fun.html` and add your photos to `assets/img/fun/`.
6. **Accent Color:** Edit `--accent` at the top of `assets/css/style.css`.

## Local Preview

Run a simple local server from the repository folder:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Publishing to GitHub Pages

Commit and push to the `main` branch:

```bash
git add .
git commit -m "Update website"
git push origin main
```

In your GitHub repository under **Settings → Pages → Build and deployment**, make sure:
- **Source** is set to **Deploy from a branch**
- **Branch** is set to **`main`** and folder **`/ (root)`**

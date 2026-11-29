# Jinsu Kim · Research Portfolio

A bilingual research portfolio with separate About, CV, Projects, and Publications pages. English pages are in `site/`; the corresponding Korean pages are in `site/ko/`. The layout follows [the reference portfolio](https://hyundoria.github.io/).

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open <http://127.0.0.1:8000/> or <http://127.0.0.1:8000/ko/>. No dependencies or build step.

## Deployment

Set the GitHub Pages source to **GitHub Actions**. A push to `main` publishes `site/` directly. When editing a page, keep its Korean or English counterpart and its publication links in sync.

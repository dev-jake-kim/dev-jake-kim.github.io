# Jinsu Kim · Research Portfolio

A single-page research portfolio in [English](site/index.html) and [Korean](site/ko/index.html). Each page includes a project grid, publications, and education and awards. Project cards link to the corresponding publication on the same page.

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open <http://127.0.0.1:8000/> or <http://127.0.0.1:8000/ko/>. No dependencies or build step.

## Deployment

Set the GitHub Pages source to **GitHub Actions**. A push to `main` publishes `site/` directly. Keep section IDs and publication details in sync across the two pages.

# Lithexf.github.io

Personal showcase and translations website for **Lithexf**, hosted on **GitHub Pages** at:

**https://lithexf.github.io/**

## Design & stack

- Hand-written static HTML and one stylesheet ([`css/site.css`](css/site.css)) following the Plain Page notebook layout (`Atkinson Hyperlegible`, flat light/dark palette via `prefers-color-scheme`, zero frameworks, zero build step).
- Works with JavaScript turned off; [`app.js`](app.js) progressively enhances live search filtering, the cached `.txt` translation reader, text-size controls, and manual light/dark switching.

## Project layout

```text
Lithexf.github.io
├── index.html          home page and featured projects
├── 404.html            custom not-found page (root-relative paths)
├── css/site.css        single stylesheet (light & dark themes, responsive layout)
├── img/
│   ├── favicon.svg     square Lithexf favicon
│   └── og/             1200x630 PNG social embed cards for Open Graph & X/Twitter
├── app.js              progressive enhancement (search, cached .txt reader, theme button)
├── projects.js         reference project metadata
├── .nojekyll           disables Jekyll processing on GitHub Pages
└── translations/
    ├── index.html      translations archive, achievement header, search, and TOC
    ├── <id>.html       static per-translation pages with dedicated social embed cards
    ├── read.html       legacy query-string reader (/translations/read.html?id=...)
    ├── translations.js reader metadata and original page image index
    ├── draft.txt       private queue of links to translate later (not shown on site)
    ├── texts/          plain-text (.txt) translation files
    └── images/         archived original page images and achievement photo
```

## Publishing

GitHub Pages deploys automatically from `main` (`/`, root) within about a minute of pushing.

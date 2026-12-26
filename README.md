# Lithexf.github.io

Personal showcase website for **Lithexf**, hosted for free on **GitHub Pages** at:

**https://lithexf.github.io/**

## How GitHub Pages works here

- Any public repository named `<username>.github.io` (`Lithexf.github.io`) is automatically served by GitHub Pages at `https://<username>.github.io/`.
- There is no build step, server, or framework required — plain HTML, CSS, and vanilla JavaScript deploy directly from the `main` branch in ~1 minute after every push.

## Project layout

```text
Lithexf.github.io
├── index.html          home page & featured projects
├── styles.css          dark/light theme & responsive reader styling
├── app.js              renders project & translation cards, cached .txt reader, theme toggle
├── projects.js         <-- edit this file to add or update projects
└── translations/
    ├── index.html      translations index (/translations/)
    ├── read.html       responsive phone/desktop reader (/translations/read.html?id=...)
    ├── translations.js <-- edit this file to list published .txt translations & quotes
    ├── texts/          <-- plain-text (.txt) translation files
    └── images/         <-- archived original page images
```

## How to add a new project

1. *(Optional)* Put screenshots into `assets/<project-name>/`.
2. Open [`projects.js`](projects.js) (locally or right in GitHub's web editor) and add a new entry to `window.LITHEXF_PROJECTS`.
3. Commit and push to `main` — GitHub Pages automatically updates **https://lithexf.github.io/** within a minute.

## Preview locally

Just double-click `index.html` in your file manager — no local web server needed.

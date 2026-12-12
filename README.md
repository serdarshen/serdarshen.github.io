# serdarshen.github.io

My personal website, built with React, Vite and Tailwind CSS, using the glass components of [Liquid Glass UI](https://liquidglass.onemorethink.dev) (MIT, copied unchanged into `src/components/liquid-glass/`).

## Edit the content
Everything you write is at the top of `src/App.tsx`: name, email, links, courses and research entries. The research entries and the email are samples; replace them.

## Run locally
```bash
npm install
npm run dev
```

## Publish
Pushing to `main` builds the site and deploys it with GitHub Actions. One-time setup: make the repository public, then in **Settings → Pages** set **Source** to **GitHub Actions**. The site is then at https://serdarshen.github.io.

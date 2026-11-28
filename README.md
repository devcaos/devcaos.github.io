# devcaos.github.io

Personal portfolio of Luis Miguel Castel Osuna, a first-year student of Multiplatform Application Development (DAM) looking for an internship. The site is in Spanish (`/`) and English (`/en/`).

**Live:** https://devcaos.github.io

## Stack

- Plain HTML, CSS and JavaScript, no framework. Compatibility target: Baseline Widely available.
- [Vite](https://vite.dev) for the local dev server and the production build.
- [Playwright](https://playwright.dev) tests for the recruiter scenarios in `docs/idea.md`.
- GitHub Actions: `check` on every PR and push; `deploy` to GitHub Pages on push to `main` only when `check` passes.

## Commands

Requires Node.js 22.13 or later (see `.nvmrc`).

```sh
npm install
npx playwright install chromium   # first time only
npm run dev     # local server at http://localhost:5173
npm run check   # format + lint + HTML validation + build + tests
npm run cv      # regenerate public/cv.pdf from cv/cv.html (run after editing the CV)
npm run og      # regenerate the share preview image public/og.png
npm run links   # check external links against the real sites (not in CI)
npm run lighthouse -- https://devcaos.github.io/   # 3 Lighthouse runs, median vs thresholds
```

## How it was built

Built with AI coding agents (Claude Code, with sub-agent reviews), directed and approved by Luis Miguel. Plans, decisions and review notes live in `PLAN.md` and `docs/`.

## License

MIT

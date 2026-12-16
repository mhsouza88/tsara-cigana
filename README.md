# 🔮 Tsara Rosa dos Ventos

Draw a tarot card, look closely at the artwork, and explore what it means. Tsara brings all 78 cards together in a bilingual study guide with pixel art, two reading modes and an optional soundtrack.

<p align="center">
  <a href="https://github.com/mhsouza88/tsara-cigana/actions/workflows/verify.yml"><img alt="Build and tests on develop" src="https://github.com/mhsouza88/tsara-cigana/actions/workflows/verify.yml/badge.svg?branch=develop&amp;event=push" /></a>
  <a href="https://github.com/mhsouza88/tsara-cigana/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/mhsouza88/tsara-cigana?label=release&amp;color=8b436b" /></a>
  <img alt="React" src="https://img.shields.io/badge/React-20232a?logo=react&amp;logoColor=61dafb" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&amp;logoColor=white" />
  <a href="https://mhsouza88.github.io/tsara-cigana/"><img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub_Pages-252238?logo=githubpages&amp;logoColor=white" /></a>
</p>

<p align="center">
  <a href="https://mhsouza88.github.io/tsara-cigana/"><strong>Try the app</strong></a>
</p>

## 🌙 About the project

I built Tsara to study tarot and keep my illustrations and reading notes in one place. Aurora, the fortune teller at the table, welcomes you to the deck. You can draw a card for fun or go straight to a card you want to study.

The app runs in your browser. You do not need an account, an API key or a backend.

## 🃏 What you can do

- **Free draw** — Pick one of five cards. Open the illustration, read its meaning or shuffle again.
- **My priorities** — Reveal five cards in a spread. Each position gives you a different question to consider.
- **Card of the day** — Return to the same card until the next day in your local time, if browser storage is available.
- **Study** — Search by name or keyword. Narrow the results by arcana, suit or court rank. Each entry includes a summary, keywords and notes on love, career and finances.
- **Effects** — Turn on music, shuffle sounds or a star cursor on desktop. Music starts off.

## 🧭 Try it out

1. Open [The Star](https://mhsouza88.github.io/tsara-cigana/#/study/the-star) and enlarge the illustration.
2. Pick a keyword from the reading. Close the card and enter the word in **Keyword** to find related cards.
3. Open a result and use **Previous** or **Next** to compare the cards in your list.

The first visit starts in English. Choose **Português** in the header to switch to Brazilian Portuguese. Both languages share one URL. Your browser remembers your choice when local storage is available.

## 🧰 Tech stack

| Area                     | Tools                                                     |
| ------------------------ | --------------------------------------------------------- |
| Interface                | React 19, TypeScript, Material UI 9, Material Icons, SCSS |
| Navigation and languages | React Router, i18next, react-i18next                      |
| Build and audio          | Vite, Web Audio API                                       |
| Tests                    | Vitest, React Testing Library, jsdom                      |
| Code quality             | ESLint, typescript-eslint, React Hooks plugin, Prettier   |
| CI and hosting           | GitHub Actions, GitHub Pages                              |

## 🚀 Run locally

Install Git, Node.js 24 and npm. The exact Node.js version used in CI is in `.node-version`.

```sh
git clone https://github.com/mhsouza88/tsara-cigana.git
cd tsara-cigana
npm ci
npm run dev
```

Open the local URL printed by Vite. The app uses the `/tsara-cigana/` base path.

## 🧩 How it works

- **Local data** — `src/data/deck.ts` defines the card order and IDs. The English and Portuguese reading files follow that order. Images live in `public/art/`.
- **Translations** — `src/i18n/` holds the interface text. Switching languages keeps the cards on the table.
- **Routing** — Hash routes let you share a study entry and refresh it on GitHub Pages.
- **Design** — `src/theme/` holds shared Material UI styles. Components and pages keep their own SCSS and tests nearby.
- **Accessibility** — Keyboard users can skip to the main content and navigate readings. The main scene and card animations respect reduced motion preferences.

## 🧪 Check your changes

| Command                      | What it does                                |
| ---------------------------- | ------------------------------------------- |
| `npm run lint`               | Checks TypeScript and React code            |
| `npm run architecture:check` | Checks import paths and boundaries          |
| `npm test`                   | Runs the test suite                         |
| `npm run test:coverage`      | Runs tests and reports code coverage        |
| `npm run build`              | Checks types and builds the site in `dist/` |
| `npm run preview`            | Serves the latest production build locally  |
| `npm run format`             | Formats the project with Prettier           |

Open `coverage/index.html` after running `npm run test:coverage` to see which lines and branches the tests exercise. CI requires at least 85% coverage for lines, branches, functions and statements.

Tests cover reduced motion during shuffling, the 78 illustrations, bilingual readings, language preferences, card draws, study filters and error handling.

## 📦 Deployment

Open pull requests against `develop`, the default branch. GitHub Actions runs lint, architecture checks, tests and the production build. After a merge, the workflow publishes the build to GitHub Pages when `PAGES_DEPLOY_ENABLED` is set to `true`.

Dependabot checks npm packages and GitHub Actions every other Monday at 9 a.m. São Paulo time. It groups minor and patch updates by ecosystem and proposes major updates separately. Review and merge these pull requests manually.

## 🎨 Credits

- **Author** — [Maria Helena Souza](https://github.com/mhsouza88), software engineer.
- **Artwork** — I created Aurora, the scenes and all 78 card illustrations with the help of ChatGPT.
- **Music** — _Luar de Veludo (Velvet Moonlight)_, an original 16-bit track created with ChatGPT.
- **Study reference** — _The Tarot Bible_ by Sarah Bartlett. The app uses the Portuguese edition of the book. Page numbers may vary by edition.
- **Fonts** — DM Sans and Playfair Display. Their licenses are in `public/fonts/`.

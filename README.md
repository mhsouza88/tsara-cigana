# Tsara Rosa dos Ventos

An illustrated tarot reading and study app built with React, TypeScript, Vite, and Material UI 9.

Share the [English homepage](https://mhsouza88.github.io/tsara-cigana/) or the [Brazilian Portuguese homepage](https://mhsouza88.github.io/tsara-cigana/pt-br/) for a localized preview. Each entry sets the initial language unless a visitor has already saved a preference. Use **Português** or **English** in the header to change languages and save your preference in this browser.

## Run locally

Application source lives on the `develop` branch.

```sh
git switch develop
npm ci
npm run dev
```

Open the URL printed by Vite. Draw one of five cards, open its study entry, or choose **Shuffle** to start a new reading.

## Verify

```sh
npm run lint
npm run architecture:check
npm test
npm run build
```

The site is statically deployable. Client routes use hash navigation for GitHub Pages. The catalog is local, and the artwork is served from optimized files. The HTTP client is reserved for future remote data, with Axios restricted to `src/services/api.ts`.

All 78 cards have local WebP illustrations and bilingual readings with keywords, love, career and finances. Use **My priorities** for a five-position spread or **Study** to combine a name or keyword with suit and court filters. Page references follow the Portuguese PDF of Sarah Bartlett’s *The Tarot Bible*.

Music starts muted. Enable **Luar de Veludo (Velvet Moonlight)** under **Effects**. The daily card and preferences stay in your browser. Right-click and drag restrictions discourage casual copying but cannot prevent downloads.

[Open Tsara Rosa dos Ventos](https://mhsouza88.github.io/tsara-cigana/)

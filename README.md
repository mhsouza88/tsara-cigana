# Tsara Rosa dos Ventos

An illustrated tarot reading and study app built with React, TypeScript, Vite, and Material UI 9.

The app starts in English on the first visit. Use **Português** or **English** in the header to change languages and save your preference in this browser.

## Run locally

Application source lives on the `develop` branch.

```sh
git switch develop
npm ci
npm run dev
```

Open the URL printed by Vite. Draw one of five cards, open its study entry, or choose **Shuffle again** to start a new reading.

## Verify

```sh
npm run lint
npm run architecture:check
npm test
npm run build
```

The site is statically deployable. Client routes use hash navigation for GitHub Pages. The catalog is local, and the artwork is served from optimized files. The HTTP client is reserved for future remote data, with Axios restricted to `src/services/api.ts`.

This prototype includes the complete catalog, a short English reading per card, and draft Portuguese readings. Some cards use the deck back until their approved illustrations are integrated. Expanded study notes and English topic readings are planned for a later content pass.

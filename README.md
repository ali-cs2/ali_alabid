# Ali Bashar Alabid

A bilingual portfolio for AI, software and digital heritage, built as static Astro pages. Visit [English](https://ali-alabid.vercel.app/) or [العربية](https://ali-alabid.vercel.app/ar/).

## Development

Use Node 20 or 22 and pnpm 9 with the committed lockfile.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm build
pnpm preview
```

The production output lives in `dist/`. The site uses no server runtime, credentials or external media players.

## Content and interactions

- Edit the shared page in `src/components/Portfolio.astro` and bilingual project descriptions in `src/lib/work.js`. The two route files set language and reading direction.
- Keep the English résumé at `public/files/resume-cv.pdf` to preserve existing links.
- The Lamassu is an original AI-generated illustration. The slider in `src/scripts/scan.js` samples its pixels to create a point effect.
- Each project has a three-part isometric illustration in `src/lib/exhibits.js`. The layers correspond in order to the three explanations in the project collection. The drawing helpers are adapted from Anatomy under MIT. See `src/lib/anatomy-license.txt`.
- The research visualization samples the illustrated building geometry in the browser. It is a teaching example, independent of the research survey data. The publication link opens the original paper.
- The original instrumental loop loads on demand. The audio control, scanner, assembly slider and orbit control support keyboards. Reduced motion disables automatic movement. All typefaces are served locally with their licenses in `public/fonts/`.

## Release checks

Build both routes. Check mobile navigation, language switching, contact links and PDF access. Test all six exhibits with the three layer controls and the range slider. Confirm the scanner and orbit respond to pointer and keyboard input. Verify music starts only after activation and can be paused. Check both motion settings and narrow screens.

The original professional card template was created by Brian Alcaraz. Its license is retained in this repository.

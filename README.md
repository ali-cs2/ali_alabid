# Ali Bashar Alabid

A bilingual field guide to my work in computer vision, software and Iraqi cultural heritage. The opening Lamassu can be inspected as stone, sampled points or a triangular mesh. The project gallery pairs six interactive demonstrations with exploded technical illustrations.

[English](https://ali-alabid.vercel.app/) · [العربية](https://ali-alabid.vercel.app/ar/) · [CV](public/files/resume-cv.pdf) · [Design system](DESIGN.md) · [Verification](VERIFICATION.md)

## Run locally

Use Node.js 24 and pnpm 9.15.9. The lockfile is required. Astro produces static files and needs no service credentials, database, API keys or server adapter.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open the address Astro prints. Both routes use the same components and translated content. Deep links can select an exhibit, for example `/ar/?project=signal#work`.

## Verify a release

In one terminal, build and serve the production output.

```sh
pnpm build
python3 -m http.server 4173 --directory dist
```

In a second terminal, install the Playwright browser once or set `CHROME_PATH` to an existing Chromium executable.

```sh
pnpm exec playwright install chromium
pnpm test
node tests/rendering.mjs
pnpm audit
```

Set `CAPTURES` to a writable directory for JPEG evidence. `QUICK=1 pnpm test` checks 390 and 1440 pixels plus the fallback suite. The full suite includes 360, 768, 1024, 1920 and 2560 pixels. `SITE` can point to another server with a trailing slash. The tests use headless Chromium. The timing probe is machine-dependent.

## Deploy to Vercel

Use the repository root, the Astro preset and Node.js 24.x. Keep the install command at `pnpm install --frozen-lockfile`, the build command at `pnpm build` and output at `dist`. Vercel can infer these defaults. Use the Git integration to create preview deployments on branches. Verify both locales, the CV and manual sound activation on the preview. Keep production on the reviewed main branch. A later approved merge triggers the normal release process. A previous deployment can be promoted for rollback.

Canonical URLs and social previews use the production domain in `astro.config.mjs`. Change it if the domain moves. The CV stays at `/files/resume-cv.pdf`.

## Edit the collection

| File | Responsibility |
| --- | --- |
| `src/pages/index.astro` and `src/pages/ar.astro` | English and Arabic static entry points |
| `src/components/Portfolio.astro` | Page metadata, masthead, frontispiece, contact and no-script reading path |
| `src/components/Exhibits.astro`, `Demos.astro` and `Intersection.astro` | Exhibit index, six working demonstrations, supporting links and archive |
| `src/components/Record.astro` | Research, experience, education, training, skills and recognition |
| `src/lib/work.js` and `profile.js` | Bilingual roles, descriptions, layer explanations, achievements and URLs |
| `src/lib/exhibits.js` and `iso.mjs` | Isometric geometry and the synthetic building samples |
| `src/scripts/` | Navigation and stored sound choice, canvas rendering, demonstration state and controls |
| `src/styles/` | Shared tokens and typography, project controls, SVG materials and research spread |

When adding an exhibit, keep the project ID, demo, selector, layer order and translated descriptions in sync. Update the gallery’s count and the test scenarios. The URL uses the project ID. A language switch retains the active section and selected project. Detailed demo state is local to the current document.

## Evidence and rights

- The résumé and original portfolio at `3915b1f` supply the biography, roles, awards and destinations. The résumé lists completed academic training. No certificate images or verified founder role were supplied.
- The courtyard and aerial comparison come from figures 2 and 3 of Areej Mohammed and Ali Alabid, [Photogrammetry based digital twin for Mar Mattai Monastery](https://doi.org/10.18420/inf2025_60), INFORMATIK 2025. The extracted views were resized and WebP-encoded. The interactive courtyard adds a sampled-point overlay. These figures and adaptations remain [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Files use the figure extraction indices 2, 4 and 6. The paper also supplies the drone, dense cloud and mesh counts.
- The Lamassu, Babylon and storyboard are new AI illustrations. The Lamassu views derive from a two-dimensional illustration. The rotatable research cloud samples a procedural architectural model. The signal timings, loan records, map and film pacing are demonstrations. No trained weights, real-time feeds, raw survey points or production records are served.
- The portrait, résumé and opt-in instrumental loop come from the original repository. Audio is loaded on request. Browsers may require a new gesture to resume after a reload. No tracking, analytics, remote fonts or embedded players are needed.
- The Anatomy geometry helpers retain [their MIT notice](src/lib/anatomy-license.txt). The [original template notice](LICENSE.txt) is preserved. Newsreader, Amiri, Manrope, IBM Plex Mono and Noto Sans Arabic are self-hosted under their bundled OFL terms. Regenerate Arabic subsets when expanding the script coverage.

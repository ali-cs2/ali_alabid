# Design process and release checks

The comparison baseline is `3915b1f`. The opening and project comparisons use the original site built from that revision at the same viewport sizes as the redesign. The performance readings below all refer to the redesign.

## Skills and tools

| Resource | Installation and use |
| --- | --- |
| [Impeccable](https://github.com/pbakaus/impeccable) 4.13.22, Apache-2.0 | Installed for Codex in this checkout with `npx impeccable install --providers=codex --project --no-hooks --yes`. Used the local instructions, references, detector and optical measurements. |
| Anatomy, MIT | Already available. Followed the drawing, motion and verification guidance. Reused the repository's [licensed helpers](src/lib/anatomy-license.txt) for six isometric drawings with independently selectable layers. |
| [Web Quality Skills](https://github.com/addyosmani/web-quality-skills/tree/afa8da942115f2961fdbfa80807ea0b232ff6c00), MIT | Installed the accessibility and core-web-vitals instructions locally from this revision. Used them for the keyboard, motion, loading, contrast and layout checks. |
| Playwright, axe-core and Lighthouse | Added Playwright and axe-core as development dependencies. Ran the Lighthouse CLI separately on the static release. |

The skill files and browser tools used during design are local development resources. The application does not load them. The Impeccable workflows were applied from their reference files, with explicit checks in place of background hooks. The direction study used the supplied brief, CV and project evidence. The optional online concept picker and its telemetry setup were skipped. Reviewed Vercel's design guidance. A separate component framework, WebGL engine and animation library added little to this collection of mostly two-dimensional illustrations.

## Three passes

1. **Direction and build.** Used `init` to record the audience, evidence and constraints in [PRODUCT.md](PRODUCT.md). Used `shape`, `bolder`, `layout`, `typeset` and `colorize` to compare three directions and develop the [field guide](DESIGN.md). Applied `overdrive` to the Lamassu inspection lens, image sampling and project models. Applied `animate` and `delight` to the scan, layer movement and individual demonstrations.
2. **Critique and interaction.** Used `critique`, `audit` and `adapt` with a separate visual review, rendered measurements and keyboard tests. Corrected the Arabic alignment of the illustrated and published halves of the courtyard, focus on opening the mobile menu, lost project selection on reload, tablet overflow, clipped models and spacing at the research heading. Kept the diagram and its active explanation together on small screens.
3. **Performance and resilience.** Used `harden`, `optimize` and `polish` to address no-script navigation, heading order, unavailable storage, failed audio, clipboard fallback, Arabic line breaks and narrow-screen type. Reduced the initial image and font payload, deferred the research renderer, cached the hero representations and limited redraws. English mobile performance went from 81 on the first prototype to 97 on the release candidate. The measured transfer went from 917 to 382 KiB.

Impeccable's source and changed-file detectors reported no issues. Rendered checks at 390 and 1440 pixels in both languages reported no alignment or optical candidates. Retained the warm paper, italic Latin titles and SVG intersection after reviewing the remaining style warnings. The paper and titles follow the printed field guide concept. The intersection is the moving queue and signal demonstration.

## Browser coverage

The production build passed a frozen install, static build and browser checks with Node 24.22.3, pnpm 9.15.9 and Chromium 156.0.8078.79 on Linux. See [README.md](README.md) for reproduction steps.

- Captured both languages at 360 × 800, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900, 1920 × 1080 and 2560 × 1440. The 14 scenarios reported no horizontal overflow, page errors, console errors or failed page resources.
- Tested the gallery, archive, navigation, section and project retention across languages, cloud sampling, rotation and contact controls. At 390 and 1440 pixels, also exercised the CV download, sound preference, three hero modes, six demos and all 18 model parts in both languages.
- Ran 18 axe-core checks with WCAG 2 A, AA, 2.1 A, AA and 2.2 AA rule tags. The opening, exploded drawing and research states were tested in both languages at 390 and 1440 pixels, plus each demo in desktop English. No violations were reported in those checks.
- Exercised reduced and regular motion, missing canvas, rejected audio, unavailable storage and clipboard access, and both no-script routes at 320 pixels. Used synthetic touch gestures for the comparison, panorama and orbit.
- During approximately 2.8 seconds of cloud rotation, animation callbacks averaged 59.6 per second at 390 pixels and 60.0 at 1440 pixels. The 95th-percentile frame intervals were 16.7 ms and 16.8 ms. These readings describe browser scheduling in this session. Hardware and load affect actual presentation.

## Lighthouse

Single local runs with Lighthouse 13.9.1 on the static build served by Python over HTTP. Used headless Chromium, simulated mobile throttling and the desktop preset. A final Arabic line-wrap adjustment was checked separately at all seven widths.

| Page | Performance | Accessibility | Best practices | SEO | FCP | LCP | Blocking time | CLS | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| English mobile | 97 | 100 | 100 | 100 | 1.1 s | 2.5 s | 110 ms | 0 | 382 KiB |
| Arabic mobile | 97 | 100 | 100 | 100 | 1.1 s | 2.6 s | 10 ms | 0 | 447 KiB |
| English desktop | 100 | 100 | 100 | 100 | 0.3 s | 0.7 s | 0 ms | 0 | 597 KiB |
| Arabic desktop | 100 | 100 | 100 | 100 | 0.3 s | 0.8 s | 0 ms | 0 | 662 KiB |

## Limits and maintenance

- The Arabic mobile LCP was 0.1 s above the 2.5 s target. Repeat the measurement on the deployment with real visitors before drawing conclusions about field performance.
- Real phones, Safari, Firefox and live assistive technology sessions were outside this test matrix. Automated checks cover only part of accessibility.
- The project drawings, procedural cloud and sampled Lamassu explain processes. Only the credited publication plates and reported measurements are evidence from the monastery study. See [sources and permissions](README.md#evidence-and-rights).
- The dependency audit reported zero known vulnerabilities with the checked-in lockfile. The two pnpm overrides are scoped to SVGO 4.1.0's selector dependencies. Revisit them on an upstream update and rerun the frozen install, build, SVG and browser checks.

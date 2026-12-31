# Field guide to Nineveh

Visitors encounter a single large work on paper. They can inspect it as a stone relief, points or a triangular surface. Scroll brings them to the experiments, then to the source materials and the person behind them. Keep the paper and instrumentation in the framing. Let each exhibit supply its own color.

## Direction study

I compared three structures before implementation, using the brief's delegation. The following scores are design judgments on a five-point scale.

| Direction | Originality | Identity | Emotion | Interaction | Credibility | Story | Feasibility | Speed and usability |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Night walk through a virtual museum | 4 | 4 | 5 | 5 | 3 | 4 | 2 | 2 |
| Engineer's bench of exploded machines | 4 | 3 | 3 | 5 | 5 | 3 | 4 | 4 |
| Illustrated field guide to Nineveh | 5 | 5 | 5 | 4 | 5 | 5 | 5 | 5 |

A spatial museum would hide evidence behind camera controls and require an accessible parallel route. A bench would clearly explain software, but would give the film and the paper the same visual treatment. The guide pairs a monumental frontispiece with demonstrations and published plates. It works as a short reading path even when rendering or sound is unavailable. The bench survives as an optional inspection mode in each exhibit.

## Composition

The Lamassu faces the name. Both share the same horizon. The sound and language controls stay available on the masthead. The line below the illustration separates the field instrument from the print. On narrow screens, stack the title above the landscape and bring the face into the crop. In Arabic mirror the opening landscape to preserve the gaze. Preserve documentary figure orientation and physical controls' axes.

## Materials and type

- Paper, ink and oxide red define the page. Use oxide red for the rosette, family name and active details. Use the deep ink ground for the research instrument. Use fine muted rules at changes of subject.
- Newsreader at optical size 60 gives the Latin headings their engraved contrast. Its italic marks the family name and emphasis. Amiri sets Arabic titles with joined forms and generous vertical room. Manrope and Noto Sans Arabic set the controls and prose. IBM Plex Mono is reserved for measurements, the clock and figure references.
- Keep body copy at least 16px and usually under 60 characters wide. Never track Arabic. Size large display lines against the art, with no animation needed to access them.
- A common gutter aligns masthead, text, captions, and the project index. Controls have visible focus, with prominent actions in solid ink and destinations marked by an outward arrow. No enclosing card stack.

## Motion

Each transition explains one change to a specimen. A wipe reveals a second representation, a lift separates parts, camera yaw changes the projection. Only run a render loop when visible and moving. Reduced motion gives immediate endpoints. Nothing drives document scroll except the reader or a chosen link. Sound begins with a visitor action.

## Implementation reference

| Token or rule | Value | Use |
| --- | --- | --- |
| Paper | `#fbf5ed` | Main reading surface |
| Ink | `#25231f` | Text, controls, keyboard-visible destinations |
| Oxide | `#ad4025` | Rosette and family name |
| Exhibition | `#f6efe4` | Selected work |
| Research | `#252520` / `#ffb88b` | Dark instrument and highlighted authors |
| Rule | `#cfc6b8` | Structural divisions |
| Focus | `#216597` / `#a4d5ff` | Light and dark surface outlines |
| Gutter | 6.1vw, 4.5vw at tablet, 6vw at phone | Up to 2100px of content |
| Display size | 9.65vw for the name, 6.3vw for chapter titles, both clamped | A two-line name at desktop and phone sizes |
| Timing | 330ms, 580ms, 650ms | Project change, layer separation, representation scan |

At 850px the six-title index becomes a native select. At 740px the masthead collapses into a keyboard-operated menu and the plate sits below the text. At 375px the figure name yields space to its controls. Keep the section title, all six project destinations and contact routes available with scripting disabled.

Inspect the printed stone through the circular sampling lens with a pointer. The three buttons expose the same source representations without dragging. The mesh uses jittered triangles displaced by image luminance. The neighboring research page instead uses a rotatable 3D point set. Its numerical label always measures the displayed sampling mode. Play, pause, density, detail and angle are controlled by the visitor.

# CogObs — Evidence Field

This is the source of the approved Persian RTL prototype. The root route starts with a local training entry screen. Enter a display name and role, or choose the training case to open the dashboard. The source contains a deterministic fictional library-schedule case. It uses local demo data and needs no credentials, backend, or external runtime assets.

## Run locally

Requires Node.js 20.19+ or 22.12+.

- `npm ci`
- `npm run dev`
- `npm run build` for the production bundle

## Reference for the Lovable import

- `index.html` — dashboard layout and interface text.
- `src/main.js` — taxonomy, demo records, terrain geometry, linked view state and interactions.
- `src/styles.css` — approved dark design tokens and responsive layout.
- `public/reference/CogObs_Field_Preview.png` — approved desktop screenshot.
- `public/reference/CogObs_Game_Preview.png` and `public/reference/CogObs_Family_Preview.png` — game and family terrain screenshots.
- `public/reference/cognitive-scene.webp` — conceptual scene and technology-role source figure provided with the prototype.
- `LOVABLE_PROMPT_FA.md` — acceptance criteria and an optional follow-up prompt.

Use the actual components, scene geometry and records as the reference when moving the code to Lovable. Preserve the visual hierarchy, keyboard navigation and the semantics of the different views. In the lived scene, elevation is schematic. In the family view, peak height encodes an observation rate. Missing data and observed zero are distinct. All observations, rates, and source records are demo values. The front end is complete for the sample workflow.

The lived-scene selector loads the library case or one of eight CogNick game templates. It updates the terrain, marker set, marker coordinates, visible connections and scoped records. Edits are saved separately for each game and time window. Game templates contain planned components and no observations initially. The family terrain and matrix use the library demonstration dataset. Both views render isometric contour lines computed from their own surfaces.

## Analysis workspace

The navigation now includes archetypes and the TI worksheet, the five-condition RC diagram, the C/P/S axes, the micro/meso/macro CTO layers, the COGINT functions and scanner pipeline, and the E0–E5 evidentiary chain. RC and E0–E5 share the selected educational scenario. A qualified RC scenario can stop at E1. A disconnected observation does not fill an evidentiary gap. Synthetic worksheets show the meaning of condition statuses and missing input.

## Coding and reviewer workflow

The Review workspace is a synthetic B2 coding exercise from the two-axis protocol. Two simulated raters lock separate V and P records; the adjudicator's decision is stored separately from raw ballots. The evaluation computes nominal Krippendorff alpha and raw agreement, shows an exploratory unit-bootstrap interval and offers a JSON export. The exercise uses session storage when available. Named reviewer roles are simulated within the same browser session.

## Product workspace

Case metadata and scene-marker revisions are locally editable. Preferences include contrast, density, first section, and menu visibility and labels. Settings and saved case edits use browser local storage. Coding drafts, locked votes, and adjudication revisions use browser session storage. The separate JSON download combines the case, preferences, and coding data. Role selection is a simulation.

## Entry and navigation

The custom entry artwork is in `public/reference/observatory-entry.webp`. Its two-panel layout is illustrated by `public/reference/CogObs_Entry_Preview.png`. On narrow screens the artwork sits above the form. Global navigation is in the sticky masthead. The field-specific navigation (scene, comparison, and chart guide) lives within the Evidence Field view. A single time-period control moves from the field bar to the analytical header for views that need it.

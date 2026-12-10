<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## CogObs
- The app is the approved vanilla prototype mounted in `/`: `src/cogobs/markup.html` (page markup), `src/cogobs/main.js` (data, geometry, interactions, wrapped in `mountCogObs(signal)`), `src/cogobs/cogobs.css`, started by `src/cogobs/CogObsApp.tsx`. Why: fidelity to the approved look and behaviour; change these files in place rather than rewriting views in React.
- `main.js` owns the DOM inside the host element; React must not render children there. Sections are hash links (`#desk`, `#traps`, ...) handled by `main.js`, not router routes.
- Tailwind preflight is not loaded and `src/cogobs` is excluded from Tailwind's class scan. Why: the prototype stylesheet relies on browser default element styles and its class names clash with utilities.
- Global listeners added in `main.js` must take the `signal` option so they stop on unmount.
- Fonts and images are Lovable assets (`src/assets/*.asset.json`); the Vazirmatn `@font-face` is set in `__root.tsx` head.
- Acceptance criteria and the prototype README are in `docs/`.
- Colours, corner radii and fonts in `src/cogobs/cogobs.css` come from the `:root` tokens at its top (`--ink-*`, `--peach-*`, `--plum-*`, `--rose-*`, `--teal-*`, `--r-*`, `--font-*`); add no new raw hex there, and colours written in `main.js` SVG use the same token values. Only the round-map rules (`.fui-*`, `.disc-*`, `#sceneBox,#map`) keep their own blue values, except the terrain contour lines, surface mesh and their glow, which use the peach tokens (user's choice). Why: one palette across every section.
- The lived scene's layered view (`sceneStack`, `sceneStackSvg` in `main.js`) is drawn inside the scene SVG as `.disc-layers`, and the disc controller animates it through its `spread` value in `draw()`. Why: layers must follow the same zoom, pan and selection as the terrain.
- The brand mark is the `#sereshkLogo` symbol at the top of `markup.html`, shown with `<svg class="logo"><use href="#sereshkLogo"/></svg>` and coloured through `currentColor`; `public/favicon.svg` is its square copy. Why: one logo source for every place it appears.

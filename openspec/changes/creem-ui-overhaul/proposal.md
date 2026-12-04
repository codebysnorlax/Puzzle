# Proposal

## Why

The Puzzle PWA currently uses an inconsistent mix of warm-sand/deep-forest HSL tokens, glassmorphic `backdrop-filter: blur(...)` modals, neon rainbow gradients, circular icon buttons, and hardcoded slate hex colors (`#0f172a`, `#64748b`, `#38bdf8`). Overhauling the entire UI to the **Creem.io Warm Tactile Neo-Brutalist Editorial Design System** (`creamUiSkill.md`) establishes a cohesive, high-contrast, accessible visual identity across both DOM surfaces and the PixiJS v8 canvas while preserving 100% of existing gameplay, storage, and PWA functionality.

## What Changes

- Replace the legacy HSL palette, typography (`Inter` / `Poppins`), and blurred/glassmorphic/rainbow styles with Creem's OKLCH + HEX warm stone (`#f8f4f1`) / cool charcoal (`#222324`) tokens, `Gasoek One` + `Geist` + `Geist Mono` typography, and zero-blur vertical 3D lip shadow physics (`1px` `--edge` border + `0 Npx 0 0 var(--edge)`).
- Update `index.html` and `public/manifest.webmanifest` to load the new fonts, update `theme-color` metadata (`#222324` / `#f8f4f1`), and align `<noscript>` fallback styling.
- Build reusable tactile UI primitives in `src/styles/app.css` and `src/styles/reset.css` (containers, buttons, cards, recessed mechanical wells, form controls, badges, focus rings, and reduced-motion/forced-colors overrides).
- Overhaul every UI view (`HomeView.js`, `GameView.js`, `SettingsView.js`, `ResultView.js`, and the PWA update banner in `App.js`) while keeping all existing DOM `id`s, `data-*` attributes, adaptive portrait/landscape HUD dock layouts, and JS event bindings intact.
- Synchronize `SettingsStore.js` theme application (`data-theme` + `.light`/`.dark` classes + `<meta name="theme-color">` + default border color `#ab988c`) with PixiJS v8 rendering (`PixiApp.js`, `PuzzleRenderer.js`, `PieceRenderer.js`) so the canvas background, board shadow lip, grid lines, hint blink, and completion animation match the Creem palette.

## Capabilities

### New Capabilities
- `design-tokens-and-theme`: OKLCH/HEX light and dark token system, `Gasoek One`/`Geist`/`Geist Mono` typography, zero-blur tactile `--edge` press physics, focus rings, reduced-motion rules, and synchronized `SettingsStore` theme switching.
- `home-gallery-ui`: Sticky editorial navbar, recessed difficulty/tab wells, pastel violet header band with organic wave divider, tactile puzzle cards with status/ID/mystery/cached badges, and drag-and-drop upload card.
- `game-hud-and-modals`: Adaptive portrait/landscape tactile HUD docks, canvas ID badge, opaque Reference Image modal, and edge-coded Toast notification system.
- `settings-and-result-ui`: Opaque Settings modal/mobile bottom sheet with tactile controls and analytics card, Creem `MarketingCard` Result completion modal, and floating PWA update banner.
- `pixijs-canvas-theme`: Theme-synchronized PixiJS canvas background (`0xf8f4f1` / `0x222324`), zero-blur solid board lip shadow, crisp board/grid strokes, and Creem pastel hint/completion colors.

### Modified Capabilities
<!-- None: no existing specs exist in openspec/specs/. -->

## Impact

- **HTML & Manifest:** `index.html`, `public/manifest.webmanifest`
- **Stylesheets:** `src/styles/variables.css`, `src/styles/reset.css`, `src/styles/app.css`
- **UI & App Views:** `src/ui/HomeView.js`, `src/ui/GameView.js`, `src/ui/SettingsView.js`, `src/ui/ResultView.js`, `src/app/App.js`
- **Theme & PixiJS Rendering:** `src/storage/SettingsStore.js`, `src/renderer/PixiApp.js`, `src/renderer/PuzzleRenderer.js`, `src/renderer/PieceRenderer.js`
- **Dependencies:** No new npm packages required (fonts loaded via Google Fonts in `index.html`, matching existing CSP).

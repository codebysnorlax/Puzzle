# Design

## Context

The Puzzle PWA is built with Vite 5, Vanilla ES Modules (`src/ui/*.js`, `src/app/*.js`), plain CSS (`src/styles/reset.css`, `src/styles/variables.css`, `src/styles/app.css`), and PixiJS v8 (`src/renderer/*.js`). There is no React or Tailwind CSS runtime. Views construct HTML via template strings and bind listeners using DOM `id`s and `data-*` attributes. See `proposal.md` for motivation and `specs/` for behavioral requirements.

## Goals / Non-Goals

**Goals:**
- Translate the Creem.io OKLCH + HEX token system, `Gasoek One` / `Geist` / `Geist Mono` typography, and zero-blur `--edge` tactile press physics into pure CSS custom properties and semantic primitive classes.
- Support both `[data-theme="light"]` / `.light` and `[data-theme="dark"]` / `.dark` selectors so nested theme surfaces work anywhere and stay synchronized with `SettingsStore`, `<meta name="theme-color">`, and PixiJS v8.
- Preserve every existing DOM `id`, `data-*` attribute, adaptive HUD dock orientation (`hud-dock-layout-portrait` / `hud-dock-layout-landscape`), and gameplay/storage/PWA lifecycle hook.

**Non-Goals:**
- Introducing Tailwind CSS, React, or external UI component libraries.
- Changing puzzle generation, snapping physics, IndexedDB schemas, visitor tracking, or service worker caching behavior.

## Decisions

1. **Pure CSS Custom Properties + Semantic Primitive Classes over Tailwind v4**
   - *Decision:* Author Creem's token ramp and reusable primitives (`.creem-container`, `.btn` + variants, `.surface-card`, `.marketing-card`, `.creem-well`, `.focus-ring`, `.marketing-wave`) directly in `variables.css`, `reset.css`, and `app.css`.
   - *Rationale:* Zero build-pipeline churn, zero risk to existing CSS cascade, and clean separation between design tokens and view templates.
   - *Alternative considered:* Adding `@tailwindcss/vite` — rejected as unnecessary overhead for 4 vanilla UI views.

2. **Unified `--edge` Local Custom Property for Tactile Lip Physics**
   - *Decision:* Every raised control (`.btn`, `.image-card`, `.hud-v-btn`, inputs, selects, modals, toasts) derives both `border: 1px solid var(--edge)` and `box-shadow: 0 Npx 0 0 var(--edge)` from a single `--edge` variable.
   - *Rationale:* Guarantees border and bottom lip never drift out of sync across rest, hover (`-1px` / `3px` lip), active (`+1px` / `1px` lip), focus (`--input-focus`), and invalid/destructive states.

3. **Dual Theme Selector Strategy (`[data-theme]` + `.light`/`.dark`)**
   - *Decision:* `SettingsStore.applyTheme()` sets `data-theme` AND toggles `.light`/`.dark` on `documentElement`, while `variables.css` matches `:root, [data-theme="light"], .light` and `[data-theme="dark"], .dark`.
   - *Rationale:* Preserves backward compatibility with any `[data-theme]` checks (including `PixiApp.getThemeBackgroundColor()`) while enabling Creem's scoped light-in-dark / dark-in-light card nesting.

4. **Inline-Style Elimination in JS View Templates**
   - *Decision:* Move styling out of inline `style="..."` attributes in `GameView.js` (`#puzzle-id-badge`, `showReferenceModal`), `SettingsView.js` (danger row), `ResultView.js` (`.glass-card.rainbow`), and `App.js` (`showUpdateBanner`) into semantic CSS classes in `app.css`.
   - *Rationale:* Ensures theme switching, reduced-motion overrides, and responsive media queries apply uniformly without `!important` hacks.

## Risks / Trade-offs

- **DOM Selector / JS Binding Drift** → Mitigation: Audit and preserve all existing `id`s and `data-*` attributes across `HomeView.js`, `GameView.js`, `SettingsView.js`, and `ResultView.js` before/after template edits.
- **CSP Blocking Google Fonts** → Mitigation: Verified `index.html` CSP already allows `https://fonts.googleapis.com` (`style-src`) and `https://fonts.gstatic.com` (`font-src`).
- **Canvas vs. DOM Theme Desync** → Mitigation: Update `PixiApp.js`, `PuzzleRenderer.js`, and `PieceRenderer.js` alongside `SettingsStore.js` so `updateTheme()` immediately repaints the WebGL canvas with matching `#f8f4f1` / `#222324` hex values.
- **Legacy Cached Settings (`#64748b` borderColor)** → Mitigation: Existing users with `#64748b` saved in `localStorage` continue to render valid borders; new defaults use `#ab988c`.

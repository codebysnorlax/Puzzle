# Tasks

## 1. Fonts, Meta, & Design Token Layer

- [x] 1.1 Update `index.html` to load `Gasoek One`, `Geist`, and `Geist Mono` from Google Fonts, set `<meta name="theme-color">` to `#222324` / `#f8f4f1`, update `<noscript>` fallback colors (`#f8f4f1` / `#181614`), and update `public/manifest.webmanifest` `background_color` and `theme_color` to `#222324`; verify CSP still allows `fonts.googleapis.com` and `fonts.gstatic.com`.
- [x] 1.2 Replace `src/styles/variables.css` with the Creem OKLCH + HEX token ramps, semantic light (`:root, [data-theme="light"], .light`) and dark (`[data-theme="dark"], .dark`) tokens, spacing/radius/z-index/lip shadow tokens, and `--pixi-bg` (`0xf8f4f1` / `0x222324`); verify zero legacy HSL tokens remain.
- [x] 1.3 Update `src/styles/reset.css` with `var(--font-sans)` antialiased defaults, `.focus-ring` and `.focus-ring-inset`, `@media (prefers-reduced-motion: reduce)`, and `@media (forced-colors: active)`; verify keyboard `:focus-visible` shows a `2px` `--ring` outline.
- [x] 1.4 Build shared Creem UI primitives in `src/styles/app.css` (`.creem-container`, `.btn` variants & sizes with `--edge` press physics, `.surface-card`, `.marketing-card` tones, `.creem-well`, form controls, eyebrows, badges, and `.marketing-wave`) and remove all `backdrop-filter: blur(...)`, `.glass-card`, and `.rainbow` rules; verify `npm run build` succeeds cleanly.

## 2. Theme Sync & PixiJS Canvas Alignment

- [x] 2.1 Update `src/storage/SettingsStore.js` so `applyTheme()` sets `data-theme` and toggles `.light`/`.dark` on `document.documentElement`, syncs `<meta name="theme-color">` to `#222324` / `#f8f4f1`, and sets `DEFAULT_SETTINGS.borderColor` to `'#ab988c'`; verify theme toggle updates both attributes and meta tag.
- [x] 2.2 Update `src/renderer/PixiApp.js` (`getThemeBackgroundColor()` returning `0xf8f4f1` / `0x222324`), `src/renderer/PuzzleRenderer.js` (solid zero-blur board lip shadow at `(x, y + 4)`, `1px` crisp board backdrop, grid lines, `0xbb515e` smart hint blink, `[0xd1c3fe, 0xffc19b, 0xa1e0a9, 0x927dd0]` completion colors), and `src/renderer/PieceRenderer.js` (`0x27282a` fallback fill, `#ab988c` default border fallback); verify light/dark toggle repaints the canvas and board cleanly.

## 3. HomeView Overhaul

- [x] 3.1 Update `src/ui/HomeView.js` and `src/styles/app.css` for the `70px` sticky `.top-nav` (`.nav-avatar`, `Gasoek One` `.nav-brand`, `Geist Mono` `#nav-unique-count`, `.creem-well` `.diff-radio-group`, tactile square `.nav-btn`s, and `outline-destructive` `#btn-reset-db-nav`); verify all navbar controls and bindings work in both themes.
- [x] 3.2 Add the compact `bg-primary` editorial header band with `Gasoek One` title and `36px–48px` `.marketing-wave` SVG divider above `.gallery-header-row`, style `.gallery-tabs` as a `.creem-well` with tactile active tab, and style `#gallery-count-badge` as a `Geist Mono` pill; verify tab switching and puzzle grid visibility above the fold.
- [x] 3.3 Restyle `.image-card` (`.selected` `--primary-edge`, `Geist Mono` ID badge, solid mystery badge, theme-token status SVGs in `HomeView.js`, solid cached dot, `#ffaeb7` delete button, Peach `#ffc19b` start CTA), `.image-card-upload` / `.more-coming-card` (`.drag-over` violet state), and flat pulse `.image-card-skeleton`; verify card selection, drag-and-drop upload, deletion, and puzzle launch.

## 4. GameView HUD, Modals & Toasts

- [x] 4.1 Restyle `.hud-dock`, `.hud-undo-redo-bar`, `#mobile-hud-bar`, `.hud-v-btn`, Peach `#hud-btn-back.brand-accent`, `#hud-smart-hint-count`, and `Geist Mono` `.hud-v-stat` counters in `src/styles/app.css` while preserving `setDockOrientation`, `.hud-dock-layout-portrait`, and `.hud-dock-layout-landscape`; verify portrait and landscape HUD interactions.
- [x] 4.2 Remove inline styles from `#puzzle-id-badge` and `showReferenceModal` in `src/ui/GameView.js`, styling `#puzzle-id-badge`, `#puzzle-area-skeleton`, and `.reference-modal-card` as opaque Creem surfaces in `src/styles/app.css`; verify Reference modal opens/closes cleanly without blur or glassmorphism.
- [x] 4.3 Overhaul `showToast` and `showCompletionState` in `src/ui/GameView.js` and `src/styles/app.css` to render edge-coded opaque `.premium-toast` cards (`success`, `warning`, `error`, `info` with `#181614` icons on pastel tiles), Peach `accent` / `outline` action buttons, and `#181614` ink on completion badges; verify all toast variants and dismiss actions.

## 5. SettingsView, ResultView & PWA Update Banner

- [x] 5.1 Overhaul `src/ui/SettingsView.js` and `src/styles/app.css` to render `.settings-modal` as a solid opaque `var(--card)` (and `<= 480px` bottom sheet with `16px` top radius and `>= 44px` touch targets), with `Gasoek One` title, tactile checkboxes/selects/color swatch, `outline` `#btn-pwa-install-settings`, `destructive` `#btn-reset-db-settings`, `var(--destructive-text)` danger row without inline styles, `Geist Mono` analytics card, and Peach `accent` `#btn-save-settings`; verify saving/resetting settings on desktop and mobile.
- [x] 5.2 Overhaul `src/ui/ResultView.js` and `src/styles/app.css` to remove `.glass-card`, `.rainbow`, gradient text, and inline styles, rendering a Creem `MarketingCard` with Mint Green (`#a1e0a9`, `#181614` ink) `Gasoek One` celebration header, 3-column `Geist Mono` `tabular-nums` stats, and tactile `Choose Image` / `Play Again` buttons; verify puzzle completion modal flow.
- [x] 5.3 Refactor `showUpdateBanner` in `src/app/App.js` to replace inline styles with `.pwa-update-banner` styled as a floating Creem `<aside>` card (`--primary-edge`, Peach `accent` `Update Now`, `outline` dismiss); verify banner styling and click handlers.

## 6. Final Integration & Visual QA Verification

- [x] 6.1 Run `npm run build` and verify zero build errors or CSS warnings.
- [ ] 6.2 Verify Light (`#f8f4f1`) and Dark (`#222324`) modes, anti-pattern removal (zero blur, zero glassmorphism, zero rainbow gradients, zero white-on-pastel text), tactile `--edge` press physics, `Gasoek One`/`Geist`/`Geist Mono` rendering, keyboard `Tab` focus rings, `prefers-reduced-motion`, and responsive layouts at `1440px`, `1024px`, `768px`, `390px`, and `360px`.

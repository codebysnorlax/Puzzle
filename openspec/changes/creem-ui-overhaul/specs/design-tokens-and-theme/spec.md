# Spec Delta

## Purpose
Defines the Creem.io Warm Tactile Neo-Brutalist Editorial design token system, typography, zero-blur vertical lip shadow physics, accessibility rules, and synchronized theme switching across DOM and PWA metadata.

## ADDED Requirements

### Requirement: Warm Stone and Cool Charcoal Token System
The stylesheet `src/styles/variables.css` SHALL define the complete OKLCH/HEX neutral, charcoal, pastel brand, and semantic token ramps for both light (`:root, [data-theme="light"], .light`) and dark (`[data-theme="dark"], .dark`) scopes, using `#f8f4f1` as the light canvas (`--background`) with `#181614` ink (`--foreground`) and `#222324` as the dark canvas with `#ffffff` ink.

#### Scenario: Scoped theme class nesting
- **WHEN** a `.light` element is nested inside a `.dark` container or vice versa
- **THEN** all semantic surface, border, and ink tokens resolve according to the innermost theme scope

### Requirement: Zero-Blur Tactile Edge Press Physics
All raised interactive controls SHALL derive both their `1px` border and zero-blur bottom extrusion shadow from a single `--edge` CSS custom property, transitioning over `150ms cubic-bezier(0.4, 0, 0.2, 1)` with `-1px` lift (`0 3px 0 0 var(--edge)`) on pointer hover, `+1px` depression (`0 1px 0 0 var(--edge)`) on active/open state, and zero shadow at `0.5` opacity when disabled.

#### Scenario: Tactile button hover and press
- **WHEN** a user hovers and then presses a tactile button
- **THEN** the control translates `-1px` with a `3px` lip on hover and translates `+1px` with a `1px` lip on active press without blurred drop shadows

### Requirement: Typography and Tabular Numerals
The application SHALL load `Gasoek One` (`400`), `Geist` (`400`–`700`), and `Geist Mono` (`400`–`700`) via `index.html` and bind `--font-display`, `--font-sans`, and `--font-mono`, applying `tabular-nums` to all IDs, timers, move counters, scores, visitor counts, and storage metrics.

#### Scenario: Display heading and tabular numeric rendering
- **WHEN** display titles and numeric counters render
- **THEN** display headings use `Gasoek One` (`0.9–1.05` line-height) and counters use `Geist Mono` with `font-variant-numeric: tabular-nums`

### Requirement: Pastel Contrast and Anti-Pattern Prohibition
Pastel fills (`#d1c3fe`, `#ffc19b`, `#a1e0a9`, `#fad779`, `#a2cfff`, `#ffaeb7`) SHALL always pair with `#181614` foreground ink, and all CSS and UI templates SHALL eliminate `backdrop-filter: blur(...)`, `.glass-card`, rainbow/neon gradients, and `border-radius: 50%` circular action buttons.

#### Scenario: High-contrast pastel CTA rendering
- **WHEN** an accent or primary pastel button is rendered in either light or dark mode
- **THEN** its text color is `#181614` and its surface is solid opaque without blur or gradient fills

### Requirement: Accessibility, Focus Rings, and Reduced Motion
`src/styles/reset.css` SHALL provide `.focus-ring` and `.focus-ring-inset` (`2px solid var(--ring)` on `:focus-visible`), `>= 44px` mobile touch targets, `@media (prefers-reduced-motion: reduce)` animation suppression, and `@media (forced-colors: active)` compatibility.

#### Scenario: Keyboard focus and reduced motion
- **WHEN** a user navigates via keyboard `Tab` with `prefers-reduced-motion: reduce` enabled
- **THEN** focused controls display a `2px` `--ring` outline and animations/transitions complete instantaneously

### Requirement: Synchronized Theme and Manifest Metadata
`SettingsStore.applyTheme()` SHALL set both `data-theme` and `.light`/`.dark` classes on `document.documentElement`, update `<meta name="theme-color">` to `#222324` (dark) or `#f8f4f1` (light), and default `borderColor` to `#ab988c`; `public/manifest.webmanifest` SHALL set `background_color` and `theme_color` to `#222324`.

#### Scenario: Theme toggle updates DOM and browser bar
- **WHEN** the user toggles between light and dark themes
- **THEN** `document.documentElement` updates `data-theme`, `.light`/`.dark` classes, and `<meta name="theme-color">` simultaneously

# Spec Delta

## Purpose
Defines the in-game Creem UI surfaces for `GameView`, including adaptive portrait/landscape tactile HUD docks, canvas ID badge, opaque Reference Image modal, and edge-coded Toast notifications.

## ADDED Requirements

### Requirement: Adaptive Tactile HUD Docks
`GameView` SHALL preserve `.hud-dock-layout-portrait`, `.hud-dock-layout-landscape`, and `#mobile-hud-bar` while styling `.hud-dock` and `.hud-undo-redo-bar` as solid opaque `var(--surface)` `12px`-radius containers (`1px solid var(--border)`, `0 2px 0 0 var(--border)`), with square tactile `.hud-v-btn` controls, Peach `accent` `#hud-btn-back.brand-accent`, pastel `#hud-smart-hint-count`, and `Geist Mono` `tabular-nums` stats.

#### Scenario: Responsive HUD orientation switch
- **WHEN** the viewport transitions between portrait and landscape orientations
- **THEN** `setDockOrientation` repositions the docks without clipping and all `.hud-v-btn` controls maintain tactile `1px` border and lip shadows

### Requirement: Canvas ID Badge and Loading Skeleton
`#puzzle-id-badge` SHALL use CSS classes (no inline style attributes) to render as a solid opaque `var(--surface)` `Geist Mono` tag with `1px solid var(--border)` and `0 2px 0 0 var(--border)`, and `#puzzle-area-skeleton` SHALL use `var(--skeleton)` with a `2s` opacity pulse.

#### Scenario: Puzzle canvas loads
- **WHEN** a puzzle is active on the canvas
- **THEN** `#puzzle-id-badge` displays the puzzle identifier in `Geist Mono` `tabular-nums` with crisp opaque contrast

### Requirement: Opaque Reference Image Modal
`showReferenceModal` SHALL render `.modal-overlay` (`var(--scrim)`) and `.reference-modal-card` as a solid opaque `var(--card)` container (`12px` radius, `1px solid var(--border)`, `0 4px 0 0 var(--border)`) with a `var(--surface)` header bar, `0.08em`-tracked eyebrow title, and tactile square `#btn-close-ref-modal` button, without `glass-card` or `backdrop-filter: blur`.

#### Scenario: Opening and closing the reference modal
- **WHEN** the user opens the Reference Image modal
- **THEN** the modal appears over `--scrim` with solid opaque surfaces and closes cleanly via `#btn-close-ref-modal` or overlay click

### Requirement: Edge-Coded Tactile Toast Notifications
`showToast` SHALL render `.premium-toast` as an opaque `var(--surface)` floating card (`12px` radius, `1px solid var(--toast-edge)`, `0 4px 0 0 var(--toast-edge)`) with semantic edge/icon-tile pairings for `success`, `warning`, `error`, and `info`, Peach `accent` primary action buttons, `outline` secondary buttons, and `#181614` ink on `showCompletionState` badges.

#### Scenario: Triggering a toast notification
- **WHEN** `showToast` is invoked for any severity (`success`, `warning`, `error`, `info`)
- **THEN** the toast displays the matching `--toast-edge` border/lip, pastel icon tile with `#181614` icon, and tactile action/dismiss buttons

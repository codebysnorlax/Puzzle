# Spec Delta

## Purpose
Defines the Creem-styled Home Gallery interface including the sticky editorial navbar, recessed difficulty/tab wells, pastel violet header band with wave divider, tactile puzzle cards, and drag-and-drop upload zone.

## ADDED Requirements

### Requirement: Sticky Editorial Top Navbar
`HomeView` SHALL render a `70px` sticky `.top-nav` on `var(--surface)` with `0 2px 0 0 var(--scroll-shadow)`, containing the rounded-full `.nav-avatar`, `Gasoek One` `.nav-brand`, bordered `Geist Mono` `#nav-unique-count` badge, recessed `.creem-well` difficulty toggle (`Normal` violet / `Expert` peach), and tactile `36px` (`44px` mobile) square action buttons with `outline-destructive` styling on `#btn-reset-db-nav`.

#### Scenario: Difficulty switch interaction
- **WHEN** the user switches between `Normal` and `Expert` in `.diff-radio-group`
- **THEN** the active segment renders as a raised tactile pill (`--primary` or `--accent` with `#181614` ink) inside the recessed `.creem-well`

### Requirement: Editorial Gallery Header Band and Recessed Tabs
The home gallery SHALL feature a compact `bg-primary` (`#d1c3fe`, `#181614` ink) header band with a `Gasoek One` display heading and a `36px–48px` `.marketing-wave` SVG transition into `var(--background)`, followed by a `.creem-well` `.gallery-tabs` bar (`Library`, `Chaos`, `Calm`, `Upload`) and a `Geist Mono` `#gallery-count-badge` pill.

#### Scenario: Gallery tab switching
- **WHEN** the user selects any tab in `.gallery-tabs`
- **THEN** the selected tab elevates with `1px solid var(--border)` and `0 2px 0 0 var(--border)` while preserving all existing tab-filtering behavior

### Requirement: Tactile Puzzle Cards and Semantic Status Badges
Each `.image-card` SHALL render as a `12px`-radius `var(--surface)` card with `1px solid var(--border)` and `0 2px 0 0 var(--border)` (elevating to `--primary-edge` when `.selected`), housing a `Geist Mono` ID badge, solid pastel mystery badge, theme-token status SVG (`var(--success-text)`, `var(--info-text)`, `var(--muted-icon)`), solid cached dot, tactile coral `#ffaeb7` delete button, and signature Peach `#ffc19b` start CTA.

#### Scenario: Selecting and starting a puzzle card
- **WHEN** a user selects a puzzle card and clicks `.image-card-start-btn`
- **THEN** the selected card highlights with `--primary-edge` and the Peach `accent` start button exhibits tactile press physics before launching gameplay

### Requirement: Drag-and-Drop Upload Card and Flat Skeletons
The `.image-card-upload` and `.more-coming-card` SHALL use `var(--card)` with dashed `var(--border)`, switching `.drag-over` to `var(--primary)` with `#181614` ink and `--primary-edge`, while `.image-card-skeleton` uses flat `var(--skeleton)` with a `2s` opacity pulse.

#### Scenario: Dragging an image over the upload card
- **WHEN** a user drags an image file over `.image-card-upload`
- **THEN** the card highlights with `--primary` (`#d1c3fe`) background, `#181614` text, and `1px solid var(--primary-edge)`

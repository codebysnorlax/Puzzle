# Spec Delta

## Purpose
Defines the Creem UI overhaul for the Settings modal/bottom sheet, the Puzzle Solved Result modal, and the floating PWA Update banner.

## ADDED Requirements

### Requirement: Opaque Tactile Settings Modal and Mobile Bottom Sheet
`SettingsView` SHALL render `.settings-modal` as a solid opaque `var(--card)` (`12px` radius, `1px solid var(--border)`, `0 4px 0 0 var(--border)`) with a `var(--surface)` header, `Gasoek One` `.settings-title`, tactile square `#btn-close-settings`, custom tactile checkboxes, `44px` tactile selects, framed color swatch input, `outline` `#btn-pwa-install-settings`, `destructive` `#btn-reset-db-settings`, `Geist Mono` analytics/system info card, and full-width Peach `accent` `#btn-save-settings`. At `<= 480px`, it SHALL present as a solid opaque bottom sheet with `16px` top corners and `>= 44px` touch targets.

#### Scenario: Editing and saving settings on desktop and mobile
- **WHEN** a user opens Settings on desktop or `<= 480px` mobile
- **THEN** all form controls exhibit `--edge` focus/press feedback, danger text uses `var(--destructive-text)` without inline styles, and `#btn-save-settings` saves and closes cleanly

### Requirement: Creem MarketingCard Result Modal
`ResultView` SHALL remove `.glass-card`, `.rainbow`, gradient text, and inline styles, rendering instead as a `MarketingCard`-styled modal (`var(--surface)`, `1px solid var(--success-edge)`, `0 4px 0 0 var(--success-edge)`) with a Mint Green (`#a1e0a9`, `#181614` ink) `Gasoek One` `Puzzle Solved!` banner, 3-column `Geist Mono` `tabular-nums` stat grid (`TIME`, `MOVES`, `DISTANCE`), and tactile `outline` (`Choose Image`) + Peach `accent` (`Play Again`) buttons.

#### Scenario: Completing a puzzle
- **WHEN** the player completes a puzzle and `ResultView` is displayed
- **THEN** the completion modal displays Mint Green celebration styling, crisp `tabular-nums` stats, and working `Choose Image` and `Play Again` actions

### Requirement: Floating PWA Update Banner
`App.showUpdateBanner()` SHALL replace inline styles with `.pwa-update-banner`, rendering as a bottom-right floating card (`var(--surface)`, `12px` radius, `1px solid var(--primary-edge)`, `0 4px 0 0 var(--primary-edge)`) with a Peach `accent` `Update Now` button and tactile `outline` dismiss button.

#### Scenario: Service worker update available
- **WHEN** a new service worker version is ready and `showUpdateBanner()` is called
- **THEN** the floating banner appears with tactile Creem styling and triggers reload on `Update Now` or closes on dismiss

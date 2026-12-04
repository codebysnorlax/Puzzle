# Spec Delta

## Purpose
Defines the synchronization between the Creem DOM theme palette and the PixiJS v8 puzzle canvas, board backdrop, zero-blur lip shadow, grid lines, and hint/completion animations.

## ADDED Requirements

### Requirement: Theme-Synchronized PixiJS Canvas Background
`PixiApp.getThemeBackgroundColor()` SHALL return `0xf8f4f1` in light mode and `0x222324` in dark mode so the WebGL/Canvas background matches `--background` seamlessly.

#### Scenario: Switching theme during active gameplay
- **WHEN** the user toggles the theme while a puzzle is loaded
- **THEN** `PixiApp.updateTheme()` updates the renderer background to `0xf8f4f1` or `0x222324` immediately

### Requirement: Zero-Blur Solid Board Lip Shadow and Crisp Strokes
`PuzzleRenderer` SHALL render the board shadow as a solid zero-blur vertical lip at `(boardLayout.x, boardLayout.y + 4)` using `0xd1c6bf` (light) or `0x191a1c` (dark) at `alpha: 1.0` (`radius: 12`), the board backdrop in `0xffffff` (light) / `0x27282a` (dark) with a `1px` border (`0xd1c6bf` / `0x191a1c`, `alpha: 1.0`), and grid lines in `0xd1c6bf` (`alpha: 0.65`) / `0x444547` (`alpha: 0.35`).

#### Scenario: Rendering the puzzle board
- **WHEN** `PuzzleRenderer` draws the puzzle board in light or dark mode
- **THEN** the board displays a crisp `1px` border and a solid `4px` vertical lip shadow with zero blur

### Requirement: Creem Palette Hint, Piece, and Completion Colors
`PuzzleRenderer` SHALL use `0xbb515e` for the smart hint blink border and `[0xd1c3fe, 0xffc19b, 0xa1e0a9, 0x927dd0]` for the completion border animation; `PieceRenderer` and `PuzzleRenderer` SHALL fall back to `0x27282a` base tile fill and `#ab988c` default border color.

#### Scenario: Smart hint and puzzle completion feedback
- **WHEN** a smart hint blinks or a puzzle completes on the PixiJS canvas
- **THEN** the canvas animations use Creem's destructive coral (`0xbb515e`) and pastel violet/peach/mint palette

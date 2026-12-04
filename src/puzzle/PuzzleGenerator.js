/**
 * PuzzleGenerator — Grid layout geometry calculator based on difficulty and aspect ratio
 */
export class PuzzleGenerator {
  /**
   * Target piece counts per difficulty level
   */
  static DIFFICULTY_PIECE_COUNTS = {
    normal: 25,   // ~5x5 grid (25 pieces)
    hard: 49,     // ~7x7 grid (49 pieces)
    expert: 49,   // ~7x7 grid (49 pieces - Expert difficulty)
    extreme: 64   // ~8x8 grid
  };

  /**
   * Calculate grid rows (R) and columns (C) matching aspect ratio
   */
  static calculateGridDimensions(aspectRatio, difficulty = 'normal') {
    const targetCount = this.DIFFICULTY_PIECE_COUNTS[difficulty] || 25;
    
    let rows = Math.round(Math.sqrt(targetCount / aspectRatio));
    rows = Math.max(2, rows);
    let cols = Math.round(targetCount / rows);
    cols = Math.max(2, cols);

    return { rows, cols, totalPieces: rows * cols };
  }

  /**
   * Calculate centered board area inside viewport with responsive padding
   */
  static calculateBoardLayout(imageWidth, imageHeight, viewportWidth, viewportHeight, customPadding) {
    const padding = customPadding !== undefined ? customPadding : (viewportWidth < 640 ? 12 : 24);
    const imgAspect = imageWidth / imageHeight;

    const topOffset = viewportWidth < 640 ? 92 : 104; // Height occupied by top HUD bar + undo/redo bar
    
    const availWidth = Math.max(160, viewportWidth - padding * 2);
    // Always reserve topOffset so the board never overlaps the top HUD or undo/redo bar
    const availHeight = Math.max(160, viewportHeight - padding * 2 - topOffset);

    const boardWidth = imgAspect >= (availWidth / availHeight)
      ? availWidth
      : availHeight * imgAspect;
    const boardHeight = imgAspect >= (availWidth / availHeight)
      ? availWidth / imgAspect
      : availHeight;

    const boardX = Math.round((viewportWidth - boardWidth) / 2);
    
    // Center the board vertically in the remaining space below the top HUD offset
    const remainingHeight = viewportHeight - topOffset;
    const boardY = Math.round(topOffset + (remainingHeight - boardHeight) / 2);

    return {
      x: boardX,
      y: boardY,
      width: Math.round(boardWidth),
      height: Math.round(boardHeight),
      aspectRatio: imgAspect
    };
  }
}

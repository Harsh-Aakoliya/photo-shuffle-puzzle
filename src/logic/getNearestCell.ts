/**
 * Given a dragged tile center (x, y) and the size of each grid cell,
 * compute the nearest grid row and column.
 */
export function getNearestCell(x: number, y: number, cellSize: number): { row: number; col: number } {
  if (cellSize <= 0) {
    throw new Error('cellSize must be positive');
  }

  const col = Math.max(0, Math.round(x / cellSize));
  const row = Math.max(0, Math.round(y / cellSize));

  return { row, col };
}


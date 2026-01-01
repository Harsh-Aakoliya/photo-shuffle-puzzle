import { GridSize, Tile } from '../types/puzzle';

export function createTiles(imageWidth: number, imageHeight: number, gridSize: GridSize): Tile[] {
  if (imageWidth <= 0 || imageHeight <= 0) {
    throw new Error('Image dimensions must be positive numbers.');
  }

  const tileWidth = imageWidth / gridSize;
  const tileHeight = imageHeight / gridSize;

  const tiles: Tile[] = [];

  for (let row = 0; row < gridSize; row += 1) {
    for (let col = 0; col < gridSize; col += 1) {
      const correctIndex = row * gridSize + col;
      tiles.push({
        id: `${correctIndex}`,
        correctIndex,
        currentIndex: correctIndex,
        row,
        col,
        cropX: col * tileWidth,
        cropY: row * tileHeight,
      });
    }
  }

  return tiles;
}


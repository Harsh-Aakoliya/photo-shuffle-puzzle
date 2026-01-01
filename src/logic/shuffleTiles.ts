import { Tile } from '../types/puzzle';

export function shuffleTiles(tiles: Tile[]): Tile[] {
  const shuffled = tiles.map((tile) => ({ ...tile }));

  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = {
      ...shuffled[j],
      currentIndex: i,
    };
    shuffled[j] = {
      ...temp,
      currentIndex: j,
    };
  }

  return shuffled;
}


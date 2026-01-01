import { Tile } from '../types/puzzle';

export function isSolved(tiles: Tile[]): boolean {
  for (let i = 0; i < tiles.length; i += 1) {
    if (tiles[i].currentIndex !== tiles[i].correctIndex) {
      return false;
    }
  }
  return true;
}


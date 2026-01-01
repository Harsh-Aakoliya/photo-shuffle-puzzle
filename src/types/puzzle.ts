export type Tile = {
  id: string;
  correctIndex: number;
  currentIndex: number;
  row: number;
  col: number;
  cropX: number;
  cropY: number;
};

export type GridSize = 3 | 4 | 5;

export type PuzzleImage = {
  uri: string;
  width?: number;
  height?: number;
};


import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createTiles } from '../logic/createTiles';
import { isSolved } from '../logic/winCheck';
import { shuffleTiles } from '../logic/shuffleTiles';
import type { GridSize, Tile } from '../types/puzzle';

const log = (...args: unknown[]) => console.log('[PUZZLE]', ...args);

type UsePuzzleArgs = {
  imageWidth: number;
  imageHeight: number;
  gridSize: GridSize;
};

export function usePuzzle({ imageWidth, imageHeight, gridSize }: UsePuzzleArgs) {
  const [tiles, setTiles] = useState<Tile[]>([]);
  const [moves, setMoves] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const baseTiles = useMemo(() => createTiles(imageWidth, imageHeight, gridSize), [
    imageWidth,
    imageHeight,
    gridSize,
  ]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    log('timer:stop');
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    log('timer:start');
    setStartTime(Date.now());
    timerRef.current = setInterval(() => {
      setElapsedMs((prev) => prev + 1000);
    }, 1000);
  }, [stopTimer]);

  const resetPuzzle = useCallback(() => {
    const shuffled = shuffleTiles(baseTiles);
    log('puzzle:reset', { gridSize, count: shuffled.length });
    setTiles(shuffled);
    setMoves(0);
    setIsComplete(false);
    setElapsedMs(0);
    startTimer();
  }, [baseTiles, startTimer]);

  const swapTiles = useCallback(
    (fromIndex: number, toIndex: number) => {
      log('swap:request', { fromIndex, toIndex });
      setTiles((prev) => {
        if (fromIndex === toIndex) return prev;
        const fromTile = prev.find((t) => t.currentIndex === fromIndex);
        const toTile = prev.find((t) => t.currentIndex === toIndex);
        if (!fromTile || !toTile) {
          log('swap:missing-tile', { fromIndex, toIndex });
          return prev;
        }

        const next = prev.map((tile) => {
          if (tile.id === fromTile.id) {
            return { ...tile, currentIndex: toIndex };
          }
          if (tile.id === toTile.id) {
            return { ...tile, currentIndex: fromIndex };
          }
          return tile;
        });

        const solved = isSolved(next);
        setMoves((m) => m + 1);
        setIsComplete(solved);
        if (solved) {
          stopTimer();
        }

        log('swap:applied', { fromIndex, toIndex, solved });
        return next;
      });
    },
    [stopTimer],
  );

  useEffect(() => {
    log('puzzle:init');
    resetPuzzle();
    return stopTimer;
  }, [resetPuzzle, stopTimer]);

  const elapsedSeconds = Math.floor(elapsedMs / 1000);

  return {
    tiles,
    moves,
    isComplete,
    elapsedMs,
    elapsedSeconds,
    swapTiles,
    resetPuzzle,
  };
}


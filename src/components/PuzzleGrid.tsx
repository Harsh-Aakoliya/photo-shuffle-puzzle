import React, { useMemo, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View } from 'react-native';
import type { GridSize, Tile } from '../types/puzzle';
import TileView from './Tile';

type Props = {
  tiles: Tile[];
  gridSize: GridSize;
  imageUri: string;
  onSwap: (fromIndex: number, toIndex: number) => void;
};

const PuzzleGrid: React.FC<Props> = ({ tiles, gridSize, imageUri, onSwap }) => {
  const [size, setSize] = useState(0);
  const cellSize = useMemo(() => (size > 0 ? size / gridSize : 0), [size, gridSize]);
  const orderedTiles = useMemo(
    () => [...tiles].sort((a, b) => a.currentIndex - b.currentIndex),
    [tiles],
  );

  const handleLayout = (e: LayoutChangeEvent) => {
    const nextSize = Math.min(
      e.nativeEvent.layout.width,
      e.nativeEvent.layout.height || e.nativeEvent.layout.width,
    );
    setSize(nextSize);
  };

  return (
    <View style={styles.wrapper} onLayout={handleLayout}>
      {cellSize > 0 &&
        orderedTiles.map((tile) => (
          <TileView
            key={tile.id}
            tile={tile}
            gridSize={gridSize}
            containerSize={size}
            imageUri={imageUri}
            onSwap={onSwap}
          />
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    aspectRatio: 1,
    position: 'relative',
  },
});

export default PuzzleGrid;


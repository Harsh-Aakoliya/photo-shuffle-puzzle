import React, { useMemo } from 'react';
import { Image, StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import type { GridSize, Tile as TileType } from '../types/puzzle';

type Props = {
  tile: TileType;
  gridSize: GridSize;
  containerSize: number;
  imageUri: string;
  onSwap: (fromIndex: number, toIndex: number) => void;
};

/**
 * Draggable tile that snaps to the nearest cell and notifies onSwap when dropped over another slot.
 */

const Tile: React.FC<Props> = ({ tile, gridSize, containerSize, imageUri, onSwap }) => {
  const cellSize = useMemo(
    () => (containerSize > 0 ? containerSize / gridSize : 0),
    [containerSize, gridSize],
  );

  const baseCol = tile.currentIndex % gridSize;
  const baseRow = Math.floor(tile.currentIndex / gridSize);
  const baseLeft = baseCol * cellSize;
  const baseTop = baseRow * cellSize;

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const gesture = Gesture.Pan()
    .activateAfterLongPress(120)
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      if (cellSize <= 0) {
        translateX.value = withTiming(0);
        translateY.value = withTiming(0);
        return;
      }

      const absoluteX = baseLeft + translateX.value;
      const absoluteY = baseTop + translateY.value;

      const targetCol = Math.max(0, Math.min(gridSize - 1, Math.round(absoluteX / cellSize)));
      const targetRow = Math.max(0, Math.min(gridSize - 1, Math.round(absoluteY / cellSize)));
      const targetIndex = targetRow * gridSize + targetCol;

      translateX.value = withTiming(0);
      translateY.value = withTiming(0);

      if (targetIndex !== tile.currentIndex) {
        runOnJS(onSwap)(tile.currentIndex, targetIndex);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    width: cellSize,
    height: cellSize,
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
    zIndex: translateX.value !== 0 || translateY.value !== 0 ? 10 : 1,
  }));

  if (cellSize <= 0) {
    return null;
  }

  return (
    <Animated.View style={[styles.tile, { left: baseLeft, top: baseTop }, animatedStyle]}>
      <GestureDetector gesture={gesture}>
        <Animated.View style={styles.cropContainer}>
          <Image
            source={{ uri: imageUri }}
            style={{
              position: 'absolute',
              width: containerSize,
              height: containerSize,
              left: -tile.cropX,
              top: -tile.cropY,
            }}
            resizeMode="cover"
          />
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  tile: {
    position: 'absolute',
    overflow: 'hidden',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#e5e7eb',
    backgroundColor: '#d1d5db',
  },
  cropContainer: {
    flex: 1,
  },
});

export default Tile;


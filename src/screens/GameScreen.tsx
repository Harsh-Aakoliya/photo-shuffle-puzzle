import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  imageUri: string;
  gridSize: number;
  onExit: () => void;
};

const GameScreen: React.FC<Props> = ({ imageUri, gridSize, onExit }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Shuffle Puzzle</Text>
        <Text style={styles.meta}>
          Grid: {gridSize} x {gridSize}
        </Text>
      </View>

      <ImageBackground source={{ uri: imageUri }} style={styles.placeholder} imageStyle={styles.image}>
        <Text style={styles.placeholderText}>Puzzle grid coming next</Text>
      </ImageBackground>

      <TouchableOpacity style={[styles.button, styles.exitButton]} onPress={onExit}>
        <Text style={[styles.buttonText, styles.exitButtonText]}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  header: {
    gap: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  meta: {
    fontSize: 14,
    color: '#4b5563',
  },
  placeholder: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    opacity: 0.8,
  },
  placeholderText: {
    color: '#ffffff',
    fontWeight: '700',
    backgroundColor: '#111827cc',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
  },
  exitButton: {
    backgroundColor: '#111827',
  },
  buttonText: {
    color: '#111827',
    fontWeight: '700',
  },
  exitButtonText: {
    color: '#ffffff',
  },
});

export default GameScreen;


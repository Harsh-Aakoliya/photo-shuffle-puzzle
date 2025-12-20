import React, { useMemo, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  onStartGame: (imageUri: string, gridSize: number) => void;
  initialImage: string;
  initialGridSize: number;
};

const gridSizes = [3, 4, 5] as const;

const sampleImages: { label: string; uri: string }[] = [
  {
    label: 'Sample 1',
    uri: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Sample 2',
    uri: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1200&q=80',
  },
];

const HomeScreen: React.FC<Props> = ({ onStartGame, initialImage, initialGridSize }) => {
  const [selectedImage, setSelectedImage] = useState<string>(initialImage);
  const [selectedGrid, setSelectedGrid] = useState<number>(initialGridSize);

  const previewImage = useMemo(
    () => sampleImages.find((item) => item.uri === selectedImage) ?? sampleImages[0],
    [selectedImage],
  );

  const handleStart = () => {
    onStartGame(selectedImage, selectedGrid);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Photo Shuffle Puzzle</Text>
      <Text style={styles.subtitle}>Choose an image and grid size to begin</Text>

      <View style={styles.previewWrapper}>
        <Image source={{ uri: previewImage.uri }} style={styles.preview} resizeMode="cover" />
        <Text style={styles.previewLabel}>{previewImage.label}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Image</Text>
        <View style={styles.row}>
          {sampleImages.map((item) => (
            <TouchableOpacity
              key={item.uri}
              style={[styles.button, selectedImage === item.uri && styles.buttonActive]}
              onPress={() => setSelectedImage(item.uri)}
            >
              <Text
                style={[
                  styles.buttonText,
                  selectedImage === item.uri && styles.buttonTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Grid size</Text>
        <View style={styles.row}>
          {gridSizes.map((size) => (
            <TouchableOpacity
              key={size}
              style={[styles.button, selectedGrid === size && styles.buttonActive]}
              onPress={() => setSelectedGrid(size)}
            >
              <Text
                style={[
                  styles.buttonText,
                  selectedGrid === size && styles.buttonTextActive,
                ]}
              >
                {size} x {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={[styles.button, styles.startButton]} onPress={handleStart}>
        <Text style={[styles.buttonText, styles.startButtonText]}>Start Game</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 32,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#4b5563',
  },
  previewWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
  },
  preview: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
  },
  previewLabel: {
    marginTop: 8,
    color: '#111827',
    fontWeight: '600',
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
  },
  buttonActive: {
    backgroundColor: '#111827',
  },
  buttonText: {
    color: '#111827',
    fontWeight: '600',
  },
  buttonTextActive: {
    color: '#ffffff',
  },
  startButton: {
    marginTop: 'auto',
    backgroundColor: '#2563eb',
  },
  startButtonText: {
    color: '#ffffff',
  },
});

export default HomeScreen;


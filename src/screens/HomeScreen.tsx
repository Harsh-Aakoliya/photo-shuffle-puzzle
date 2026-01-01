import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import type { GridSize } from '../types/puzzle';

type Props = {
  onStartGame: (imageUri: string, gridSize: GridSize) => void;
  initialImage: string;
  initialGridSize: GridSize;
};

const gridSizes = [3, 4, 5] as const;

const sampleImages: { label: string; uri: string }[] = [
  {
    label: 'Sunset',
    uri: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Mountains',
    uri: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80&ixid=mountains',
  },
  {
    label: 'City',
    uri: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80&ixid=city',
  },
  {
    label: 'Forest',
    uri: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1200&q=80&ixid=forest',
  },
];

const HomeScreen: React.FC<Props> = ({ onStartGame, initialImage, initialGridSize }) => {
  const [selectedGrid, setSelectedGrid] = useState<GridSize>(initialGridSize);
  const [selectedImage, setSelectedImage] = useState<string>(initialImage);

  const handleStart = () => {
    onStartGame(selectedImage, selectedGrid);
  };

  const handlePickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== 'granted') {
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: false,
    });
    if (!result.canceled && result.assets?.length) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Photo Shuffle Puzzle</Text>
      <View style={styles.carouselWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carousel}>
          {sampleImages.map((item) => (
            <TouchableOpacity
              key={item.uri}
              style={[
                styles.card,
                selectedImage === item.uri && styles.cardActive,
              ]}
              onPress={() => setSelectedImage(item.uri)}
            >
              <Image source={{ uri: item.uri }} style={styles.cardImage} resizeMode="cover" />
              <Text style={styles.cardLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.previewWrapper}>
        <Image source={{ uri: selectedImage }} style={styles.preview} resizeMode="cover" />
        <Text style={styles.previewLabel}>Selected</Text>
      </View>

      <TouchableOpacity style={[styles.button, styles.uploadButton]} onPress={handlePickImage}>
        <Text style={[styles.buttonText, styles.uploadText]}>Upload from device</Text>
      </TouchableOpacity>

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
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  carouselWrapper: {
    marginTop: 8,
  },
  carousel: {
    gap: 12,
    paddingVertical: 4,
  },
  previewWrapper: {
    marginTop: 12,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#e5e7eb',
  },
  preview: {
    width: '100%',
    aspectRatio: 1,
  },
  previewLabel: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: '#111827cc',
    color: '#ffffff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    fontWeight: '700',
  },
  card: {
    width: 140,
    height: 120,
    borderRadius: 12,
    backgroundColor: '#e5e7eb',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardActive: {
    borderColor: '#2563eb',
  },
  cardImage: {
    width: '100%',
    height: 90,
  },
  cardLabel: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    color: '#111827',
    fontWeight: '600',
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
  uploadButton: {
    backgroundColor: '#111827',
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
  uploadText: {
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


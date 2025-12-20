import React, { useCallback, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import GameScreen from '../screens/GameScreen';
import HomeScreen from '../screens/HomeScreen';

type Screen = 'home' | 'game';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=1200&q=80';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedImage, setSelectedImage] = useState<string>(DEFAULT_IMAGE);
  const [gridSize, setGridSize] = useState<number>(3);

  const handleStartGame = useCallback((imageUri: string, size: number) => {
    setSelectedImage(imageUri);
    setGridSize(size);
    setScreen('game');
  }, []);

  const handleExitGame = useCallback(() => {
    setScreen('home');
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      {screen === 'home' ? (
        <HomeScreen
          onStartGame={handleStartGame}
          initialImage={selectedImage}
          initialGridSize={gridSize}
        />
      ) : (
        <GameScreen imageUri={selectedImage} gridSize={gridSize} onExit={handleExitGame} />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f5',
  },
});

export default App;


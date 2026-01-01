import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PuzzleGrid from '../components/PuzzleGrid';
import { usePuzzle } from '../hooks/usePuzzle';
import type { GridSize } from '../types/puzzle';

import mobileAds, {
  BannerAd,
  BannerAdSize,
  TestIds,
  RewardedAd,
  RewardedAdEventType,
  AdEventType, // ✅ Import AdEventType for CLOSED and ERROR
} from 'react-native-google-mobile-ads';

import { showInterstitial } from '../services/ads';

/* -------- INIT ADS ONCE -------- */
mobileAds()
  .initialize()
  .then(() => console.log('✅ AdMob initialized'));

/* -------- TEST IDS -------- */
export const BANNER_AD_UNIT_ID = TestIds.BANNER;
export const INTERSTITIAL_AD_UNIT_ID = TestIds.INTERSTITIAL;
export const REWARDED_AD_UNIT_ID = TestIds.REWARDED;

type Props = {
  imageUri: string;
  gridSize: GridSize;
  onExit: () => void;
};

const GameScreen: React.FC<Props> = ({ imageUri, gridSize, onExit }) => {
  const [boardSize, setBoardSize] = useState(0);
  const [rewardedAdLoaded, setRewardedAdLoaded] = useState(false);
  const rewardedAdRef = useRef<RewardedAd | null>(null);

  const {
    tiles,
    moves,
    elapsedSeconds,
    isComplete,
    swapTiles,
    resetPuzzle,
  } = usePuzzle({
    imageWidth: boardSize || 1,
    imageHeight: boardSize || 1,
    gridSize,
  });

  // Preload rewarded ad on mount
  useEffect(() => {
    console.log('🎬 Preloading rewarded ad...');
    
    const rewarded = RewardedAd.createForAdRequest(REWARDED_AD_UNIT_ID, {
      requestNonPersonalizedAdsOnly: true,
    });
    
    rewardedAdRef.current = rewarded;

    const unsubscribeLoaded = rewarded.addAdEventListener(
      RewardedAdEventType.LOADED,
      () => {
        console.log('✅ Rewarded ad preloaded successfully');
        setRewardedAdLoaded(true);
      }
    );

    // ✅ Use AdEventType.ERROR instead of RewardedAdEventType.ERROR
    const unsubscribeError = rewarded.addAdEventListener(
      AdEventType.ERROR,
      (error: any) => {
        console.error('❌ Rewarded ad preload error:', error);
        setRewardedAdLoaded(false);
      }
    );

    rewarded.load();

    return () => {
      unsubscribeLoaded();
      unsubscribeError();
    };
  }, []);

  const timerLabel = useMemo(() => {
    const mins = Math.floor(elapsedSeconds / 60)
      .toString()
      .padStart(2, '0');
    const secs = (elapsedSeconds % 60)
      .toString()
      .padStart(2, '0');
    return `${mins}:${secs}`;
  }, [elapsedSeconds]);

  const handleLayout = useCallback((e: any) => {
    const size = Math.min(
      e.nativeEvent.layout.width,
      e.nativeEvent.layout.height
    );
    setBoardSize(size);
  }, []);

  const handleSwap = useCallback(
    (fromIndex: number, toIndex: number) => {
      swapTiles(fromIndex, toIndex);
    },
    [swapTiles]
  );

  const handlePlayAgain = async () => {
    console.log('🎮 Play Again clicked - showing interstitial...');
    try {
      await showInterstitial(INTERSTITIAL_AD_UNIT_ID);
      console.log('✅ Interstitial completed');
    } catch (e) {
      console.warn('⚠️ Interstitial failed:', e);
    }
    resetPuzzle();
    
    // Reload rewarded ad for next completion
    if (rewardedAdRef.current) {
      console.log('🔄 Reloading rewarded ad...');
      setRewardedAdLoaded(false);
      rewardedAdRef.current.load();
    }
  };

  const handleExitFromModal = () => {
    console.log('🚪 Exit clicked from modal');
    
    if (rewardedAdLoaded && rewardedAdRef.current) {
      console.log('✅ Rewarded ad is loaded, showing...');
      
      const rewarded = rewardedAdRef.current;

      const unsubscribeEarned = rewarded.addAdEventListener(
        RewardedAdEventType.EARNED_REWARD,
        (reward: any) => {
          console.log('🎁 Reward earned:', reward);
          // You can handle the reward here, e.g., give user coins
        }
      );

      // ✅ Use AdEventType.CLOSED instead of RewardedAdEventType.CLOSED
      const unsubscribeClosed = rewarded.addAdEventListener(
        AdEventType.CLOSED,
        () => {
          console.log('✅ Rewarded ad closed');
          unsubscribeEarned();
          unsubscribeClosed();
          onExit();
        }
      );

      try {
        rewarded.show();
        console.log('✅ Rewarded ad.show() called');
      } catch (err) {
        console.error('❌ Error showing rewarded ad:', err);
        unsubscribeEarned();
        unsubscribeClosed();
        onExit();
      }
    } else {
      console.warn('⚠️ Rewarded ad not loaded, skipping ad');
      onExit();
    }
  };

  const handleExitButton = () => {
    console.log('🚪 Exit button clicked - no ad');
    onExit();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* -------- BANNER -------- */}
      <View style={{ alignItems: 'center' }}>
        <BannerAd
          unitId={BANNER_AD_UNIT_ID}
          size={BannerAdSize.BANNER}
          requestOptions={{ requestNonPersonalizedAdsOnly: true }}
        />
      </View>

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Shuffle Puzzle</Text>
          <Text style={styles.meta}>
            Grid: {gridSize} x {gridSize}
          </Text>
        </View>

        <View style={styles.stats}>
          <Text style={styles.statLabel}>Time</Text>
          <Text style={styles.statValue}>{timerLabel}</Text>
        </View>

        <View style={styles.stats}>
          <Text style={styles.statLabel}>Moves</Text>
          <Text style={styles.statValue}>{moves}</Text>
        </View>
      </View>

      <View style={styles.boardArea}>
        <View style={styles.boardWrapper} onLayout={handleLayout}>
          {boardSize > 0 && (
            <PuzzleGrid
              tiles={tiles}
              gridSize={gridSize}
              imageUri={imageUri}
              onSwap={handleSwap}
            />
          )}
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, styles.secondary]}
          onPress={resetPuzzle}
        >
          <Text style={[styles.buttonText, styles.secondaryText]}>
            Shuffle
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.exitButton]}
          onPress={handleExitButton}
        >
          <Text style={styles.buttonText}>Exit</Text>
        </TouchableOpacity>
      </View>

      {/* -------- COMPLETE MODAL -------- */}
      <Modal visible={true} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>You solved it 🎉</Text>
            <Text style={styles.modalText}>Time: {timerLabel}</Text>
            <Text style={styles.modalText}>Moves: {moves}</Text>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.button, styles.secondary]}
                onPress={handlePlayAgain}
              >
                <Text style={[styles.buttonText, styles.secondaryText]}>
                  Play Again
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.exitButton]}
                onPress={handleExitFromModal}
              >
                <Text style={styles.buttonText}>Exit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default GameScreen;

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 12 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 22, fontWeight: '700' },
  meta: { fontSize: 14, color: '#6b7280' },
  stats: { alignItems: 'flex-end' },
  statLabel: { fontSize: 12, color: '#6b7280' },
  statValue: { fontSize: 16, fontWeight: '700' },
  boardArea: { flex: 1, justifyContent: 'center' },
  boardWrapper: {
    aspectRatio: 1,
    borderRadius: 14,
    backgroundColor: '#e5e7eb',
    padding: 8,
  },
  actions: { flexDirection: 'row', gap: 10 },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#2563eb',
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
  secondary: { backgroundColor: '#e5e7eb' },
  secondaryText: { color: '#111827' },
  exitButton: { backgroundColor: '#111827' },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    gap: 10,
  },
  modalTitle: { fontSize: 20, fontWeight: '800' },
  modalText: { fontSize: 14, color: '#4b5563' },
  modalActions: { flexDirection: 'row', gap: 10, marginTop: 10 },
});
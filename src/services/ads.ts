// services/ads.ts
type AdModule = any;

let adsModule: AdModule | null = null;

const ensureModule = () => {
  if (adsModule) return adsModule;
  try {
    adsModule = require('react-native-google-mobile-ads');
  } catch (err) {
    console.warn('Ads SDK not available. Ad calls will be no-ops.');
    adsModule = null;
  }
  return adsModule;
};

/* ---------------- INTERSTITIAL ---------------- */

export async function showInterstitial(adUnitId: string) {
  const mod = ensureModule();
  if (!mod) return;

  const { InterstitialAd, AdEventType, TestIds } = mod;

  const ad = InterstitialAd.createForAdRequest(
    adUnitId || TestIds.INTERSTITIAL
  );

  return new Promise<void>((resolve, reject) => {
    const unsubscribeLoaded = ad.addAdEventListener(
      AdEventType.LOADED,
      () => {
        console.log('✅ Interstitial ad loaded');
        ad.show();
      }
    );

    const unsubscribeClosed = ad.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        console.log('✅ Interstitial ad closed');
        unsubscribeLoaded();
        unsubscribeClosed();
        unsubscribeError();
        resolve();
      }
    );

    const unsubscribeError = ad.addAdEventListener(
      AdEventType.ERROR,
      (error: any) => {
        console.error('❌ Interstitial ad error:', error);
        unsubscribeLoaded();
        unsubscribeClosed();
        unsubscribeError();
        reject(error);
      }
    );

    ad.load();
  });
}

/* ---------------- REWARDED ---------------- */

export async function showRewarded(adUnitId: string) {
  const mod = ensureModule();
  if (!mod) return;

  const { RewardedAd, RewardedAdEventType, AdEventType, TestIds } = mod;
  
  console.log('🎬 Loading rewarded ad:', adUnitId);

  const ad = RewardedAd.createForAdRequest(
    adUnitId || TestIds.REWARDED,
    {
      requestNonPersonalizedAdsOnly: true,
    }
  );

  return new Promise<void>((resolve, reject) => {
    const unsubscribeLoaded = ad.addAdEventListener(
      RewardedAdEventType.LOADED,
      () => {
        console.log('✅ Rewarded ad loaded');
        ad.show();
      }
    );

    const unsubscribeEarned = ad.addAdEventListener(
      RewardedAdEventType.EARNED_REWARD,
      (reward: any) => {
        console.log('🎁 Reward earned:', reward);
      }
    );

    // ✅ Use AdEventType.CLOSED for rewarded ads
    const unsubscribeClosed = ad.addAdEventListener(
      AdEventType.CLOSED,
      () => {
        console.log('✅ Rewarded ad closed');
        unsubscribeLoaded();
        unsubscribeEarned();
        unsubscribeClosed();
        unsubscribeError();
        resolve();
      }
    );

    // ✅ Use AdEventType.ERROR for rewarded ads
    const unsubscribeError = ad.addAdEventListener(
      AdEventType.ERROR,
      (error: any) => {
        console.error('❌ Rewarded ad error:', error);
        unsubscribeLoaded();
        unsubscribeEarned();
        unsubscribeClosed();
        unsubscribeError();
        reject(error);
      }
    );

    ad.load();
  });
}
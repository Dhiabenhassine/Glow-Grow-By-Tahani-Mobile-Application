import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra ?? {};

// Same API as the website (app.json -> expo.extra.apiBaseUrl).
// For local testing, start Metro with EXPO_PUBLIC_API_BASE_URL=http://10.0.2.2:4000/api (Android emulator).
export const API_BASE =
  process.env.EXPO_PUBLIC_API_BASE_URL || extra.apiBaseUrl || 'https://api.glowgrowbytahani.com/api';

// Website, used for the reset-password link and a few "open our website" links.
export const WEBSITE_URL = extra.websiteUrl ?? 'https://glowgrowbytahani.com';

// Apple Pay inside the app (iPhone): the Apple merchant ID registered with Moyasar,
// e.g. merchant.com.glowgrowbytahani. Empty = Apple Pay hidden, card / mada only.
// Set in app.json -> expo.extra.applePayMerchantId (plugins/withMoyasar.js adds the iOS entitlement).
export const APPLE_PAY_MERCHANT_ID = extra.applePayMerchantId || '';

export const CONTACT = {
  email: 'GlowGrowByTahani@gmail.com',
  phone: '+966531379771',
  phoneDisplay: '+966 53 137 9771',
  whatsapp: '966531379771',
  city: 'Riyadh, Saudi Arabia',
  instagram: 'https://www.instagram.com/coach.tahani/',
  facebook: 'https://www.facebook.com/tahani.kh.77',
};

export const COMMERCIAL_REGISTRATION = '7042490933';

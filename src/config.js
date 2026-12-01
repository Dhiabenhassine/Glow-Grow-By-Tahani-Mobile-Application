import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra ?? {};

// Same API as the website (app.json -> expo.extra.apiBaseUrl).
export const API_BASE = extra.apiBaseUrl ?? 'https://api.glowgrowbytahani.com/api';

// Website, used for checkout pages (see lib/checkout.js) and the reset-password link.
export const WEBSITE_URL = extra.websiteUrl ?? 'https://glowgrowbytahani.com';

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

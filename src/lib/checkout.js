import * as WebBrowser from 'expo-web-browser';
import { WEBSITE_URL } from '../config';

/*
 * Purchases happen on the website for now.
 *
 * Apple (App Store guideline 3.1.1) and Google Play require their own in-app billing for
 * digital content bought inside an app (course packs, subscriptions). Selling through PayPal
 * inside the app is likely to be rejected, so the app opens the website checkout instead.
 * Before publishing, decide between: in-app purchases (Apple/Google billing), or keeping
 * purchases on the website only (and following each store's rules about linking to it).
 */
export function openPackCheckout(categoryId, packId) {
  return WebBrowser.openBrowserAsync(`${WEBSITE_URL}/Categories/Category/${categoryId}/Pack/${packId}`);
}

export function openHealthyCheckout(packageId) {
  return WebBrowser.openBrowserAsync(`${WEBSITE_URL}/Healthy/Healthy-Pricing/${packageId ?? ''}`);
}

export function openWebsite(path = '') {
  return WebBrowser.openBrowserAsync(`${WEBSITE_URL}${path}`);
}

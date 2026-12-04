import * as WebBrowser from 'expo-web-browser';
import { router } from 'expo-router';
import { WEBSITE_URL } from '../config';
import { api } from './api';

/*
 * Purchases are paid inside the app with Moyasar (same gateway and same server checks as the website):
 *   1. POST /courses/{packs|healthy}/pay        -> the server saves a pending purchase and returns `checkout`
 *   2. Moyasar's form (react-native-moyasar-sdk) charges the card / Apple Pay, 3-D Secure included
 *   3. POST /courses/{packs|healthy}/pay/capture -> the server asks Moyasar about the payment and, only if it
 *      is paid for this purchase, amount and currency, turns the subscription on.
 * The screen is src/app/checkout.js.
 *
 * Store rules: Apple (App Store guideline 3.1.1) and Google Play normally require their own in-app billing
 * for digital content used inside the app (course packs, subscriptions). Check this before publishing.
 */

/** Opens the in-app payment screen for a course pack. */
export function openPackCheckout(packId, title) {
  router.push({ pathname: '/checkout', params: { kind: 'pack', id: String(packId), title: title ?? '' } });
}

/** Opens the in-app payment screen for a healthy package. */
export function openHealthyCheckout(packageId, title) {
  router.push({ pathname: '/checkout', params: { kind: 'healthy', id: String(packageId ?? ''), title: title ?? '' } });
}

/** Step 1: create the pending purchase. Returns { purchaseId, checkout }. */
export function createPurchase(kind, id, plan) {
  if (kind === 'healthy') {
    return api('/courses/healthy/pay', { method: 'POST', auth: true, body: { packageId: id, plan } });
  }
  return api('/courses/packs/pay', { method: 'POST', auth: true, body: { packId: id, planLabel: plan } });
}

/** Step 3: the server checks the Moyasar payment and activates the subscription. */
export function capturePayment(kind, purchaseId, paymentId) {
  const path = kind === 'healthy' ? '/courses/healthy/pay/capture' : '/courses/packs/pay/capture';
  return api(path, { method: 'POST', auth: true, body: { purchaseId, paymentId }, timeoutMs: 30000 });
}

export function openWebsite(path = '') {
  return WebBrowser.openBrowserAsync(`${WEBSITE_URL}${path}`);
}

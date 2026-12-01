import { API_BASE } from '../config';
import { translate } from '../i18n';

let authToken = null;
let onUnauthorized = null;

/** Called by AuthContext so every request carries the logged-in user's token. */
export function setAuthToken(token) {
  authToken = token;
}

/** Called by AuthContext: a 401 on an authenticated request logs the user out. */
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

/**
 * fetch wrapper: JSON in/out, Bearer token, readable errors.
 * The backend accepts the JWT as `Authorization: Bearer <token>` (see backend middleware/auth.js).
 */
export async function api(path, { method = 'GET', body, auth = false, timeoutMs = 20000 } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch {
    throw new ApiError(translate('No internet connection. Please try again.'), 0);
  } finally {
    clearTimeout(timer);
  }

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!res.ok) {
    if (res.status === 401 && auth && onUnauthorized) onUnauthorized();
    // express-validator returns { errors: [{ msg }] }, other routes { error } or { message }
    const message =
      data?.error ||
      data?.message ||
      (Array.isArray(data?.errors) && data.errors[0]?.msg) ||
      translate('Something went wrong. Please try again later.');
    throw new ApiError(message, res.status, data);
  }
  return data;
}

/** An amount in Saudi riyals, e.g. 75 -> "75 SAR", 74.96 -> "74.96 SAR" (Arabic: "75 ر.س"). */
export function formatSar(riyals) {
  if (riyals == null || Number.isNaN(Number(riyals))) return '';
  const value = Math.round(Number(riyals) * 100) / 100;
  return `${value % 1 === 0 ? value.toFixed(0) : value.toFixed(2)} ${translate('SAR')}`;
}

/** Pack prices are stored in halalas (1 SAR = 100 halalas), like on the website. */
export function formatPrice(halalas) {
  if (halalas == null || Number.isNaN(Number(halalas))) return '';
  return formatSar(Number(halalas) / 100);
}

/** A pack plan's price after any promotion (the backend computes it, like on the website). */
export function planPrices(plan) {
  const final = plan?.discounted_price_cents ?? plan?.price_cents_final ?? plan?.price_cents ?? 0;
  const original = plan?.original_price_cents ?? plan?.price_cents_original ?? plan?.price_cents ?? final;
  return { final, original, discounted: original > final };
}

/** Arrays from the API come in a few shapes: [..], { packages: [..] }, { data: [..] } */
export function asList(data, key) {
  if (Array.isArray(data)) return data;
  if (data && key && Array.isArray(data[key])) return data[key];
  if (data && Array.isArray(data.data)) return data.data;
  return [];
}

export const idOf = (x) => x?.id ?? x?._id;

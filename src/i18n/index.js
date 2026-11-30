import { translations as web } from './web';
import { appTranslations as app } from './app';

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', rtl: false },
  { code: 'fr', label: 'Français', short: 'FR', rtl: false },
  { code: 'ar', label: 'العربية', short: 'ع', rtl: true },
];
export const SUPPORTED = LANGUAGES.map((l) => l.code);

// App-only strings override/extend the website ones.
const dictionaries = {
  en: {},
  fr: { ...(web.fr || {}), ...(app.fr || {}) },
  ar: { ...(web.ar || {}), ...(app.ar || {}) },
};

let current = 'en';

export function setCurrentLanguage(code) {
  if (SUPPORTED.includes(code)) current = code;
}

export function lookup(language, key) {
  if (!key) return '';
  return dictionaries[language]?.[key] ?? key; // English: the key is the text
}

/** Non-hook translation, for code outside components (API errors, alerts). */
export const translate = (key) => lookup(current, key);

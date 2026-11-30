import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { LANGUAGES, SUPPORTED, lookup, setCurrentLanguage } from '../i18n';

const STORAGE_KEY = 'app_language';
const LanguageContext = createContext(null);

function deviceLanguage() {
  try {
    const code = getLocales()?.[0]?.languageCode;
    return SUPPORTED.includes(code) ? code : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(deviceLanguage);
  const [ready, setReady] = useState(false);

  // Restore the language chosen last time (falls back to the phone's language).
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (SUPPORTED.includes(stored)) setLanguageState(stored);
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    setCurrentLanguage(language);
  }, [language]);

  const setLanguage = useCallback((code) => {
    if (!SUPPORTED.includes(code)) return;
    setCurrentLanguage(code);
    setLanguageState(code);
    AsyncStorage.setItem(STORAGE_KEY, code).catch(() => {});
  }, []);

  const value = useMemo(() => {
    const isRtl = LANGUAGES.find((l) => l.code === language)?.rtl ?? false;
    return {
      language,
      setLanguage,
      languages: LANGUAGES,
      ready,
      isRtl,
      t: (key) => lookup(language, key),
      // Layout helpers: the app mirrors itself for Arabic (system RTL is disabled in app.json
      // so switching language is instant, without restarting the app).
      dir: {
        row: isRtl ? 'row-reverse' : 'row',
        textAlign: isRtl ? 'right' : 'left',
        writingDirection: isRtl ? 'rtl' : 'ltr',
        alignStart: isRtl ? 'flex-end' : 'flex-start',
        chevron: isRtl ? 'chevron-back' : 'chevron-forward',
        start: isRtl ? 'right' : 'left',
        end: isRtl ? 'left' : 'right',
      },
    };
  }, [language, ready, setLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}

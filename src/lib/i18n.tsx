import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Locale = 'es' | 'en';

export interface SupportedLocaleMeta {
  id: Locale;
  code: string;
  nativeName: string;
  regionLabel: string;
}

export const SUPPORTED_LOCALES: ReadonlyArray<SupportedLocaleMeta> = [
  { id: 'es', code: 'ES', nativeName: 'Español', regionLabel: 'Latinoamérica / España' },
  { id: 'en', code: 'EN', nativeName: 'English', regionLabel: 'International' },
];

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  supportedLocales: ReadonlyArray<SupportedLocaleMeta>;
  t: <T>(esValue: T, enValue: T) => T;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'es';
    try {
      const saved = window.localStorage.getItem('byral_locale');
      return saved === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem('byral_locale', locale);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [locale]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'byral_locale' && (e.newValue === 'es' || e.newValue === 'en')) {
        setLocaleState(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const idx = SUPPORTED_LOCALES.findIndex((item) => item.id === prev);
      const nextIdx = (idx + 1) % SUPPORTED_LOCALES.length;
      return SUPPORTED_LOCALES[nextIdx].id;
    });
  }, []);

  const t = useCallback(
    <T,>(esValue: T, enValue: T): T => (locale === 'es' ? esValue : enValue),
    [locale]
  );

  return (
    <I18nContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        supportedLocales: SUPPORTED_LOCALES,
        t,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}

'use client';
import { createContext, useContext, useEffect, useCallback } from 'react';
import { usePreference } from './usePreference';
import { translations, Lang, TranslationKeys } from '@/i18n/translations';

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: TranslationKeys) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key) => translations.en[key] as string,
  isRTL: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = usePreference<Lang>('portfolio-lang', ['en', 'ar'], 'en');

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.classList.toggle('lang-ar', lang === 'ar');
  }, [lang]);

  const t = useCallback(
    (key: TranslationKeys): string => {
      const val = (translations[lang] as Record<string, unknown>)[key];
      if (typeof val === 'string') return val;
      // Fallback to English
      const en = (translations.en as Record<string, unknown>)[key];
      if (typeof en === 'string') return en;
      return String(key);
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, isRTL: lang === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);

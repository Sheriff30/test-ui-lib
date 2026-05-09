import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import { ALLOWED_PREFIXES, DEFAULT_LANGUAGE } from '@constants';

import en from './en.json';
import ar from './ar.json';

const RTL_LANGUAGES = new Set(['ar']);

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { common: en.common, auth: en.auth, nav: en.nav, home: en.home },
      ar: { common: ar.common, auth: ar.auth, nav: ar.nav, home: ar.home },
    },
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: ALLOWED_PREFIXES,
    ns: ['common', 'auth', 'nav', 'home'],
    defaultNS: 'common',
    interpolation: { escapeValue: false },
    detection: {
      order: ['path', 'localStorage', 'navigator'],
      lookupFromPathIndex: 0,
      caches: ['localStorage'],
    },
  });

function applyDirection(language: string): void {
  const isRtl = RTL_LANGUAGES.has(language);
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  document.documentElement.lang = language;
}

applyDirection(i18n.language || DEFAULT_LANGUAGE);
i18n.on('languageChanged', applyDirection);

export { i18n };

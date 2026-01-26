import * as Localization from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import pt from './locales/pt.json';

const resources = {
  en: { translation: en },
  pt: { translation: pt },
};

const fallbackLng = 'pt';
const deviceLocale = Localization.locale?.split('-')[0];

i18n.use(initReactI18next).init({
  compatibilityJSON: 'v3',
  resources,
  fallbackLng,
  lng: deviceLocale && resources[deviceLocale] ? deviceLocale : fallbackLng,
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

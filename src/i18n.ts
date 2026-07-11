import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import tm from '@/data/locales/tm/translation.json';
import ru from '@/data/locales/ru/translation.json';
import en from '@/data/locales/en/translation.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      tm: {
        translation: tm
      },
      ru: {
        translation: ru
      },
      en: {
        translation: en
      }
    },
    lng: 'tm',
    fallbackLng: 'tm',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
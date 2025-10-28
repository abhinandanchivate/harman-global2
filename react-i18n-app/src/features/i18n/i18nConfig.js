import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    common: await import("@/locales/en/common.json"),
    dashboard: await import("@/locales/en/dashboard.json"),
  },
  fr: {
    common: await import("@/locales/fr/common.json"),
    dashboard: await import("@/locales/fr/dashboard.json"),
  },
  de: {
    common: await import("@/locales/de/common.json"),
    dashboard: await import("@/locales/de/dashboard.json"),
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: import.meta.env.VITE_DEFAULT_LOCALE,
  fallbackLng: "en",
  ns: ["common", "dashboard"],
  defaultNS: "common",
  interpolation: { escapeValue: false },
});

export default i18n;

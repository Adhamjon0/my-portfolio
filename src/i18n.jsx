
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import uz from "./locales/uz/translation.json";
import en from "./locales/en/translation.json";
import fr from "./locales/fr/translation.json";
import ru from "./locales/ru/translation.json";

i18n
    .use(initReactI18next)
    .init({
        resources: {
            uz: { translation: uz },
            en: { translation: en },
            fr: { translation: fr },
            ru: { translation: ru }
        },
        lng: "uz",
        fallbackLng: "uz",
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;

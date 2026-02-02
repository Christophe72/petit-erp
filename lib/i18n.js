import fr from "../locales/fr/common.json" assert { type: "json" };
import en from "../locales/en/common.json" assert { type: "json" };

export const locales = ["fr", "en"];

export function getDictionary(locale = "fr") {
    if (locale === "en") {
        return en;
    }
    return fr;
}

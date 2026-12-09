import i18next, { type TOptions } from "i18next";
import type { Locale } from "./locales";

export type Catalog = Record<string, string>;

/** Register copy from non-React objects, such as form schemas and metadata. */
export function msg(source: string): string {
  return source;
}

export function makeI18n(locale: Locale, catalog: Catalog = {}) {
  const i18n = i18next.createInstance();
  void i18n.init({
    lng: locale,
    resources: { en: { translation: {} }, [locale]: { translation: catalog } },
    fallbackLng: "en",
    supportedLngs: ["en", "fr", "es"],
    initAsync: false,
    keySeparator: false,
    nsSeparator: false,
    interpolation: { escapeValue: false, skipOnVariables: true },
    react: { useSuspense: false },
  });
  return i18n;
}

export type Copy = <T extends string | null | undefined>(source: T, values?: TOptions) => T;

export function copyFrom(i18n: ReturnType<typeof makeI18n>, translate = i18n.t): Copy {
  return (source, values) => {
    if (!source) return source;
    return translate(source, { ...values, defaultValue: source }) as typeof source;
  };
}

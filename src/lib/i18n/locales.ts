export const LOCALES = ["en", "fr", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_PREFERENCE = "prestige-morocco-trip.language";

export const LANGUAGES: Record<Locale, { name: string; intl: string; og: string }> = {
  en: { name: "English", intl: "en-GB", og: "en_GB" },
  fr: { name: "Français", intl: "fr-FR", og: "fr_FR" },
  es: { name: "Español", intl: "es-ES", og: "es_ES" },
};

export function isLocale(value: unknown): value is Locale {
  return LOCALES.some((locale) => locale === value);
}

export function parseLocalePath(path: string): { locale: Locale; path: string } {
  const prefix = path.match(/^\/(fr|es)(?=\/|$|[?#])/);
  const locale = prefix?.[1];
  if (!prefix || !isLocale(locale)) return { locale: DEFAULT_LOCALE, path };
  const rest = path.slice(prefix[0].length);
  return { locale, path: rest.startsWith("/") ? rest : "/" + rest };
}

export function localePath(locale: Locale, path: string): string {
  const unprefixed = parseLocalePath(path).path;
  const boundary = unprefixed.search(/[?#]/);
  const pathname = boundary < 0 ? unprefixed : unprefixed.slice(0, boundary);
  const suffix = boundary < 0 ? "" : unprefixed.slice(boundary);
  const route = pathname.replace(/\/+$/, "");
  return (locale === DEFAULT_LOCALE ? route || "/" : `/${locale}${route}`) + suffix;
}

export function travelDateLabel(value: string, locale: Locale): string {
  if (!value || locale === "en") return value;
  return calendarDateLabel(value, locale);
}

export function calendarDateLabel(value: string, locale: Locale): string {
  const date = new Date(value + "T00:00:00Z");
  return Number.isNaN(date.valueOf()) ? value : new Intl.DateTimeFormat(LANGUAGES[locale].intl, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(date);
}

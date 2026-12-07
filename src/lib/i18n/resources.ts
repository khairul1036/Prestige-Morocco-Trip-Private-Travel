import type { Locale } from "./locales";
import type { Catalog } from "./messages";

export async function getCatalog(locale: Locale): Promise<Catalog> {
  if (locale === "fr") return (await import("../../locales/fr.json")).default;
  if (locale === "es") return (await import("../../locales/es.json")).default;
  return {};
}

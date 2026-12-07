import type { getRouter } from "@/router";
import { SITE } from "@/lib/site";
import { LANGUAGES, LOCALES, localePath, parseLocalePath, type Locale } from "./locales";
import { msg, type Copy } from "./messages";
import { getTour } from "@/lib/catalog";

const title = msg("Prestige Morocco Trip | Morocco Tours, Day Trips & Private Transfers");
const description = msg(
  "Personalized Morocco tours, day trips, airport transfers and private transportation from Marrakech and Casablanca with Prestige Morocco Trip.",
);

export function localizedMetadata(
  matches: ReturnType<typeof getRouter>["state"]["matches"],
  url: string,
  locale: Locale,
  copy: Copy,
  missing = false,
) {
  const route = [...matches].reverse().find((match) => match.routeId !== "__root__" && match.meta);
  const tags = route?.meta ?? [];
  const sourceTitle = tags.find((tag) => tag && "title" in tag)?.title;
  const sourceDescription = tags.find((tag) => tag && "name" in tag && tag.name === "description")?.content;
  const path = parseLocalePath(url.split(/[?#]/, 1)[0] || "/").path;
  const originalCanonical = route?.links?.find((link) => link?.rel === "canonical")?.href;
  const canonicalPath = typeof originalCanonical === "string" ? new URL(originalCanonical, SITE.url).pathname : path;
  const absolute = (language: Locale) => new URL(localePath(language, canonicalPath), SITE.url).href;
  const tour = path.startsWith("/tours/") ? getTour(path.split("/")[2] ?? "") : undefined;
  const localizedDescription = copy(sourceDescription || description);
  const pageTitle = missing
    ? `${copy("Page not found")} | ${SITE.name}`
    : tour
      ? `${tourTitle(copy, tour.title, tour.durationLabel)} | ${SITE.name}`
    : typeof sourceTitle === "string"
      ? sourceTitle.endsWith(` | ${SITE.name}`)
        ? `${copy(sourceTitle.slice(0, -SITE.name.length - 3))} | ${SITE.name}`
        : copy(sourceTitle)
      : copy(title);

  return {
    title: pageTitle,
    description: localizedDescription.length > 158 ? `${localizedDescription.slice(0, 155).trimEnd()}…` : localizedDescription,
    canonical: absolute(locale),
    alternates: missing ? [] : [
      ...LOCALES.map((language) => ({ locale: language, href: absolute(language) })),
      { locale: "x-default", href: absolute("en") },
    ],
    ogLocale: LANGUAGES[locale].og,
    ogType: tags.find((tag) => tag && "property" in tag && tag.property === "og:type")?.content || "website",
    image: tags.find((tag) => tag && "property" in tag && tag.property === "og:image")?.content,
    noindex: missing || tags.some((tag) => tag && "name" in tag && tag.name === "robots" && tag.content === "noindex"),
  };
}

// Catalog summaries are composed from separately translated source strings.
export function tourTitle(copy: Copy, title: string, duration: string) {
  return `${copy(title)} (${copy(duration)})`;
}

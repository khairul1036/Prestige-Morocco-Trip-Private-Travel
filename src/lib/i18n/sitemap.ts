import blog from "@/content/blog.json";
import { TOURS } from "@/lib/catalog";
import { LOCALES, localePath } from "@/lib/i18n/locales";
import { SITE } from "@/lib/site";

const pages = [
  "/", "/about-us/", "/services/", "/tours-and-trips/", "/our-fleet/", "/contact-us/", "/blog/",
  "/faq/", "/for-tourists/", "/for-professionals/", "/for-family-events/", "/terms-condistions/",
  "/privacy-policy/", "/book-online/", "/booking/", "/airport-transfers/", "/airport-transfers-booking/",
  "/tours-programs-day-trips-from-marrakech/", "/tours-programs-day-trips-from-casablanca/",
  "/religious-tour-programs-day-trips-from-marrakech-and-casablanca/",
  "/reservation-from-casablanca/", "/reservation-from-marrakech/", "/reservation-religious-tour-programs/",
  ...TOURS.map((tour) => `/tours/${tour.slug}`),
  ...blog.map((post) => `/${post.slug}/`),
];

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}

export function sitemapResponse(): Response {
  const urls = pages.flatMap((path) => {
    const entries = LOCALES.map((locale) => ({
      locale,
      href: escapeXml(new URL(localePath(locale, path), SITE.url).href),
    }));
    const alternates = [...entries, { locale: "x-default", href: entries[0]!.href }].map(
      ({ locale, href }) => `<xhtml:link rel="alternate" hreflang="${locale}" href="${href}" />`,
    ).join("");
    return entries.map(({ href }) => `<url><loc>${href}</loc>${alternates}</url>`);
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}

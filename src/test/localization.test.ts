// @vitest-environment node
import { describe, expect, it } from "vitest";
import { localePath, parseLocalePath, type Locale } from "@/lib/i18n/locales";
import { copyFrom, makeI18n } from "@/lib/i18n/messages";
import { filterTours, image, parseTourSearch, TOURS } from "@/lib/catalog";
import { getRouter } from "@/router";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { getCatalog } from "@/lib/i18n/resources";

describe("localized routes", () => {
  it("switches language while keeping the URL filters, hash and WordPress slug", () => {
    const path = "/fr/tours-and-trips?q=Atlas&duration=1#results";
    expect(localePath("es", path)).toBe("/es/tours-and-trips?q=Atlas&duration=1#results");
    expect(localePath("en", path)).toBe("/tours-and-trips?q=Atlas&duration=1#results");
    expect(parseLocalePath("/es?x=1")).toEqual({ locale: "es", path: "/?x=1" });
    expect(parseLocalePath("/escape")).toEqual({ locale: "en", path: "/escape" });
  });

  it.each(["en", "fr", "es"] as const)("renders metadata and keeps navigation in %s", async (locale: Locale) => {
    const path = localePath(locale, "/contact-us");
    const router = getRouter(path, locale);
    await router.load();
    expect(router._serverResult).toMatchObject({ type: "render", status: 200 });
    expect(router.buildLocation({ to: "/booking" }).publicHref).toBe(localePath(locale, "/booking"));
    const copy = copyFrom(makeI18n(locale, await getCatalog(locale)));
    const meta = localizedMetadata(router.state.matches, path, locale, copy);
    expect(meta.title).toBe(`${copy("Contact us")} | Prestige Morocco Trip`);
    expect(meta.alternates.map((alternate) => alternate.locale)).toEqual(["en", "fr", "es", "x-default"]);
  });

  it("keeps English as fallback and preserves the interpolation value", async () => {
    const copy = copyFrom(makeI18n("fr", await getCatalog("fr")));
    expect(copy("Missing text: {{name}}", { name: "A & B" })).toBe("Missing text: A & B");
    expect(copy("Home")).toBe("Accueil");
  });

  it("adds translated keywords without changing the existing filter identifiers", () => {
    const tour = TOURS[0]!;
    const copy = (source: string) => source === tour.title ? "Un itinéraire exceptionnel" : source;
    expect(filterTours([tour], { q: "itineraire", category: tour.category }, copy, "fr")).toEqual([tour]);
    expect(filterTours([tour], { q: "itineraire", category: "different" }, copy, "fr")).toEqual([]);
  });

  it("keeps old Aït Ben Haddou filter links usable", () => {
    const tours = filterTours(TOURS, parseTourSearch({ destination: "Ait Ben Haddou" }));
    expect(tours.length).toBeGreaterThan(0);
    expect(tours.every((tour) => tour.destinations.includes("Aït Ben Haddou"))).toBe(true);
  });

  it.each([
    ["fr", "Excursion aux cascades d’Ouzoud", "Entrée de l’aéroport de Marrakech-Ménara"],
    ["es", "Excursión a las cascadas de Ouzoud", "Entrada al aeropuerto de Marrakech-Menara"],
  ] as const)("preserves accented destination names and airport alt text in %s", async (locale, title, alt) => {
    const copy = copyFrom(makeI18n(locale, await getCatalog(locale)));
    expect(copy("Ouzoud Waterfalls Day Trip")).toBe(title);
    expect(copy(image("transfer-marrakech")?.alt)).toBe(alt);
  });
});

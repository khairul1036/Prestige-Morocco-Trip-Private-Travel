import { describe, expect, it } from "vitest";
import { destinations, filterTours, parseTourSearch, TOURS } from "@/lib/catalog";
import { bookingSchema, isUpcomingDate } from "@/lib/inquiry-schema";

describe("tour catalogue", () => {
  it("holds every original tour with a unique address", () => {
    expect(TOURS).toHaveLength(28);
    expect(new Set(TOURS.map((t) => t.slug)).size).toBe(28);
  });

  it("filters by category, type and duration together", () => {
    const dayTrips = filterTours(TOURS, { category: "marrakech", type: "day-trip" });
    expect(dayTrips.map((t) => t.title)).toEqual([
      "Ourika Valley Day Trip",
      "Ouzoud Waterfalls Day Trip",
      "Atlas Mountains and Berber Villages Day Trip",
      "Magical Essaouira Excursion",
    ]);
    expect(filterTours(TOURS, { category: "casablanca", duration: "9+" }).every((t) => t.days >= 9)).toBe(true);
  });

  it("counts tours per destination from the real list", () => {
    const essaouira = destinations().find((d) => d.name === "Essaouira");
    expect(essaouira?.count).toBe(TOURS.filter((t) => t.destinations.includes("Essaouira")).length);
  });

  it("ignores empty and non-text search values", () => {
    expect(parseTourSearch({ q: "  ", destination: "Fes", page: ["x"] })).toEqual({ destination: "Fes" });
  });
});

describe("booking request rules", () => {
  const base = { kind: "tour", service: "Enchanted Morocco", adults: 2, children: 0, fullName: "Test Person", email: "t@example.com", phone: "+212 600 000000" };

  it("rejects a travel date in the past", () => {
    expect(isUpcomingDate("2020-01-01")).toBe(false);
    expect(bookingSchema.safeParse({ ...base, travelDate: "2020-01-01" }).success).toBe(false);
  });

  it("needs at least one adult and a valid email", () => {
    expect(bookingSchema.safeParse({ ...base, adults: 0 }).success).toBe(false);
    expect(bookingSchema.safeParse({ ...base, email: "nope" }).success).toBe(false);
    expect(bookingSchema.safeParse(base).success).toBe(true);
  });
});

import toursData from "@/content/tours.json";
import imagesData from "@/content/images.json";

export type CategoryId = "marrakech" | "casablanca" | "religious";
export type TourType = "tour" | "day-trip";

export type Tour = {
  slug: string;
  title: string;
  category: CategoryId;
  type: TourType;
  group: string | null;
  durationLabel: string;
  days: number;
  departure: string;
  destinations: string[];
  image: string;
  overview: string;
  itinerary: { day: string | null; title: string }[];
  inclusions: string[];
  highlights: string[];
};

export const TOURS = toursData as Tour[];

export type SiteImage = { url: string; w: number; h: number; alt?: string; small?: string };
const IMAGES = imagesData as Record<string, SiteImage>;

export function image(name: string): SiteImage | undefined {
  return IMAGES[name];
}

export type Category = {
  id: CategoryId;
  to:
    | "/tours-programs-day-trips-from-casablanca"
    | "/tours-programs-day-trips-from-marrakech"
    | "/religious-tour-programs-day-trips-from-marrakech-and-casablanca";
  navLabel: string;
  title: string;
  heading: string;
  text: string;
  cta: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "casablanca",
    to: "/tours-programs-day-trips-from-casablanca",
    navLabel: "Casablanca Tours & Day Trips",
    title: "Tours programs & Day Trips from Casablanca",
    heading: "Unforgettable Journeys Await with Our Tour Programs and Day Trips from Casablanca",
    text: "Discover Morocco's marvels with our Casablanca tour programs and day trips. These meticulously designed itineraries offer unforgettable experiences, seamlessly combining relaxation and exploration. Whether you're passionate about culture, nature, or history, our tours from Casablanca cater to all preferences. Embark on an exceptional journey with us!",
    cta: "Explore Casablanca Tours",
    image: "cat-casablanca",
  },
  {
    id: "marrakech",
    to: "/tours-programs-day-trips-from-marrakech",
    navLabel: "Marrakech Tours & Day Trips",
    title: "Tours programs & Day Trips from Marrakech",
    heading: "Unforgettable Journeys Await with Our Tour Programs and Day Trips from Marrakech",
    text: "Explore Marrakech and beyond with our tailored tours and day trips. From the lively streets of Marrakech to captivating destinations, our itineraries blend relaxation and adventure. These destinations cater to your chosen program or day trip, ensuring an unforgettable Moroccan experience. Whether your passion is culture, nature, or history, our Marrakech tours have something extraordinary for every adventurer.",
    cta: "Explore Marrakech Tours",
    image: "cat-marrakech",
  },
  {
    id: "religious",
    to: "/religious-tour-programs-day-trips-from-marrakech-and-casablanca",
    navLabel: "Religious Tours & Day Trips",
    title: "Religious Tour programs & Day Trips from Marrakech and Casablanca",
    heading:
      "Discover Spiritual Wonders: Embark on Sacred Journeys with Our Religious Tour Programs and Day Trips from Marrakech and Casablanca",
    text: "Embark on a spiritual journey with our Jewish and Christian Religious Tours from Marrakech and Casablanca. Dive into the rich heritage and history of these religions in Morocco with expert drivers and tailored activities. Join us for an enlightening exploration.",
    cta: "Explore Religious Tours",
    image: "cat-religious",
  },
];

export const CATEGORY_LABEL: Record<CategoryId, string> = {
  marrakech: "From Marrakech",
  casablanca: "From Casablanca",
  religious: "Religious Tours",
};

export function getCategory(id: CategoryId): Category {
  const c = CATEGORIES.find((x) => x.id === id);
  if (!c) throw new Error(`Unknown category ${id}`);
  return c;
}

export function getTour(slug: string): Tour | undefined {
  return TOURS.find((t) => t.slug === slug);
}

// Photos used for destination cards, all from the original site.
const DESTINATION_IMAGES: Record<string, string> = {
  Marrakech: "9800a0-b00137773d744ac9866910fc8a88c0b2-mv2",
  Casablanca: "bg-10",
  Fes: "9800a0-6ae12541b80449518a3037231803ee1c-mv2",
  "Atlas Mountains": "9800a0-8252d5c26fb8426f965f67b8e6bef3a3-mv2",
  Rabat: "bg-11",
  "Sahara Desert": "bg-9",
  Essaouira: "9800a0-47de9e30a5bb49ccb6ab4484af4e95ec-mv2",
  Chefchaouen: "9800a0-e729151e80014e2791ab35d49fba20b2-mv2",
};

export type Destination = { name: string; count: number; image: string | undefined };

/** Every destination named in the tour catalogue, with its number of tours, most toured first. */
export function destinations(tours: Tour[] = TOURS): Destination[] {
  const counts = new Map<string, number>();
  for (const t of tours) for (const d of t.destinations) counts.set(d, (counts.get(d) ?? 0) + 1);
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count, image: DESTINATION_IMAGES[name] }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export const DURATIONS = [
  { id: "1", label: "1 Day", min: 1, max: 1 },
  { id: "2-4", label: "2 - 4 Days", min: 2, max: 4 },
  { id: "5-8", label: "5 - 8 Days", min: 5, max: 8 },
  { id: "9+", label: "9+ Days", min: 9, max: 99 },
] as const;

export type TourFilters = {
  q?: string;
  destination?: string;
  departure?: string;
  category?: string;
  type?: string;
  duration?: string;
  sort?: string;
};

const FILTER_KEYS = ["q", "destination", "departure", "category", "type", "duration", "sort"] as const;

/** Reads tour filters from raw URL search params, dropping anything empty or not a string. */
export function parseTourSearch(search: Record<string, unknown>): TourFilters {
  const out: TourFilters = {};
  for (const key of FILTER_KEYS) {
    const v = search[key];
    if (typeof v === "string" && v.trim() !== "") {
      const value = v.trim().slice(0, 80);
      out[key] = key === "destination" && /^Ait Ben Haddou$/.test(value) ? "Aït Ben Haddou" : value;
    }
    else if (typeof v === "number") out[key] = String(v);
  }
  return out;
}

export function filterTours(
  tours: Tour[],
  f: TourFilters,
  localize: (text: string) => string = (text) => text,
  locale = "en",
): Tour[] {
  const normalize = (value: string) => value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase(locale);
  const q = f.q ? normalize(f.q) : undefined;
  const range = DURATIONS.find((d) => d.id === f.duration);
  const result = tours.filter((t) => {
    if (f.category && t.category !== f.category) return false;
    if (f.type && t.type !== f.type) return false;
    if (f.departure && t.departure !== f.departure) return false;
    if (f.destination && !t.destinations.includes(f.destination)) return false;
    if (range && (t.days < range.min || t.days > range.max)) return false;
    if (q) {
      const text = [t.title, t.overview, ...t.destinations, ...t.itinerary.map((i) => i.title)];
      const hay = normalize([...text, ...text.map(localize)].join(" "));
      if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
    }
    return true;
  });
  if (f.sort === "duration-asc") return [...result].sort((a, b) => a.days - b.days);
  if (f.sort === "duration-desc") return [...result].sort((a, b) => b.days - a.days);
  if (f.sort === "title") return [...result].sort((a, b) => localize(a.title).localeCompare(localize(b.title), locale));
  return result;
}

export function activeFilterCount(f: TourFilters): number {
  return FILTER_KEYS.filter((k) => k !== "sort" && f[k]).length;
}

import { useCopy, useLocale } from "@/lib/i18n/react";
import { useEffect, useMemo, useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  activeFilterCount,
  CATEGORIES,
  destinations,
  DURATIONS,
  filterTours,
  type Tour,
  type TourFilters,
} from "@/lib/catalog";
import { inputClass } from "./form-kit";
import { TourCard } from "./TourCard";

const PAGE = 9;

type Props = {
  tours: Tour[];
  filters: TourFilters;
  onChange: (next: TourFilters) => void;
  /** Hide the category filter on pages that already show one category. */
  showCategory?: boolean;
};

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string | undefined;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  const copy = useCopy();
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      <select value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        <option value="">{copy("All")}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {copy(o.label)}
          </option>
        ))}
      </select>
    </label>
  );
}

/** Tour search, filters, sorting and results grid. Every option comes from the real tour list. */
export function TourCatalog({ tours, filters, onChange, showCategory = true }: Props) {
  const copy = useCopy();
  const locale = useLocale();
  const [visible, setVisible] = useState(PAGE);
  const [keyword, setKeyword] = useState(filters.q ?? "");
  useEffect(() => setKeyword(filters.q ?? ""), [filters.q]);
  const results = useMemo(() => filterTours(tours, filters, copy, locale), [tours, filters, copy, locale]);
  const filterKey = JSON.stringify(filters);
  useEffect(() => setVisible(PAGE), [filterKey]);

  const destinationOptions = useMemo(
    () => destinations(tours).map((d) => ({ value: d.name, label: `${copy(d.name)} (${d.count})` })),
    [tours, copy],
  );
  const departures = useMemo(() => [...new Set(tours.map((t) => t.departure))].sort(), [tours]);
  const active = activeFilterCount(filters);

  function set(key: keyof TourFilters, value: string) {
    const next = { ...filters };
    if (value) next[key] = value;
    else delete next[key];
    onChange(next);
  }

  return (
    <div>
      <form
        role="search"
        aria-label={copy("Filter tours")}
        onSubmit={(e) => {
          e.preventDefault();
          set("q", keyword.trim());
        }}
        className="rounded-xl border border-border bg-card p-5 shadow-card"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-4">
            <span className="text-sm font-medium">{copy("Keyword")}</span>
            <span className="flex gap-2">
              <input
                type="search"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder={copy("Search by tour name or place…")}
                className={inputClass}
              />
              <Button type="submit" size="xl" className="shrink-0">
                <Search aria-hidden="true" />
                <span className="hidden sm:inline">{copy("Search")}</span>
                <span className="sr-only sm:hidden">{copy("Search")}</span>
              </Button>
            </span>
          </label>
          <Select label={copy("Destination")} value={filters.destination} onChange={(v) => set("destination", v)} options={destinationOptions} />
          <Select label={copy("Departure city")} value={filters.departure} onChange={(v) => set("departure", v)} options={departures.map((d) => ({ value: d, label: d }))} />
          {showCategory && (
            <Select label={copy("Tour category")} value={filters.category} onChange={(v) => set("category", v)} options={CATEGORIES.map((c) => ({ value: c.id, label: c.navLabel }))} />
          )}
          <Select
            label={copy("Tour type")}
            value={filters.type}
            onChange={(v) => set("type", v)}
            options={[
              { value: "tour", label: "Tour programs" },
              { value: "day-trip", label: "One-day trips" },
            ]}
          />
          <Select label={copy("Duration")} value={filters.duration} onChange={(v) => set("duration", v)} options={DURATIONS.map((d) => ({ value: d.id, label: d.label }))} />
        </div>
      </form>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-lg">
          <strong>{results.length}</strong>{" "}{copy(results.length === 1 ? "tour found" : "tours found")}</p>
        <div className="flex flex-wrap items-center gap-3">
          {active > 0 && (
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => onChange(filters.sort ? { sort: filters.sort } : {})}
            >
              <X aria-hidden="true" />{" "}{copy("Clear All Filters")}</Button>
          )}
          <label className="flex items-center gap-2">
            <span className="text-sm font-medium">{copy("Sort by")}</span>
            <select
              value={filters.sort ?? ""}
              onChange={(e) => set("sort", e.target.value)}
              className={`${inputClass} h-10 w-auto`}
            >
              <option value="">{copy("Recommended")}</option>
              <option value="duration-asc">{copy("Duration: shortest first")}</option>
              <option value="duration-desc">{copy("Duration: longest first")}</option>
              <option value="title">{copy("Name: A to Z")}</option>
            </select>
          </label>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-border bg-muted px-6 py-14 text-center">
          <SearchX className="size-10 text-gold-deep" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-semibold">{copy("No tours match your search")}</h3>
          <p className="mt-1 max-w-md text-muted-foreground">{copy("Try removing a filter or searching for another place.")}</p>
          <Button type="button" size="lg" className="mt-5" onClick={() => onChange({})}>{copy("Clear All Filters")}</Button>
        </div>
      ) : (
        <>
          <ul className="mt-6 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {results.slice(0, visible).map((t) => (
              <li key={t.slug}>
                <TourCard tour={t} />
              </li>
            ))}
          </ul>
          {visible < results.length && (
            <div className="mt-10 flex justify-center">
              <Button type="button" variant="secondary" size="xl" onClick={() => setVisible((v) => v + PAGE)}>{copy("Load More Tours")}</Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

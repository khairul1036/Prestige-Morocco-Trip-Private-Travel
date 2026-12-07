import { useCopy } from "@/lib/i18n/react";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Clock, Compass, MapPin, Navigation } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { CATEGORIES, destinations, DURATIONS, TOURS, type TourFilters } from "@/lib/catalog";

function Pick({
  icon,
  label,
  value,
  onChange,
  options,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  const copy = useCopy();
  return (
    <label className="relative flex h-13 items-center gap-2 rounded-md border border-primary/60 bg-background pl-3 focus-within:ring-2 focus-within:ring-ring/50">
      <span className="text-gold-deep" aria-hidden="true">{icon}</span>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-full min-w-0 flex-1 cursor-pointer bg-transparent pr-2 text-base outline-hidden"
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{copy(o.label)}</option>
        ))}
      </select>
    </label>
  );
}

/** Homepage tour finder; sends the visitor to the tour list with the chosen filters applied. */
export function HomeSearch() {
  const copy = useCopy();
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [departure, setDeparture] = useState("");
  const [category, setCategory] = useState("");
  const [duration, setDuration] = useState("");
  const departures = [...new Set(TOURS.map((t) => t.departure))].sort();

  return (
    <form
      role="search"
      aria-label={copy("Find a tour")}
      onSubmit={(e) => {
        e.preventDefault();
        const search: TourFilters = {
          ...(destination ? { destination } : {}),
          ...(departure ? { departure } : {}),
          ...(category ? { category } : {}),
          ...(duration ? { duration } : {}),
        };
        void navigate({ to: "/tours-and-trips", search });
      }}
      className="grid grid-cols-1 gap-4 rounded-xl bg-card p-5 shadow-float sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:p-6"
    >
      <Pick icon={<MapPin className="size-5" />} label={copy("Destination")} value={destination} onChange={setDestination} options={destinations().map((d) => ({ value: d.name, label: d.name }))} />
      <Pick icon={<Navigation className="size-5" />} label={copy("Departure city")} value={departure} onChange={setDeparture} options={departures.map((d) => ({ value: d, label: d }))} />
      <Pick icon={<Compass className="size-5" />} label={copy("Tour category")} value={category} onChange={setCategory} options={CATEGORIES.map((c) => ({ value: c.id, label: c.navLabel }))} />
      <Pick icon={<Clock className="size-5" />} label={copy("Duration")} value={duration} onChange={setDuration} options={DURATIONS.map((d) => ({ value: d.id, label: d.label }))} />
      <Button type="submit" size="xl" className="h-13 sm:col-span-2 lg:col-span-1">{copy("Find Now")}</Button>
    </form>
  );
}

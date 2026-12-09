import { CATEGORIES, TOURS } from "./catalog";
import { ONLINE_SERVICES, SERVICES, TRANSFERS, TRANSFER_PRICE } from "./site";
import type { BookingInput } from "./inquiry-schema";
import type { Copy } from "./i18n/messages";

export type ServiceOption = {
  id: string;
  label: string;
  kind: BookingInput["kind"];
  price?: string;
  group: string;
};

/** Everything a visitor can request, built from the tour catalogue and service lists. */
export const SERVICE_OPTIONS: ServiceOption[] = [
  ...CATEGORIES.flatMap((c) =>
    TOURS.filter((t) => t.category === c.id).map(
      (t): ServiceOption => ({
        id: t.slug,
        label: `${t.title} (${t.durationLabel})`,
        kind: t.type === "day-trip" ? "day-trip" : "tour",
        group: c.title,
      }),
    ),
  ),
  ...TRANSFERS.map(
    (t): ServiceOption => ({
      id: t.id,
      label: t.title,
      kind: "transfer",
      price: TRANSFER_PRICE,
      group: "Airport Transfers",
    }),
  ),
  ...ONLINE_SERVICES.map(
    (s): ServiceOption => ({
      id: s.id,
      label: `${s.title} - ${s.duration}`,
      kind: s.id.includes("transfer") ? "transfer" : "day-trip",
      price: s.price,
      group: "Book online",
    }),
  ),
  ...SERVICES.filter((s) => s.id !== "airport-transfers").map(
    (s): ServiceOption => ({ id: s.id, label: s.title, kind: "service", group: "Travel Services" }),
  ),
];

export function getServiceOption(id: string | undefined): ServiceOption | undefined {
  return id ? SERVICE_OPTIONS.find((o) => o.id === id) : undefined;
}

export function serviceLabel(option: ServiceOption | undefined, copy: Copy): string | undefined {
  if (!option) return undefined;
  const tour = TOURS.find((item) => item.slug === option.id);
  if (tour) return `${copy(tour.title)} (${copy(tour.durationLabel)})`;
  const online = ONLINE_SERVICES.find((item) => item.id === option.id);
  if (online) return `${copy(online.displayTitle)} - ${copy(online.duration)}`;
  return copy(option.label);
}

export function groupedOptions(options: ServiceOption[] = SERVICE_OPTIONS): [string, ServiceOption[]][] {
  const groups = new Map<string, ServiceOption[]>();
  for (const o of options) groups.set(o.group, [...(groups.get(o.group) ?? []), o]);
  return [...groups.entries()];
}

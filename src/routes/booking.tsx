import { useCopy } from "@/lib/i18n/react";
import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/site/BookingPage";
import { pageHead } from "@/lib/seo";

type BookingSearch = { service?: string; date?: string; adults?: number };

export const Route = createFileRoute("/booking")({
  validateSearch: (search: Record<string, unknown>): BookingSearch => {
    const service = search["service"];
    const date = search["date"];
    const adults = Number(search["adults"]);
    return {
      ...(typeof service === "string" && service ? { service: service.slice(0, 120) } : {}),
      ...(typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date) ? { date } : {}),
      ...(Number.isInteger(adults) && adults >= 1 && adults <= 50 ? { adults } : {}),
    };
  },
  head: () =>
    pageHead({
      title: "Book now",
      description: "Send a booking request for a Morocco tour, day trip, airport transfer or private transportation with Prestige Morocco Trip.",
      path: "/booking/",
    }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  const { service, date, adults } = Route.useSearch();
  // Re-mount when the preselected tour changes so the form starts from that tour.
  return <BookingPage key={service ?? "all"} title={copy("Book now")} service={service} date={date} adults={adults} />;
}

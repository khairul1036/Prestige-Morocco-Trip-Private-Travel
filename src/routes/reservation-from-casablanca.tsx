import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/site/BookingPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reservation-from-casablanca")({
  head: () =>
    pageHead({
      title: "Reservation from Casablanca",
      description: "Send a booking request for one of our tour programs or day trips. Reservation from Casablanca with Prestige Morocco Trip.",
      path: "/reservation-from-casablanca/",
    }),
  component: () => <BookingPage title="Reservation from Casablanca" group="Tours programs & Day Trips from Casablanca" />,
});

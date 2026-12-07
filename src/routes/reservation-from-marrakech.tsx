import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/site/BookingPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reservation-from-marrakech")({
  head: () =>
    pageHead({
      title: "Reservation from Marrakech",
      description: "Send a booking request for one of our tour programs or day trips. Reservation from Marrakech with Prestige Morocco Trip.",
      path: "/reservation-from-marrakech/",
    }),
  component: () => <BookingPage title="Reservation from Marrakech" group="Tours programs & Day Trips from Marrakech" />,
});

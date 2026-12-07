import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/site/BookingPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reservation-religious-tour-programs")({
  head: () =>
    pageHead({
      title: "Reservation Religious Tour programs",
      description: "Send a booking request for one of our tour programs or day trips. Reservation Religious Tour programs with Prestige Morocco Trip.",
      path: "/reservation-religious-tour-programs/",
    }),
  component: () => <BookingPage title="Reservation Religious Tour programs" group="Religious Tour programs & Day Trips from Marrakech and Casablanca" />,
});

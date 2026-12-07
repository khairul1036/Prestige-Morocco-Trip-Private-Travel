import { useCopy } from "@/lib/i18n/react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { TransferForm } from "@/components/site/TransferForm";
import { pageHead } from "@/lib/seo";

type TransferSearch = { transfer?: string };

export const Route = createFileRoute("/airport-transfers-booking")({
  validateSearch: (search: Record<string, unknown>): TransferSearch => {
    const transfer = search["transfer"];
    return typeof transfer === "string" && transfer ? { transfer: transfer.slice(0, 80) } : {};
  },
  head: () =>
    pageHead({
      title: "Airport Transfer Booking",
      description: "Request a private airport transfer in Casablanca or Marrakech: choose your transfer, arrival date and time, passengers and vehicle.",
      path: "/airport-transfers-booking/",
    }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  const { transfer } = Route.useSearch();
  return (
    <>
      <PageHero compact title={copy("Book now")} image="svc-airport" crumbs={[{ label: "Airport Transfers", to: "/airport-transfers" }, { label: "Book now" }]} />
      <section className="container-site max-w-4xl py-14 lg:py-16">
        <TransferForm key={transfer ?? "none"} initialTransfer={transfer} />
      </section>
    </>
  );
}

import { useCopy } from "@/lib/i18n/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/CtaBanner";
import { WhatsAppIcon } from "@/components/site/icons";
import { PageHero } from "@/components/site/PageHero";
import { SiteImg } from "@/components/site/SiteImg";
import { SERVICES, TRANSFER_PRICE, TRANSFERS, whatsappLink } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/airport-transfers")({
  head: () =>
    pageHead({
      title: "Airport Transfers",
      description: "Private airport transfers from Casablanca Mohammed V and Marrakech Menara airports. Professional driver, luggage assistance and on-time pickup. From 15 EUR.",
      path: "/airport-transfers/",
    }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  const intro = SERVICES.find((s) => s.id === "airport-transfers");
  return (
    <>
      <PageHero title={copy("Airport Transfers")} image="svc-airport" crumbs={[{ label: "Services", to: "/services" }, { label: "Airport Transfers" }]} />
      <section className="container-site py-16 lg:py-20">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-semibold md:text-[2.4rem]">{copy("Choose your transfer")}</h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{copy(intro.text)}</p>}
        </div>
        <ul className="grid gap-7 md:grid-cols-2">
          {TRANSFERS.map((t) => (
            <li key={t.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SiteImg name={t.image} alt={copy(t.title)} className="size-full transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" />
                  <span className="absolute bottom-3 right-3 rounded-md bg-primary px-3 py-1.5 text-lg font-semibold text-primary-foreground">{copy(TRANSFER_PRICE)}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold">{copy(t.title)}</h3>
                  <p className="mt-2 flex-1 text-lg text-muted-foreground">{copy(t.text)}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button asChild size="xl">
                      <Link to="/airport-transfers-booking" search={{ transfer: t.id }}>{copy("Book Now")}</Link>
                    </Button>
                    <Button asChild size="xl" variant="whatsapp">
                      <a href={whatsappLink(copy(t.title), copy)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{" "}{copy("WhatsApp")}</a>
                    </Button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-muted-foreground">{copy("Need another route or a city transfer?")}{" "}
          <Link to="/booking" search={{ service: "city-transfers" }} className="font-medium text-gold-deep underline-offset-4 hover:underline">{copy("Request a Quote")}</Link>.
        </p>
      </section>
      <CtaBanner />
    </>
  );
}

import { useCopy } from "@/lib/i18n/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { SiteImg } from "@/components/site/SiteImg";
import { ONLINE_SERVICES } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/book-online")({
  head: () =>
    pageHead({
      title: "Book online",
      description: "Book the Ourika, Atlas Mountains and Three Valleys day trip or a Marrakech transfer with Prestige Morocco Trip. Each is listed at MAD 200.",
      path: "/book-online/",
    }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  return (
    <>
      <PageHero title={copy("Book online")} crumbs={[{ label: "Book online" }]} />
      <section className="container-site py-16 lg:py-20">
        <h2 className="mb-10 text-center text-3xl font-semibold md:text-[2.4rem]">{copy("Our services")}</h2>
        <ul className="mx-auto grid max-w-4xl gap-7 md:grid-cols-2">
          {ONLINE_SERVICES.map((s) => (
            <li key={s.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
                <div className="aspect-[16/10] overflow-hidden">
                  <SiteImg name={s.image} alt={copy(s.displayTitle)} className="size-full transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 40vw, 100vw" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold">{copy(s.displayTitle)}</h3>
                  <p className="mt-2 flex items-center gap-2 text-muted-foreground">
                    <Clock className="size-4 text-gold-deep" aria-hidden="true" /> {copy(s.duration)}
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-gold-deep">{copy(s.price)}</p>
                  <Button asChild size="xl" className="mt-5">
                    <Link to="/booking" search={{ service: s.id }}>{copy("Book Now")}</Link>
                  </Button>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-lg text-muted-foreground">{copy("Looking for a tour program or day trip?")}{" "}
          <Link to="/tours-and-trips" className="font-medium text-gold-deep underline-offset-4 hover:underline">{copy("Explore Tours & Day Trips")}</Link>
        </p>
      </section>
    </>
  );
}

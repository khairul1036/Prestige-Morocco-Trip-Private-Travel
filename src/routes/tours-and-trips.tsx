import { useCopy } from "@/lib/i18n/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { SiteImg } from "@/components/site/SiteImg";
import { TourCatalog } from "@/components/site/TourCatalog";
import { CATEGORIES, parseTourSearch, TOURS } from "@/lib/catalog";
import { TOURS_INTRO } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tours-and-trips")({
  validateSearch: (search: Record<string, unknown>) => parseTourSearch(search),
  head: () =>
    pageHead({
      title: "Tours & Day Trips",
      description: "Find suggested tour programs and day trips from Casablanca and Marrakech, including religious heritage tours across Morocco.",
      path: "/tours-and-trips/",
    }),
  component: ToursPage,
});

function ToursPage() {
  const copy = useCopy();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <>
      <PageHero title={copy("Tours & Day Trips")} crumbs={[{ label: "Tours & Day Trips" }]} />
      <section className="container-site py-16 lg:py-20">
        <h2 className="mb-10 text-center text-balance text-3xl font-semibold md:text-[2.4rem]">{copy(TOURS_INTRO)}</h2>
        <ul className="grid gap-7 md:grid-cols-3">
          {CATEGORIES.map((c) => (
            <li key={c.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
                <Link to={c.to} tabIndex={-1} aria-hidden="true" className="block aspect-[10/7] overflow-hidden">
                  <SiteImg name={c.image} alt="" className="size-full transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold leading-snug">{copy(c.title)}</h3>
                  <p className="mt-2 flex-1 text-muted-foreground">{copy(c.text)}</p>
                  <Link to={c.to} className="mt-4 inline-flex items-center gap-1.5 font-medium text-gold-deep underline-offset-4 hover:underline">
                    {copy(c.cta)} <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <section id="all-tours" className="scroll-mt-28 bg-muted py-16 lg:py-20">
        <div className="container-site">
          <h2 className="mb-8 text-3xl font-semibold md:text-[2.4rem]">{copy("All Tour Programs & Day Trips")}</h2>
          <TourCatalog
            tours={TOURS}
            filters={filters}
            onChange={(next) => void navigate({ to: ".", search: next, replace: true, resetScroll: false })}
          />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

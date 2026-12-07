import { useCopy } from "@/lib/i18n/react";
import { PageHero } from "./PageHero";
import { TourCatalog } from "./TourCatalog";
import { CtaBanner } from "./CtaBanner";
import { getCategory, TOURS, type CategoryId, type TourFilters } from "@/lib/catalog";

type Props = { id: CategoryId; filters: TourFilters; onChange: (f: TourFilters) => void };

/** One tour category (Casablanca, Marrakech or Religious) with its original heading and text. */
export function CategoryPage({ id, filters, onChange }: Props) {
  const copy = useCopy();
  const category = getCategory(id);
  const tours = TOURS.filter((t) => t.category === id);
  return (
    <>
      <PageHero
        title={copy(category.title)}
        image={category.image}
        crumbs={[{ label: "Tours & Day Trips", to: "/tours-and-trips" }, { label: category.navLabel }]}
      />
      <section className="container-site py-16 lg:py-20">
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <h2 className="text-balance text-2xl font-semibold leading-snug md:text-3xl">{copy(category.heading)}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{copy(category.text)}</p>
        </div>
        <TourCatalog tours={tours} filters={filters} onChange={onChange} showCategory={false} />
      </section>
      <CtaBanner />
    </>
  );
}

import { useCopy } from "@/lib/i18n/react";
import { Link } from "@tanstack/react-router";
import { Heart, ShieldCheck, Smile, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHY_CHOOSE, type Audience } from "@/lib/site";
import { PageHero } from "./PageHero";
import { QuickBookForm } from "./QuickBookForm";
import { SiteImg } from "./SiteImg";

const ICONS = [Heart, Car, Smile, ShieldCheck];

/** Service page for one audience (tourists, professionals, family events) with its booking form. */
export function AudiencePage({ audience }: { audience: Audience }) {
  const copy = useCopy();
  return (
    <>
      <PageHero title={copy(audience.title)} crumbs={[{ label: "Services", to: "/services" }, { label: audience.title }]} />
      <section className="container-site grid gap-10 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <SiteImg name={audience.image} alt={copy(audience.title)} priority className="aspect-[16/10] w-full rounded-xl" sizes="(min-width: 1024px) 50vw, 100vw" />
          <h2 className="mt-8 text-2xl font-semibold md:text-3xl">{copy("Description")}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{copy(audience.text)}</p>
          <Button asChild size="xl" variant="secondary" className="mt-6">
            {audience.slug === "for-tourists" ? (
              <Link to="/tours-and-trips">{copy("Read more")}</Link>
            ) : (
              <Link to="/contact-us">{copy("Read more")}</Link>
            )}
          </Button>
        </div>
        <div>
          <QuickBookForm service={audience.title} />
        </div>
      </section>
      <section className="bg-muted py-16 lg:py-20">
        <div className="container-site">
          <h2 className="mb-10 text-center text-3xl font-semibold md:text-[2.4rem]">{copy(WHY_CHOOSE.title)}</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.items.map((item, i) => {
              const Icon = ICONS[i] ?? Heart;
              return (
                <li key={item.title} className="rounded-xl border border-border bg-card p-6 text-center shadow-card">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{copy(item.title)}</h3>
                  <p className="mt-2 text-muted-foreground">{copy(item.text)}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}

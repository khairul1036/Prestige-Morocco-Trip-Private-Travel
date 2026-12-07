import { useCopy } from "@/lib/i18n/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBanner } from "@/components/site/CtaBanner";
import { PageHero } from "@/components/site/PageHero";
import { ServiceCard } from "@/components/site/ServiceCard";
import { SiteImg } from "@/components/site/SiteImg";
import { AUDIENCES, SERVICES, SERVICES_INTRO } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => pageHead({ title: "Services", description: SERVICES_INTRO.text, path: "/services/" }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  return (
    <>
      <PageHero title={copy("Services")} crumbs={[{ label: "Services" }]} />
      <section className="container-site py-16 lg:py-20">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <h2 className="text-3xl font-semibold md:text-[2.4rem]">{copy(SERVICES_INTRO.title)}</h2>
          <p className="eyebrow mt-3">{copy(SERVICES_INTRO.subtitle)}</p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{copy(SERVICES_INTRO.text)}</p>
        </div>
        <ul className="grid gap-7 md:grid-cols-3">
          {AUDIENCES.map((a) => (
            <li key={a.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
                <Link to={`/${a.slug}`} tabIndex={-1} aria-hidden="true" className="block aspect-[16/11] overflow-hidden">
                  <SiteImg name={a.image} alt="" className="size-full transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 100vw" />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-2xl font-semibold">{copy(a.title)}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{copy(a.text)}</p>
                  <Link to={`/${a.slug}`} className="mt-4 inline-flex items-center gap-1.5 font-medium text-gold-deep underline-offset-4 hover:underline">{copy("Read more")}{" "}<ArrowRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">: {copy(a.title)}</span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-muted py-16 lg:py-20">
        <div className="container-site">
          <h2 className="mb-10 text-center text-3xl font-semibold md:text-[2.4rem]">{copy("All our services")}</h2>
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.id}><ServiceCard service={s} mode="page" /></li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

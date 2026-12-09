import { useCopy } from "@/lib/i18n/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/CtaBanner";
import { WhatsAppIcon } from "@/components/site/icons";
import { Lightbox } from "@/components/site/Lightbox";
import { PageHero } from "@/components/site/PageHero";
import { FLEET_INTRO, VEHICLES, whatsappLink } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/our-fleet")({
  head: () => pageHead({ title: "Our fleet", description: FLEET_INTRO, path: "/our-fleet/" }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  return (
    <>
      <PageHero title={copy("Our Fleet")} crumbs={[{ label: "Our Fleet" }]} />
      <section className="container-site py-16 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-semibold md:text-[2.4rem]">{copy("Our fleet")}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{copy(FLEET_INTRO)}</p>
        </div>
        <div className="mt-14 space-y-16">
          {VEHICLES.map((v, i) => (
            <article key={v.id} id={v.id} className="grid scroll-mt-32 items-start gap-10 lg:grid-cols-2">
              <Lightbox fit="contain" className={i % 2 === 1 ? "lg:order-2" : ""} images={v.images.map((name, n) => ({ name, alt: copy("{{vehicle}} photo {{number}}", { vehicle: v.name, number: n + 1 }) }))} />
              <div>
                <h3 className="text-3xl font-semibold">{copy(v.name)}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{copy(v.text)}</p>
                <h4 className="mt-6 text-lg font-semibold">{copy("Vehicle’s specifications:")}</h4>
                <dl className="mt-3 divide-y divide-border rounded-xl border border-border">
                  {v.specs.map(([k, val]) => (
                    <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[10rem_1fr]">
                      <dt className="font-semibold">{copy(k)}</dt>
                      <dd className="text-muted-foreground">{copy(val)}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild size="xl">
                    <Link to="/booking" search={{ service: "hire-car-with-driver" }}>{copy("Request a Quote")}</Link>
                  </Button>
                  <Button asChild size="xl" variant="whatsapp">
                    <a href={whatsappLink(copy("Hire Car with Driver - {{vehicle}}", { vehicle: v.name }), copy)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{" "}{copy("WhatsApp")}</a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

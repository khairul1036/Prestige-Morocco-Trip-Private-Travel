import { useCopy } from "@/lib/i18n/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CtaBanner } from "@/components/site/CtaBanner";
import { Lightbox } from "@/components/site/Lightbox";
import { PageHero } from "@/components/site/PageHero";
import { Testimonials } from "@/components/site/Testimonials";
import { ABOUT } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about-us")({
  head: () => pageHead({ title: "About us", description: ABOUT.welcome, path: "/about-us/" }),
  component: Page,
});

const GALLERY_ALT = [
  "Ouzoud waterfalls guided hike and boat trip",
  "Hot air balloons over Marrakech",
  "Merzouga desert camp",
  "Mediterranean coast of Morocco",
  "Ourika Valley in the Atlas Mountains",
  "Agafay desert dinner show",
];

function Page() {
  const copy = useCopy();
  return (
    <>
      <PageHero title={copy("About")} crumbs={[{ label: "About" }]} />
      <section className="container-site py-16 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-semibold md:text-[2.4rem]">{copy(ABOUT.welcomeTitle)}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{copy(ABOUT.welcome)}</p>
        </div>
      </section>
      <section className="bg-muted py-16 lg:py-20">
        <div className="container-site max-w-5xl">
          <p className="eyebrow">Prestige Morocco Trip</p>
          <h2 className="mt-1 text-3xl font-semibold md:text-[2.4rem]">{copy(ABOUT.title)}</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
            {ABOUT.before.map((p) => <p key={p.slice(0, 40)}>{copy(p)}</p>)}
          </div>
          <Lightbox layout="grid" className="my-10" images={ABOUT.gallery.map((name, i) => ({ name, alt: GALLERY_ALT[i] ?? "Morocco travel photo" }))} />
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {ABOUT.after.map((p) => <p key={p.slice(0, 40)}>{copy(p)}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="xl"><Link to="/contact-us">{copy("Contact Us")}</Link></Button>
            <Button asChild size="xl" variant="secondary"><Link to="/tours-and-trips">{copy("Explore Tours")}</Link></Button>
          </div>
        </div>
      </section>
      <section className="container-site py-16 lg:py-20">
        <h2 className="mb-10 text-center text-3xl font-semibold md:text-[2.4rem]">{copy("Our Testimonials")}</h2>
        <Testimonials />
      </section>
      <CtaBanner />
    </>
  );
}

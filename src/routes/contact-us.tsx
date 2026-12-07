import { useCopy } from "@/lib/i18n/react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/site/ContactForm";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/site/icons";
import { PageHero } from "@/components/site/PageHero";
import { CONTACT_INTRO, SITE, whatsappLink } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact-us")({
  head: () => pageHead({ title: "Contact us", description: CONTACT_INTRO, path: "/contact-us/" }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  return (
    <>
      <PageHero title={copy("Contact Us")} crumbs={[{ label: "Contact Us" }]} />
      <section className="container-site py-16 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-semibold md:text-[2.4rem]">{copy("Contact us")}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{CONTACT_INTRO}</p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-5">
            <div className="flex gap-4 rounded-xl border border-border p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><MapPin className="size-6" aria-hidden="true" /></span>
              <div>
                <h3 className="text-lg font-semibold">{copy("Location")}</h3>
                <p className="text-muted-foreground">{SITE.address}</p>
              </div>
            </div>
            <div className="flex gap-4 rounded-xl border border-border p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Phone className="size-6" aria-hidden="true" /></span>
              <div>
                <h3 className="text-lg font-semibold">{copy("Contact")}</h3>
                <p><a href={SITE.phoneHref} className="text-muted-foreground hover:text-gold-deep">+212 (0) 666-395574</a></p>
                <p><a href={SITE.phone2Href} className="text-muted-foreground hover:text-gold-deep">{SITE.phone2Display}</a></p>
              </div>
            </div>
            <div className="flex gap-4 rounded-xl border border-border p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Mail className="size-6" aria-hidden="true" /></span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">{copy("Email Address")}</h3>
                <a href={`mailto:${SITE.email}`} className="break-all text-muted-foreground hover:text-gold-deep">{SITE.emailDisplay}</a>
              </div>
            </div>
            <div className="flex gap-4 rounded-xl border border-border p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground"><Clock className="size-6" aria-hidden="true" /></span>
              <div>
                <h3 className="text-lg font-semibold">{copy("Availability")}</h3>
                <p className="text-muted-foreground">{copy(SITE.hours)}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="xl" variant="whatsapp">
                <a href={whatsappLink(undefined, copy)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{" "}{copy("WhatsApp")}</a>
              </Button>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="inline-flex size-12 items-center justify-center rounded-full border border-border hover:border-primary hover:bg-accent"><FacebookIcon className="size-5" /></a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex size-12 items-center justify-center rounded-full border border-border hover:border-primary hover:bg-accent"><InstagramIcon className="size-5" /></a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <section aria-label={copy("Map")}>
        <iframe
          title={copy("Prestige Morocco Trip location on Google Maps")}
          src={`https://www.google.com/maps?q=${encodeURIComponent("7-23 Rue de La Kasbah, Marrakesh 40000, Morocco")}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-96 w-full border-0"
        />
      </section>
    </>
  );
}

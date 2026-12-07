import { useCopy } from "@/lib/i18n/react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { HERO, whatsappLink } from "@/lib/site";
import { SiteImg } from "./SiteImg";
import { WhatsAppIcon } from "./icons";

export function CtaBanner() {
  const copy = useCopy();
  return (
    <section className="relative isolate overflow-hidden text-secondary-foreground">
      <SiteImg name="bg-9" alt="" className="absolute inset-0 -z-10 size-full" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-navy-deep/75" />
      <div className="container-site flex flex-col items-center py-20 text-center md:py-24">
        <h2 className="max-w-3xl text-balance text-3xl font-semibold leading-tight md:text-[2.6rem]">{copy(HERO.title)}</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="xl"><Link to="/booking">{copy("Book Now")}</Link></Button>
          <Button asChild size="xl" variant="onDark"><Link to="/booking">{copy("Request a Quote")}</Link></Button>
          <Button asChild size="xl" variant="onDark"><Link to="/contact-us">{copy("Contact Us")}</Link></Button>
          <Button asChild size="xl" variant="whatsapp">
            <a href={whatsappLink(undefined, copy)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />{" "}{copy("WhatsApp")}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

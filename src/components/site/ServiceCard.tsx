import { useCopy } from "@/lib/i18n/react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { whatsappLink, type Service } from "@/lib/site";
import { SiteImg } from "./SiteImg";

type Props = { service: Service; /** "page": on the Services page itself, where the action is a quote request. */ mode?: "home" | "page" };

const linkClass = "inline-flex items-center gap-1.5 font-medium text-gold-deep underline-offset-4 hover:underline";

export function ServiceCard({ service, mode = "home" }: Props) {
  const copy = useCopy();
  return (
    <article id={service.id} className="group flex h-full scroll-mt-32 flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-shadow hover:shadow-float">
      <div className="aspect-[16/10] overflow-hidden">
        <SiteImg name={service.image} alt={copy(service.title)} className="size-full transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold">{copy(service.title)}</h3>
        <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{copy(service.text)}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          {mode === "page" && service.to !== "/airport-transfers" ? (
            <Link to="/booking" search={{ service: service.id }} className={linkClass}>{copy("Request a Quote")}{" "}<ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ) : (
            <Link to={service.to} {...(service.to === "/services" ? { hash: service.id } : {})} className={linkClass}>
              {copy(service.cta)} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
          <a href={whatsappLink(copy(service.title), copy)} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] font-medium underline-offset-4 hover:underline">{copy("Enquire on WhatsApp")}</a>
        </div>
      </div>
    </article>
  );
}

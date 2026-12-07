import { useCopy } from "@/lib/i18n/react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { SiteImg } from "./SiteImg";

export type Crumb = {
  label: string;
  to?: "/tours-and-trips" | "/blog" | "/services" | "/airport-transfers"
    | "/tours-programs-day-trips-from-casablanca"
    | "/tours-programs-day-trips-from-marrakech"
    | "/religious-tour-programs-day-trips-from-marrakech-and-casablanca";
};

type Props = { title: string; image?: string; crumbs?: Crumb[]; compact?: boolean };

/** Inner-page banner with photo, title and breadcrumb trail. */
export function PageHero({ title, image = "bg-camels", crumbs = [], compact = false }: Props) {
  const copy = useCopy();
  return (
    <section className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
      <SiteImg
        name={image}
        alt=""
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 size-full"
      />
      <div className="absolute inset-0 -z-10 bg-navy-deep/70" />
      <div
        className={`container-site flex flex-col items-center justify-center text-center ${compact ? "py-14 md:py-20" : "py-20 md:py-28"}`}
      >
        <h1 className="max-w-4xl text-balance text-3xl font-semibold leading-tight md:text-5xl">
          {copy(title)}
        </h1>
        <nav aria-label={copy("Breadcrumb")} className="mt-5">
          <ol className="flex flex-wrap items-center justify-center gap-1.5 text-[0.98rem]">
            <li>
              <Link to="/" className="hover:text-primary">{copy("Home")}</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-4 text-primary" aria-hidden="true" />
                {c.to ? (
                  <Link to={c.to} className="hover:text-primary">{copy(c.label)}</Link>
                ) : (
                  <span aria-current="page" className="text-primary">{copy(c.label)}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

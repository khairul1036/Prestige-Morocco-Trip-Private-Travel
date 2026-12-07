import { useCopy } from "@/lib/i18n/react";
import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABEL, type Tour } from "@/lib/catalog";
import { SiteImg } from "./SiteImg";

export function TourCard({ tour }: { tour: Tour }) {
  const copy = useCopy();
  const places = tour.destinations.slice(0, 4).map((place) => copy(place)).join(", ");
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-shadow hover:shadow-float">
      <Link
        to="/tours/$slug"
        params={{ slug: tour.slug }}
        className="relative block aspect-[4/3] overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <SiteImg
          name={tour.image}
          alt=""
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="size-full transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-md bg-primary px-2.5 py-1 text-sm font-medium text-primary-foreground">
          {tour.type === "day-trip" ? copy("Day Trip") : copy(CATEGORY_LABEL[tour.category])}
        </span>
        <span className="absolute bottom-3 right-3 rounded-md bg-background px-2.5 py-1 text-sm font-semibold shadow-card">{copy("Price on request")}</span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {places && (
          <p className="flex items-start gap-1.5 text-[0.95rem] text-gold-deep">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span className="line-clamp-1">{places}</span>
          </p>
        )}
        <h3 className="mt-2 text-xl font-semibold leading-snug">
          <Link
            to="/tours/$slug"
            params={{ slug: tour.slug }}
            className="transition-colors hover:text-gold-deep"
          >
            {copy(tour.title)}
          </Link>
        </h3>
        <div className="flex-1"><p className="mt-2 line-clamp-3 text-muted-foreground">{copy(tour.overview)}</p></div>
        <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-border pt-4 text-[0.95rem]">
          <div className="flex items-center gap-1.5">
            <Clock className="size-4 text-gold-deep" aria-hidden="true" />
            <dt className="sr-only">{copy("Duration")}</dt>
            <dd>{copy(tour.durationLabel)}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Navigation className="size-4 text-gold-deep" aria-hidden="true" />
            <dt className="sr-only">{copy("Departure")}</dt>
            <dd>{copy("From")}{" "}{copy(tour.departure)}</dd>
          </div>
        </dl>
        <div className="mt-5 grid grid-cols-2 gap-3 pt-1">
          <Button asChild variant="secondary" size="lg" className="h-auto min-h-10 whitespace-normal px-3 py-2 text-center">
            <Link to="/tours/$slug" params={{ slug: tour.slug }}>{copy("View Details")}</Link>
          </Button>
          <Button asChild size="lg" className="h-auto min-h-10 whitespace-normal px-3 py-2 text-center">
            <Link to="/booking" search={{ service: tour.slug }}>{copy("Book Now")}</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

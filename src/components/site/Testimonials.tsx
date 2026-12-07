import { useCopy } from "@/lib/i18n/react";
import { Quote } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { TESTIMONIALS } from "@/lib/site";

/** Customer reviews exactly as published on the original site; swipe or use the arrows. */
export function Testimonials() {
  const copy = useCopy();
  return (
    <Carousel opts={{ align: "start", loop: true }} aria-label={copy("Customer testimonials")} className="mx-auto max-w-6xl">
      <CarouselContent className="-ml-6">
        {TESTIMONIALS.map((t) => (
          <CarouselItem key={t.name} className="pl-6 md:basis-1/2">
            <figure className="flex h-full flex-col rounded-xl border border-border bg-card p-7 shadow-card">
              <Quote className="size-9 text-primary" aria-hidden="true" />
              <blockquote className="mt-4 flex-1 leading-relaxed text-muted-foreground">{copy(t.text)}</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-secondary text-lg font-semibold text-secondary-foreground">
                  {t.name.charAt(0)}
                </span>
                <span className="text-lg font-semibold">{t.name}</span>
              </figcaption>
            </figure>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="mt-8 flex justify-center gap-3">
        <CarouselPrevious className="static size-11 translate-y-0 border-primary text-foreground hover:bg-primary hover:text-primary-foreground" />
        <CarouselNext className="static size-11 translate-y-0 border-primary text-foreground hover:bg-primary hover:text-primary-foreground" />
      </div>
    </Carousel>
  );
}

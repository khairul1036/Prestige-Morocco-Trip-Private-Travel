import { useCopy } from "@/lib/i18n/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { SiteImg } from "./SiteImg";

type Props = {
  images: { name: string; alt: string }[];
  className?: string;
  layout?: "feature" | "grid";
  /** Shape of the large first photo; use a narrow one for small originals so they stay sharp. */
  featureClass?: string;
  fit?: "cover" | "contain";
};

/** Photo gallery with a fullscreen viewer: arrows, keyboard and swipe. */
export function Lightbox({ images, className, layout = "feature", featureClass = "aspect-[16/10] w-full", fit = "cover" }: Props) {
  const copy = useCopy();
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const go = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)),
    [count],
  );
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);
  const current = open === null ? undefined : images[open];
  const [first, ...rest] = images;
  if (!first) return null;

  const thumb = (img: { name: string; alt: string }, i: number, cls: string, priority = false) => (
    <button
      key={`${img.name}-${i}`}
      type="button"
      onClick={() => setOpen(i)}
      aria-label={copy("Open photo {{v0}} of {{v1}} fullscreen", { v0: i + 1, v1: count })}
      className={cn("group relative block overflow-hidden rounded-xl", cls)}
    >
      <SiteImg name={img.name} alt={img.alt} priority={priority} className={cn("size-full transition-transform duration-500", fit === "contain" ? "object-contain" : "group-hover:scale-105")} sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} />
      <span className="absolute bottom-3 right-3 inline-flex size-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-card">
        <Expand className="size-4" aria-hidden="true" />
      </span>
    </button>
  );

  return (
    <div className={className}>
      {layout === "feature" ? (
        <div className="space-y-3">
          {thumb(first, 0, featureClass, true)}
          {rest.length > 0 && (
            <div className="grid grid-cols-4 gap-3">{rest.map((img, i) => thumb(img, i + 1, "aspect-square"))}</div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{images.map((img, i) => thumb(img, i, "aspect-[4/3]"))}</div>
      )}

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          className="h-dvh max-h-none w-screen max-w-none gap-0 rounded-none border-0 bg-navy-deep p-0 sm:max-w-none sm:rounded-none [&>button]:hidden"
          onTouchStart={(e) => {
            touchX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const end = e.changedTouches[0]?.clientX;
            if (touchX.current !== null && end !== undefined && Math.abs(end - touchX.current) > 50) go(end < touchX.current ? 1 : -1);
            touchX.current = null;
          }}
        >
          <DialogTitle className="sr-only">{copy("Photo viewer")}</DialogTitle>
          <DialogDescription className="sr-only">
            {copy("Photo {{number}} of {{total}}", { number: (open ?? 0) + 1, total: count })}
          </DialogDescription>
          {current && (
            <div className="flex size-full items-center justify-center p-4 sm:p-12">
              <SiteImg name={current.name} alt={current.alt} className="max-h-full max-w-full bg-transparent object-contain" sizes="100vw" />
            </div>
          )}
          <button type="button" onClick={() => setOpen(null)} aria-label={copy("Close photo viewer")} className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-background text-foreground">
            <X className="size-5" />
          </button>
          {count > 1 && (
            <>
              <button type="button" onClick={() => go(-1)} aria-label={copy("Previous photo")} className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background text-foreground">
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={copy("Next photo")} className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background text-foreground">
                <ChevronRight className="size-5" />
              </button>
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-background px-3 py-1 text-sm text-foreground">
                {(open ?? 0) + 1} / {count}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

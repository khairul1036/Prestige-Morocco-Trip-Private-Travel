import { useState } from "react";
import { ImageOff } from "lucide-react";
import { image } from "@/lib/catalog";
import { useCopy } from "@/lib/i18n/react";
import { cn } from "@/lib/utils";

type Props = {
  name: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** Original Prestige Morocco Trip photo by name, with reserved space and a fallback if it fails. */
export function SiteImg({ name, alt, className, priority = false, sizes }: Props) {
  const img = image(name);
  const copy = useCopy();
  const description = alt && img?.alt ? copy(img.alt) : alt;
  const [failed, setFailed] = useState(false);
  if (!img || failed) {
    return (
      <div
        role="img"
        aria-label={description}
        className={cn("flex items-center justify-center bg-accent text-muted-foreground", className)}
      >
        <ImageOff className="size-6" aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={img.url}
      srcSet={img.small ? `${img.small} 640w, ${img.url} ${img.w}w` : undefined}
      width={img.w}
      height={img.h}
      alt={description}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      {...(priority ? { fetchpriority: "high" } : {})}
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("bg-accent object-cover", className)}
    />
  );
}

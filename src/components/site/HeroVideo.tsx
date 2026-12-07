import { useCopy } from "@/lib/i18n/react";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { image } from "@/lib/catalog";
import { SiteImg } from "./SiteImg";

/** The original homepage desert film behind the hero; stays still for reduced-motion visitors. */
export function HeroVideo() {
  const copy = useCopy();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const src = image("hero")?.url;

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // React does not reliably set the muted attribute, and browsers only autoplay muted video.
    video.muted = true;
    video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(() => setPlaying(true)).catch(() => undefined);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <SiteImg name="hero-poster" alt="" priority sizes="100vw" className="absolute inset-0 -z-20 size-full" />
      {src && (
        <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="absolute inset-0 -z-20 size-full object-cover">
          <source src={src} type="video/mp4" />
        </video>
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? copy("Pause background video") : copy("Play background video")}
        className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-full bg-navy-deep/60 text-secondary-foreground backdrop-blur-sm hover:bg-navy-deep"
      >
        {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
      </button>
    </>
  );
}

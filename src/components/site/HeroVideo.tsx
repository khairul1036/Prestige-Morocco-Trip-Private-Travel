import { useCopy } from "@/lib/i18n/react";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { image } from "@/lib/catalog";
import { SiteImg } from "./SiteImg";

/** The original homepage desert film behind the hero; stays still for reduced-motion visitors. */
export function HeroVideo() {
  const copy = useCopy();
  const ref = useRef<HTMLVideoElement>(null);
  const manuallyControlled = useRef(false);
  const [playing, setPlaying] = useState(false);
  const src = image("hero")?.url;

  function play(video: HTMLVideoElement, url: string) {
    if (!video.getAttribute("src")) video.src = url;
    video.muted = true;
    void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }

  useEffect(() => {
    const video = ref.current;
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (!video || !src || connection?.saveData || /2g/.test(connection?.effectiveType ?? "")
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let idleId: number | undefined;
    let timerId: number | undefined;
    const start = () => {
      if (!manuallyControlled.current) play(video, src);
    };
    const afterLoad = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(start, { timeout: 1800 });
      } else {
        timerId = window.setTimeout(start, 300);
      }
    };
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    return () => {
      window.removeEventListener("load", afterLoad);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [src]);

  function toggle() {
    const video = ref.current;
    if (!video || !src) return;
    manuallyControlled.current = true;
    if (video.paused) {
      play(video, src);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <>
      <SiteImg name="hero-poster" alt="" priority sizes="100vw" className="absolute inset-0 -z-20 size-full" />
      {src && (
        <video ref={ref} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} className="absolute inset-0 -z-20 size-full object-cover" />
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

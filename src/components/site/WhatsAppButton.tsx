import { useCopy } from "@/lib/i18n/react";
import { useRouterState } from "@tanstack/react-router";
import { getTour } from "@/lib/catalog";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const SERVICE_PAGES: Record<string, string> = {
  "/airport-transfers": "Airport Transfers",
  "/airport-transfers-booking": "Airport Transfers",
  "/for-tourists": "Services for Tourists",
  "/for-professionals": "Services for Professionals",
  "/for-family-events": "Services for Family Events",
  "/our-fleet": "Hire Car with Driver",
};

/** Floating WhatsApp button; on tour and service pages the message names that tour or service. */
export function WhatsAppButton() {
  const copy = useCopy();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const clean = pathname.replace(/\/$/, "");
  const tour = clean.startsWith("/tours/") ? getTour(clean.slice(7)) : undefined;
  const subject = tour?.title ?? SERVICE_PAGES[clean];
  // Tour pages show a booking bar at the bottom on phones, so the button sits above it there.
  const raised = Boolean(tour);
  return (
    <a
      href={whatsappLink(subject, copy)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy("Chat with us on WhatsApp")}
      title={copy("Chat with us on WhatsApp")}
      className={`group fixed right-4 z-30 inline-flex items-center gap-2 rounded-full bg-whatsapp p-3.5 text-secondary-foreground shadow-float transition-transform hover:scale-105 ${raised ? "bottom-24 lg:bottom-5" : "bottom-5"}`}
    >
      <WhatsAppIcon className="size-7" />
      <span className="hidden pr-2 text-sm font-semibold lg:group-hover:inline lg:group-focus-visible:inline">
        WhatsApp
      </span>
    </a>
  );
}

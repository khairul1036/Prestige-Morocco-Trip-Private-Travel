import { useCopy } from "@/lib/i18n/react";
import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { AUDIENCES, SITE } from "@/lib/site";
import { CATEGORIES } from "@/lib/catalog";
import { SiteImg } from "./SiteImg";
import { FacebookIcon, InstagramIcon } from "./icons";

const linkClass = "text-secondary-foreground/80 transition-colors hover:text-primary";

export function SiteFooter() {
  const copy = useCopy();
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-site grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.15fr_1.35fr]">
        <div>
          <Link to="/" aria-label={copy("{{v0}} home", { v0: SITE.name })} className="inline-block">
            <SiteImg
              name="logo-white"
              alt={copy(SITE.name)}
              className="h-24 w-auto bg-transparent object-contain"
            />
          </Link>
          <p className="mt-4 leading-relaxed text-secondary-foreground/80">
            <span className="font-semibold text-secondary-foreground">{copy(SITE.name)}</span>{" "}
            {copy(SITE.description)}
          </p>
          <ul className="mt-5 flex gap-2">
            <li>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex size-10 items-center justify-center rounded-full border border-secondary-foreground/30 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <FacebookIcon className="size-5" />
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex size-10 items-center justify-center rounded-full border border-secondary-foreground/30 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <InstagramIcon className="size-5" />
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label={copy("Quick links")}>
          <h2 className="text-xl font-semibold">{copy("Quick Link")}</h2>
          <ul className="mt-5 space-y-2.5">
            <li><Link to="/about-us" className={linkClass}>{copy("About us")}</Link></li>
            <li><Link to="/contact-us" className={linkClass}>{copy("Contact us")}</Link></li>
            <li><Link to="/services" className={linkClass}>{copy("Services")}</Link></li>
            <li><Link to="/tours-and-trips" className={linkClass}>{copy("Tours and trips")}</Link></li>
            <li><Link to="/our-fleet" className={linkClass}>{copy("Our fleet")}</Link></li>
            <li><Link to="/blog" className={linkClass}>{copy("Blog")}</Link></li>
            <li><Link to="/faq" className={linkClass}>{copy("FAQ")}</Link></li>
            <li><Link to="/terms-condistions" className={linkClass}>{copy("Terms")}</Link></li>
          </ul>
        </nav>

        <nav aria-label={copy("Tours and services")}>
          <h2 className="text-xl font-semibold">{copy("Tours & Day Trips")}</h2>
          <ul className="mt-5 space-y-2.5">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link to={c.to} className={linkClass}>{copy(c.navLabel)}</Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 text-xl font-semibold">{copy("Our Services")}</h2>
          <ul className="mt-5 space-y-2.5">
            {AUDIENCES.map((a) => (
              <li key={a.slug}>
                <Link to={`/${a.slug}`} className={linkClass}>{copy(a.title)}</Link>
              </li>
            ))}
            <li><Link to="/airport-transfers" className={linkClass}>{copy("Airport Transfers")}</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-xl font-semibold">{copy("Contact")}</h2>
          <ul className="mt-5 space-y-4">
            <li className="flex gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="text-secondary-foreground/80">{copy(SITE.address)}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <a href={SITE.phoneHref} className={linkClass}>{SITE.phoneDisplay}</a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
              <a href={`mailto:${SITE.email}`} className={`${linkClass} break-all`}>{SITE.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-secondary-foreground/15">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 pr-16 text-sm text-secondary-foreground/75 sm:flex-row">
          <p>{copy("Copyright ©2025 Prestige Morocco Trip. All rights reserved.")}</p>
          <ul className="flex gap-5">
            <li><Link to="/privacy-policy" className="hover:text-primary">{copy("Privacy Policy")}</Link></li>
            <li><Link to="/terms-condistions" className="hover:text-primary">{copy("Terms")}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

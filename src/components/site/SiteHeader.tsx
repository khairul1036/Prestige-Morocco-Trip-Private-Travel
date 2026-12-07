import { useCopy } from "@/lib/i18n/react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Clock, Mail, Menu, Phone, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { CATEGORIES, CATEGORY_LABEL } from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { SiteImg } from "./SiteImg";
import { FacebookIcon, InstagramIcon } from "./icons";
import { LanguageSwitcher } from "./LanguageSwitcher";

type NavTo =
  | "/"
  | "/about-us"
  | "/services"
  | "/tours-and-trips"
  | "/our-fleet"
  | "/blog"
  | "/faq"
  | "/contact-us"
  | "/for-tourists"
  | "/for-professionals"
  | "/for-family-events"
  | "/airport-transfers"
  | "/tours-programs-day-trips-from-casablanca"
  | "/tours-programs-day-trips-from-marrakech"
  | "/religious-tour-programs-day-trips-from-marrakech-and-casablanca";

type NavItem = {
  label: string;
  to: NavTo;
  children?: { label: string; to: NavTo; mobileLabel?: string }[];
};

const NAV: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about-us" },
  {
    label: "Services",
    to: "/services",
    children: [
      { label: "For Tourists", to: "/for-tourists" },
      { label: "For Professionals", to: "/for-professionals" },
      { label: "For Family Events", to: "/for-family-events" },
      { label: "Airport Transfers", to: "/airport-transfers" },
    ],
  },
  {
    label: "Tours & Day Trips",
    to: "/tours-and-trips",
    children: CATEGORIES.map((c) => ({
      label: c.navLabel,
      mobileLabel: CATEGORY_LABEL[c.id],
      to: c.to,
    })),
  },
  { label: "Our Fleet", to: "/our-fleet" },
  { label: "Blog", to: "/blog" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact Us", to: "/contact-us" },
];

function isActive(pathname: string, item: NavItem): boolean {
  if (item.to === "/") return pathname === "/";
  return (
    pathname.startsWith(item.to) || (item.children?.some((c) => pathname.startsWith(c.to)) ?? false)
  );
}

function DesktopItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const copy = useCopy();
  const [open, setOpen] = useState(false);
  const active = isActive(pathname, item);
  const linkClass = cn(
    "relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[1.05rem] font-medium transition-colors hover:text-gold-deep",
    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-primary after:transition-transform",
    active ? "text-gold-deep after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
  );
  if (!item.children) {
    return (
      <li>
        <Link to={item.to} className={linkClass} aria-current={active ? "page" : undefined}>
          {copy(item.label)}
        </Link>
      </li>
    );
  }
  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link to={item.to} className={linkClass} aria-current={active ? "page" : undefined}>
          {copy(item.label)}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-label={copy("{{v0}} submenu", { v0: copy(item.label) })}
          onClick={() => setOpen((v) => !v)}
          className="rounded p-1 hover:text-gold-deep"
        >
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
        </button>
      </div>
      <ul
        className={cn(
          "absolute left-0 top-full z-50 w-max min-w-72 rounded-md border-t-2 border-primary bg-popover py-2 shadow-float transition-all duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0",
        )}
      >
        {item.children.map((c) => (
          <li key={c.to}>
            <Link
              to={c.to}
              onClick={() => setOpen(false)}
              className="block px-5 py-2.5 text-[0.98rem] transition-colors hover:bg-accent hover:text-gold-deep"
              activeProps={{ className: "text-gold-deep" }}
            >
              {copy(c.label)}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

function SearchBox({ onDone }: { onDone: () => void }) {
  const copy = useCopy();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <form
      role="search"
      className="flex w-full items-center gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const term = q.trim();
        void navigate({ to: "/tours-and-trips", search: term ? { q: term } : {} });
        onDone();
      }}
    >
      <label htmlFor="site-search" className="sr-only">{copy("Search tours")}</label>
      <input
        id="site-search"
        ref={ref}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={copy("Search tours and day trips…")}
        className="h-11 w-full min-w-0 rounded-md border border-input bg-background px-4 text-base outline-hidden focus:border-primary"
      />
      <Button type="submit" size="lg" className="h-11">{copy("Search")}</Button>
    </form>
  );
}

export function SiteHeader() {
  const copy = useCopy();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const topBarRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const [desktopMenu, setDesktopMenu] = useState<boolean | null>(null);
  const [topBarHeight, setTopBarHeight] = useState(0);
  const [topBarVisible, setTopBarVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const topBar = topBarRef.current;
    if (!topBar) return;

    const measure = () => setTopBarHeight(topBar.offsetHeight);
    const observer = new ResizeObserver(measure);
    observer.observe(topBar);
    measure();

    let previousY = Math.max(0, window.scrollY);
    const updateTopBar = () => {
      const y = Math.max(0, window.scrollY);
      if (y === 0 || y < previousY) {
        setTopBarVisible(true);
      } else if (y > previousY) {
        setTopBarVisible(false);
        topBar.querySelector("details[open]")?.removeAttribute("open");
      }
      previousY = y;
    };
    window.addEventListener("scroll", updateTopBar, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateTopBar);
    };
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    const logo = logoRef.current;
    const navigation = navigationRef.current;
    const actions = actionsRef.current;
    if (!row || !logo || !navigation || !actions) return;

    const updateMenu = () => {
      const style = getComputedStyle(row);
      const available = row.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const required = logo.offsetWidth + navigation.offsetWidth + actions.offsetWidth
        + 2 * parseFloat(style.columnGap);
      const fits = required <= available;
      setDesktopMenu(fits);
      if (fits) setMenuOpen(false);
    };

    // Measure the full-width menu even while the hamburger is visible.
    const observer = new ResizeObserver(updateMenu);
    for (const element of [row, logo, navigation, actions]) observer.observe(element);
    updateMenu();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className="sticky z-40 transition-[top] duration-200 ease-out motion-reduce:transition-none"
      style={{ top: topBarVisible ? 0 : -topBarHeight }}
    >
      <div
        ref={topBarRef}
        className="relative z-10 bg-secondary text-secondary-foreground"
        onFocusCapture={() => setTopBarVisible(true)}
      >
        <div className="container-site flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5 text-sm">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <li>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 whitespace-nowrap hover:text-primary">
                <Phone className="size-4 text-primary" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="hidden sm:block">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 whitespace-nowrap hover:text-primary"
              >
                <Mail className="size-4 text-primary" aria-hidden="true" />
                {SITE.emailDisplay}
              </a>
            </li>
            <li className="hidden items-center gap-2 whitespace-nowrap md:inline-flex">
              <Clock className="size-4 text-primary" aria-hidden="true" />
              {copy(SITE.hours)}
            </li>
          </ul>
          <ul className="flex items-center gap-1">
            <li><LanguageSwitcher /></li>
            <li>
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex size-8 items-center justify-center rounded-full hover:bg-primary hover:text-primary-foreground"
              >
                <FacebookIcon className="size-4.5" />
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex size-8 items-center justify-center rounded-full hover:bg-primary hover:text-primary-foreground"
              >
                <InstagramIcon className="size-4.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative z-0 border-b border-border bg-background">
        <div ref={rowRef} className="container-site relative flex h-20 items-center justify-between gap-3 lg:h-24">
          <div ref={logoRef} className="shrink-0">
            <Link to="/" aria-label={copy("{{v0}} home", { v0: SITE.name })} className="block">
              <SiteImg
                name="logo"
                alt={copy(SITE.name)}
                priority
                className="h-16 w-auto bg-transparent object-contain lg:h-20"
              />
            </Link>
          </div>

          <div className={cn(
            "shrink-0",
            desktopMenu === null && "max-xl:pointer-events-none max-xl:invisible max-xl:absolute max-xl:size-0 max-xl:overflow-hidden",
            desktopMenu === false && "pointer-events-none invisible absolute size-0 overflow-hidden",
          )}>
            <nav
              ref={navigationRef}
              aria-label={copy("Main")}
              aria-hidden={desktopMenu === false ? true : undefined}
              {...(desktopMenu === false ? { inert: "" } : {})}
              className="w-max whitespace-nowrap"
            >
              <ul className="flex items-center gap-3">
                {NAV.map((item) => (
                  <DesktopItem key={item.to} item={item} pathname={pathname} />
                ))}
              </ul>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div ref={actionsRef} className="flex items-center gap-2">
              <button
                type="button"
                aria-label={searchOpen ? copy("Close search") : copy("Search tours")}
                aria-expanded={searchOpen}
                onClick={() => setSearchOpen((v) => !v)}
                className="inline-flex size-11 items-center justify-center rounded-full hover:bg-accent"
              >
                {searchOpen ? <X className="size-5" /> : <Search className="size-5" />}
              </button>
              <Button asChild size="xl" className="hidden px-5 sm:inline-flex">
                <Link to="/booking">{copy("Book Now")}</Link>
              </Button>
            </div>
            <button
              type="button"
              aria-label={menuOpen ? copy("Close menu") : copy("Open menu")}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((v) => !v)}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-md border border-border",
                desktopMenu === null && "xl:hidden",
                desktopMenu === true && "hidden",
              )}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-border bg-muted">
            <div className="container-site py-4">
              <SearchBox onDone={() => setSearchOpen(false)} />
            </div>
          </div>
        )}

        <div
          id="mobile-menu"
          className={cn(
            "absolute inset-x-0 top-full z-40 h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-background transition-[opacity,transform] duration-300 lg:h-[calc(100dvh-6rem)]",
            desktopMenu === null && "xl:hidden",
            desktopMenu === true && "hidden",
            menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0",
          )}
        >
          <nav aria-label={copy("Mobile")} className="container-site py-4">
            <ul className="divide-y divide-border">
              {NAV.map((item) => {
                const active = isActive(pathname, item);
                const isOpen = expanded === item.to;
                return (
                  <li key={item.to}>
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.to}
                        className={cn(
                          "min-w-0 flex-1 truncate py-3.5 text-base font-medium sm:text-lg",
                          active && "text-gold-deep",
                        )}
                      >
                        {copy(item.label)}
                      </Link>
                      {item.children && (
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-label={copy("{{v0}} submenu", { v0: copy(item.label) })}
                          onClick={() => setExpanded(isOpen ? null : item.to)}
                          className="inline-flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-accent"
                        >
                          <ChevronDown
                            className={cn("size-5 transition-transform", isOpen && "rotate-180")}
                          />
                        </button>
                      )}
                    </div>
                    {item.children && (
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows] duration-300",
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                        )}
                      >
                        <ul className={cn("overflow-hidden", !isOpen && "invisible")}>
                          {item.children.map((c) => (
                            <li key={c.to}>
                              <Link
                                to={c.to}
                                className="block truncate border-l-2 border-primary py-2.5 pl-4 text-sm text-muted-foreground hover:text-foreground sm:text-base"
                                activeProps={{ className: "text-gold-deep" }}
                              >
                                {copy(c.mobileLabel ?? c.label)}
                              </Link>
                            </li>
                          ))}
                          <li className="h-3" aria-hidden="true" />
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            <Button asChild size="xl" className="mt-6 w-full">
              <Link to="/booking">{copy("Book Now")}</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}

import { useCopy } from "@/lib/i18n/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import { SiteHeader } from "@/components/site/SiteHeader";
import { DocumentMetadata } from "@/components/site/DocumentMetadata";
import { SiteFooter } from "@/components/site/SiteFooter";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { SITE } from "@/lib/site";

const ROOT_TITLE = "Prestige Morocco Trip | Morocco Tours, Day Trips & Private Transfers";
const ROOT_DESCRIPTION =
  "Personalized Morocco tours, day trips, airport transfers and private transportation from Marrakech and Casablanca with Prestige Morocco Trip.";

const ORGANIZATION_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: SITE.name,
  url: SITE.url,
  telephone: "+212666395574",
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "7-23 Rue de La Kasbah",
    addressLocality: "Marrakesh",
    postalCode: "40000",
    addressCountry: "MA",
  },
  sameAs: [SITE.facebook, SITE.instagram],
});

function NotFoundComponent() {
  const copy = useCopy();
  return (
    <div className="bg-muted">
      <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="text-8xl font-semibold text-primary">404</p>
        <h1 className="mt-4 text-3xl font-semibold">{copy("Page not found")}</h1>
        <p className="mt-3 max-w-md text-lg text-muted-foreground">{copy("The page you're looking for doesn't exist or has been moved.")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-7 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >{copy("Go home")}</Link>
          <Link
            to="/tours-and-trips"
            className="inline-flex h-12 items-center justify-center rounded-md bg-secondary px-7 text-base font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90"
          >{copy("Explore Tours")}</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const copy = useCopy();
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">{copy("This page didn't load")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{copy("Something went wrong on our end. You can try refreshing or head back home.")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >{copy("Try again")}</button>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >{copy("Go home")}</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: ROOT_TITLE },
      { name: "description", content: ROOT_DESCRIPTION },
      { name: "author", content: SITE.name },
      { property: "og:site_name", content: SITE.name },
      { property: "og:title", content: ROOT_TITLE },
      { property: "og:description", content: ROOT_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [{ type: "application/ld+json", children: ORGANIZATION_LD }],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const copy = useCopy();
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <DocumentMetadata />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >{copy("Skip to content")}</a>
      <SiteHeader />
      <main id="main">
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </QueryClientProvider>
  );
}

## Project rules

- Site content lives in `src/content/*.json` (tours, faq, blog, legal, images) and `src/lib/site.ts`; pages read from there and never hard-code tour or business data. Why: one source keeps listings, details, booking options and sitemap consistent.
- Photos are referenced by name through `image()` / `<SiteImg name>` from `src/content/images.json`, pointing to local assets in `public/assets/`. Why: reserved dimensions and one fallback path.
- Tour filters live in the URL and go through `parseTourSearch` / `filterTours` in `src/lib/catalog.ts`. Why: listing pages and the homepage search share one behaviour.
- Form submissions are validated by the schemas in `src/lib/inquiry-schema.ts` and stored only by the server functions in `src/lib/inquiries.functions.ts`; tables have no public access. Why: customer data must not be readable from the browser.
- Route paths keep the original WordPress slugs; blog posts are served by `src/routes/$slug.tsx`. Why: preserves existing search-engine addresses.

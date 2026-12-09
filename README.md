# Prestige Morocco Trip

A multilingual travel website for exploring Morocco, planning private tours and day trips, and requesting airport transfers or private transportation.

**[Visit the live website](https://headless-toklkpzwoqp-cmsscaleup-140a.wix-site-host.com)**

## Features

- Browse tours and day trips from Marrakech and Casablanca. Share filtered listings using their URLs.
- Request tour bookings, airport transfers, and private transportation through guided forms.
- Explore the fleet, travel blog, and FAQs in English, French, or Spanish.
- Preserve original WordPress slugs and provide a sitemap for search engines.

## Technology

The site uses Astro and React with TanStack Router, TypeScript, and Tailwind CSS. Wix hosts the site, and the server validates booking and contact requests with Zod before saving them to Wix CMS.

## Local development

You need Node.js 24.22.1 or newer and npm.

```sh
npm ci
npm run dev
```

Store local environment settings in `.env` or `.env.local`. Git ignores both files. Booking and contact submissions require a connected Wix site with the `BookingRequests` and `ContactSubmissions` collections.

## Build and checks

```sh
npm run build
npm test
npm run lint
npm run i18n:check
```

## Content and routes

| Location | What belongs there |
| --- | --- |
| `src/content/` | Tour, FAQ, blog, legal, and image catalogs |
| `src/lib/site.ts` | Shared business details and site settings |
| `public/assets/` | Local photos referenced by name in `src/content/images.json` |
| `src/routes/` | Page routes, including blog posts served by `$slug.tsx` |

Tour listings and homepage search use `parseTourSearch` and `filterTours` from `src/lib/catalog.ts` to interpret the same URL filters.

## Localization

English keeps the original URLs. French and Spanish use `/fr/` and `/es/` with the same slugs, query parameters, and anchor links. The URL determines the language. The header updates the URL and stores the current language in local storage. Switching languages within a page keeps the form mounted and retains entered values.

After adding public copy, run the local translation workflow.

```sh
npm run i18n:setup
npm run i18n:translate
npm run i18n:check
```

The setup step installs Transformers.js into the ignored `.wix` directory. The first translation run downloads the open-source OPUS-MT French and Spanish models into that directory. The models run locally, keep existing translations, and generate only new or changed English strings. The site serves the generated JSON with i18next and react-i18next. It sends no translation requests while serving pages.

The translation models come from Helsinki-NLP and run with the published ONNX conversions. [English to French](https://huggingface.co/Xenova/opus-mt-en-fr), [English to Spanish](https://huggingface.co/onnx-community/opus-mt-en-es).

Use `const copy = useCopy()` and `copy("English source text")` for React copy. The extractor also reads route metadata, form messages, public tour, blog, FAQ and legal content, and image descriptions. Review generated strings in `src/locales/fr.json` and `src/locales/es.json`. Existing catalog entries take precedence over model output and overrides. Keep original slugs, query values, identifiers, and submitted booking values in the source data. The catalog check validates UTF-8 text, translation coverage, interpolation tokens, and English strings deliberately shared across languages in `scripts/localization-shared.json`.

For Wix CMS content, `src/content/wix-localization.json` is an optional export of **public** display fields. Supply a JSON array of `{ "collectionId": "...", "_id": "...", "fields": { "title": "..." } }` records with the original Wix item IDs. The generator adds each collection, item ID, and field path to `src/locales/content-index.json`. Use `localizedField` to resolve an indexed field when rendering the matching public item. The repository currently uses Wix CMS to write booking and contact submissions. Keep those collections and all other visitor records out of localization exports.

To verify page rendering, metadata, redirects, and 404s in all three languages, run `npm run i18n:smoke` against the local dev server. Pass an alternate origin with `npm run i18n:smoke -- http://localhost:4324`.

# Prestige Morocco Trip

Morocco tours, day trips, airport transfers, and private transportation built with Wix Astro, TanStack Router, React, and Tailwind CSS.

## Development

You need Node.js 24.22.1 or newer and npm.

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Localization

English keeps the original URLs. French and Spanish use `/fr/` and `/es/` with the same slugs, query parameters, and anchor links. The header stores the chosen language in local storage. A direct link to a French or Spanish page takes precedence over a saved preference.

After adding public copy, run the local translation workflow.

```sh
npm run i18n:setup
npm run i18n:translate
npm run i18n:check
```

The setup step installs Transformers.js into the ignored `.wix` directory. The first translation run downloads the open-source OPUS-MT French and Spanish models into that directory. The models run locally, keep existing translations, and generate only new or changed English strings. The site serves the generated JSON with i18next and react-i18next. It sends no translation requests while serving pages.

The translation models come from Helsinki-NLP and run with the published ONNX conversions. [English to French](https://huggingface.co/Xenova/opus-mt-en-fr), [English to Spanish](https://huggingface.co/onnx-community/opus-mt-en-es).

Use `const copy = useCopy()` and `copy("English source text")` for React copy. The extractor also reads route metadata, form messages, and the public tour, blog, FAQ, and legal catalogs. Update the existing data file when editing content. Keep original slugs, query values, identifiers, and submitted booking values in the source data. Reviewed terminology is stored in `scripts/localization-edits.json` and survives regeneration.

For Wix CMS content, `src/content/wix-localization.json` is an optional export of **public** display fields. Supply a JSON array of `{ "collectionId": "...", "_id": "...", "fields": { "title": "..." } }` records with the original Wix item IDs. The generator adds each collection, item ID, and field path to `src/locales/content-index.json`. Use `localizedField` to resolve an indexed field when rendering the matching public item. The repository currently uses Wix CMS to write booking and contact submissions. Keep those collections and all other visitor records out of localization exports.

To verify page rendering, metadata, redirects, and 404s in all three languages, run `npm run i18n:smoke` against the local dev server. Pass an alternate origin with `npm run i18n:smoke -- http://localhost:4324`.

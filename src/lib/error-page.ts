import { localePath, type Locale } from "./i18n/locales";
import { copyFrom, makeI18n } from "./i18n/messages";
import { getCatalog } from "./i18n/resources";

export async function renderErrorPage(locale: Locale = "en"): Promise<string> {
  const copy = copyFrom(makeI18n(locale, await getCatalog(locale)));
  const text = (source: string) => copy(source).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
  const heading = text("This page didn't load");
  return `<!doctype html>
<html lang="${locale}">
  <head>
    <meta charset="utf-8" />
    <title>${heading}</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>${heading}</h1>
      <p>${text("Something went wrong on our end. You can try refreshing or head back home.")}</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">${text("Try again")}</button>
        <a class="secondary" href="${localePath(locale, "/")}">${text("Go home")}</a>
      </div>
    </div>
  </body>
</html>`;
}

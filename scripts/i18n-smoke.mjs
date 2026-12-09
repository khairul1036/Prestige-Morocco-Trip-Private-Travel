import assert from "node:assert/strict";

const origin = new URL(process.argv[2] || "http://localhost:4321");
const sitemap = await fetch(new URL("/sitemap-index.xml", origin));
assert.equal(sitemap.status, 200, "sitemap status");
assert.match(sitemap.headers.get("content-type"), /xml/);
const xml = await sitemap.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url));
assert.ok(urls.length > 100, "sitemap must include tours and posts in three locales");
const cases = [
  ...urls.map((url) => ({ path: url.pathname, status: 200 })),
  ...urls.filter((url) => url.pathname !== "/").map((url) => ({
    path: url.pathname + "/?source=route-check",
    canonical: url.pathname + "?source=route-check",
  })),
  ...["", "/fr", "/es"].flatMap(prefix => [
    ...["cart", "my-account", "more", "shop"].map(slug => ({
      path: prefix + "/" + slug, status: 301, destination: prefix + "/book-online",
    })),
    { path: prefix + "/i18n-nonexistent-test-page", status: 404 },
  ]),
  ...["/fr", "/es"].map(prefix => ({
    path: prefix + "/checkout", status: 302, destination: "/checkout",
  })),
];
const failures = [];
for (let index = 0; index < cases.length; index += 6) {
  const batch = cases.slice(index, index + 6);
  const outcome = await Promise.allSettled(batch.map(async ({ path, status, destination, canonical }) => {
    const options = { redirect: "manual", signal: AbortSignal.timeout(45000) };
    const response = await fetch(new URL(path, origin), options);
    if (canonical) {
      assert.ok([301, 307, 308].includes(response.status), path + " canonical redirect status " + response.status);
      assert.equal(new URL(response.headers.get("location"), origin).href, new URL(canonical, origin).href);
      await response.arrayBuffer();
      const target = await fetch(new URL(canonical, origin), options);
      await target.arrayBuffer();
      assert.equal(target.status, 200, path + " redirect target status");
      return;
    }
    assert.equal(response.status, status, path + " status");
    if (destination) {
      const location = new URL(response.headers.get("location"), origin);
      await response.arrayBuffer();
      assert.equal(location.pathname.replace(/\/$/, ""), destination, path + " redirect");
      return;
    }
    const html = await response.text();
    const language = path.match(/^\/(fr|es)(\/|$)/)?.[1] ?? "en";
    assert.match(html, new RegExp(`<html lang="${language}"`), path + " language");
    assert.match(html, /<h1(?:\s|>)/, path + " server-rendered heading");
    assert.match(html, /<header(?:\s|>)/, path + " server-rendered header");
    if (status === 404) {
      assert.match(html, /name="robots" content="noindex"/, path + " noindex");
      return;
    }
    assert.match(html, /<title>[^<]+<\/title>/, path + " title");
    assert.match(html, /name="description" content="[^"]+"/, path + " description");
    assert.match(html, /rel="canonical"/, path + " canonical");
    if (language !== "en" && path.endsWith("/faq")) {
      assert.ok(html.includes(language === "fr" ? "Activités et visites" : "Actividades y lugares de interés"), path + " translated FAQ tab");
    }
    if (language !== "en" && path.endsWith("/tours/desert-adventure-zagora-and-draa-valley-from-marrakech")) {
      const inclusions = html.slice(html.indexOf('id="included"'), html.indexOf('id="highlights"'));
      assert.ok(inclusions.includes(language === "fr" ? "Transport privé en Mercedes-Benz Vito" : "Transporte privado en Mercedes-Benz Vito"), path + " translated tour inclusions");
    }
    for (const alternate of ["en", "fr", "es", "x-default"]) {
      assert.match(html, new RegExp(`hreflang="${alternate}"`), path + " alternates");
    }
  }));
  outcome.forEach((value, i) => {
    if (value.status === "rejected") failures.push([batch[i].path, value.reason.message]);
  });
}
for (const [path, error] of failures) console.error(path, error);
console.log(`${cases.length - failures.length}/${cases.length} localized page, redirect, and 404 checks passed.`);
if (failures.length) process.exitCode = 1;

import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { localizedMetadata } from "@/lib/i18n/metadata";
import { useCopy, useLocale } from "@/lib/i18n/react";

export function DocumentMetadata() {
  const copy = useCopy();
  const locale = useLocale();
  const matches = useRouterState({ select: (state) => state.matches });
  const href = useRouterState({ select: (state) => state.location.href });
  useEffect(() => {
    if (!matches.length) return;
    const data = localizedMetadata(matches, href, locale, copy, matches.some((match) => match.status === "notFound"));
    document.title = data.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", data.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", data.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", data.description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", data.canonical);
    document.querySelector('meta[property="og:type"]')?.setAttribute("content", data.ogType);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", data.ogLocale);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", data.canonical);
    for (const { locale: language, href: alternate } of data.alternates) {
      let link = document.querySelector<HTMLLinkElement>(`link[data-locale-alternate][hreflang="${language}"]`);
      if (!link) {
        link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = language;
        link.setAttribute("data-locale-alternate", "");
        document.head.appendChild(link);
      }
      link.href = alternate;
    }
    if (data.noindex) document.querySelectorAll("[data-locale-alternate]").forEach((link) => link.remove());
    for (const [attribute, selector, content] of [
      ["name", "robots", data.noindex ? "noindex" : null],
      ["property", "og:image", data.image],
      ["name", "twitter:image", data.image],
    ] as const) {
      let tag = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${selector}"]`);
      if (!content) { tag?.remove(); continue; }
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, selector);
        document.head.appendChild(tag);
      }
      tag.content = content;
    }
  }, [matches, href, locale, copy]);
  return null;
}


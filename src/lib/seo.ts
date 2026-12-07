import { image } from "./catalog";
import { SITE } from "./site";

type HeadInput = { title: string; description: string; path: string; image?: string; type?: string };

/** Per-page title, description, canonical URL and share tags. */
export function pageHead({ title, description, path, image: imageName, type = "website" }: HeadInput) {
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  const desc = description;
  const img = imageName ? image(imageName)?.url : undefined;
  const absolute = img ? new URL(img, SITE.url).href : undefined;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: desc },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: desc },
      { property: "og:type", content: type },
      { property: "og:url", content: `${SITE.url}${path}` },
      { name: "twitter:card", content: "summary_large_image" },
      ...(absolute
        ? [
            { property: "og:image", content: absolute },
            { name: "twitter:image", content: absolute },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: `${SITE.url}${path}` }],
  };
}

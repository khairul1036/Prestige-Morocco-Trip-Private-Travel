import { createFileRoute } from "@tanstack/react-router";
import { sitemapResponse } from "@/lib/i18n/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  server: { handlers: { GET: sitemapResponse } },
});

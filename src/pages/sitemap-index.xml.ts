import type { APIRoute } from "astro";
import { sitemapResponse } from "@/lib/i18n/sitemap";

export const GET: APIRoute = sitemapResponse;

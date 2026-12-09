import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { localePath, parseLocalePath, type Locale } from "@/lib/i18n/locales";

export function localeRewrite(locale: Locale) {
  return {
    input: ({ url }: { url: URL }) => {
      url.pathname = parseLocalePath(url.pathname).path;
      return url;
    },
    output: ({ url }: { url: URL }) => {
      url.pathname = localePath(locale, url.pathname);
      return url;
    },
  };
}

export const getRouter = (initialUrl?: string, locale?: Locale) => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();
  const language = locale ?? parseLocalePath(initialUrl ?? (
    typeof window !== "undefined" ? window.location.pathname : "/"
  )).locale;

  const router = createRouter({
    routeTree,
    trailingSlash: "never",
    rewrite: localeRewrite(language),
    ...(initialUrl
      ? { history: createMemoryHistory({ initialEntries: [initialUrl] }) }
      : {}),
    context: { queryClient },
    scrollRestoration: true,
    defaultPreload: "intent",
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};

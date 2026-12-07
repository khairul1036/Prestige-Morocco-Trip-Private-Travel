import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { localePath, parseLocalePath, type Locale } from "@/lib/i18n/locales";

export const getRouter = (initialUrl?: string, locale?: Locale) => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();
  const language = locale ?? parseLocalePath(initialUrl ?? (
    typeof window !== "undefined" ? window.location.pathname : "/"
  )).locale;

  const router = createRouter({
    routeTree,
    trailingSlash: "never",
    ...(language !== "en" && {
      rewrite: {
        input: ({ url }: { url: URL }) => {
          url.pathname = parseLocalePath(url.pathname).path;
          return url;
        },
        output: ({ url }: { url: URL }) => {
          url.pathname = localePath(language, url.pathname);
          return url;
        },
      },
    }),
    ...(initialUrl
      ? { history: createMemoryHistory({ initialEntries: [initialUrl] }) }
      : {}),
    context: { queryClient },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};

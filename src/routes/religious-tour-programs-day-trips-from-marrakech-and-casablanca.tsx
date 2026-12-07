import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { parseTourSearch } from "@/lib/catalog";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/religious-tour-programs-day-trips-from-marrakech-and-casablanca")({
  validateSearch: (search: Record<string, unknown>) => parseTourSearch(search),
  head: () =>
    pageHead({
      title: "Religious Tours from Marrakech and Casablanca",
      description: "Islamic, Jewish and Christian heritage tour programs across Morocco from Marrakech and Casablanca.",
      path: "/religious-tour-programs-day-trips-from-marrakech-and-casablanca/",
      image: "cat-religious",
    }),
  component: Page,
});

function Page() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CategoryPage
      id="religious"
      filters={filters}
      onChange={(next) => void navigate({ to: ".", search: next, replace: true, resetScroll: false })}
    />
  );
}

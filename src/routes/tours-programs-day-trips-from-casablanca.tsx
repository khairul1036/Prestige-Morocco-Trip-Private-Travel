import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { parseTourSearch } from "@/lib/catalog";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tours-programs-day-trips-from-casablanca")({
  validateSearch: (search: Record<string, unknown>) => parseTourSearch(search),
  head: () =>
    pageHead({
      title: "Tours & Day Trips from Casablanca",
      description: "Tour programs and one-day trips from Casablanca: imperial cities, the blue city, desert adventures, Rabat and more.",
      path: "/tours-programs-day-trips-from-casablanca/",
      image: "cat-casablanca",
    }),
  component: Page,
});

function Page() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CategoryPage
      id="casablanca"
      filters={filters}
      onChange={(next) => void navigate({ to: ".", search: next, replace: true, resetScroll: false })}
    />
  );
}

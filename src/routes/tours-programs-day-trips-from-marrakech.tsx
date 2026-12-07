import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/site/CategoryPage";
import { parseTourSearch } from "@/lib/catalog";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tours-programs-day-trips-from-marrakech")({
  validateSearch: (search: Record<string, unknown>) => parseTourSearch(search),
  head: () =>
    pageHead({
      title: "Tours & Day Trips from Marrakech",
      description: "Tour programs and one-day trips from Marrakech: desert adventures, the Atlas Mountains, Essaouira, Ouzoud waterfalls and more.",
      path: "/tours-programs-day-trips-from-marrakech/",
      image: "cat-marrakech",
    }),
  component: Page,
});

function Page() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CategoryPage
      id="marrakech"
      filters={filters}
      onChange={(next) => void navigate({ to: ".", search: next, replace: true, resetScroll: false })}
    />
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { AudiencePage } from "@/components/site/AudiencePage";
import { AUDIENCES } from "@/lib/site";
import { pageHead } from "@/lib/seo";

const audience = AUDIENCES[2]!;

export const Route = createFileRoute("/for-family-events")({
  head: () => pageHead({ title: audience.title, description: audience.text, path: "/for-family-events/" }),
  component: () => <AudiencePage audience={audience} />,
});

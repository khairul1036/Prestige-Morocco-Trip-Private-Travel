import { createFileRoute } from "@tanstack/react-router";
import { AudiencePage } from "@/components/site/AudiencePage";
import { AUDIENCES } from "@/lib/site";
import { pageHead } from "@/lib/seo";

const audience = AUDIENCES[1]!;

export const Route = createFileRoute("/for-professionals")({
  head: () => pageHead({ title: audience.title, description: audience.text, path: "/for-professionals/" }),
  component: () => <AudiencePage audience={audience} />,
});

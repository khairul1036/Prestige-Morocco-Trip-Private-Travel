import { createFileRoute } from "@tanstack/react-router";
import { AudiencePage } from "@/components/site/AudiencePage";
import { AUDIENCES } from "@/lib/site";
import { pageHead } from "@/lib/seo";

const audience = AUDIENCES[0]!;

export const Route = createFileRoute("/for-tourists")({
  head: () => pageHead({ title: audience.title, description: audience.text, path: "/for-tourists/" }),
  component: () => <AudiencePage audience={audience} />,
});

import { useCopy } from "@/lib/i18n/react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { RichBlocks, type Block } from "@/components/site/RichBlocks";
import { pageHead } from "@/lib/seo";
import legal from "@/content/legal.json";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead({
      title: "Privacy Policy",
      description: "How Prestige Morocco Trip collects, uses and retains personal data on this website.",
      path: "/privacy-policy/",
    }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  return (
    <>
      <PageHero compact title={copy("Privacy Policy")} crumbs={[{ label: "Privacy Policy" }]} />
      <section className="container-site max-w-4xl py-14 lg:py-16">
        <RichBlocks blocks={legal.privacy as Block[]} />
      </section>
    </>
  );
}

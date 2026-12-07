import { useCopy } from "@/lib/i18n/react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { RichBlocks, type Block } from "@/components/site/RichBlocks";
import { pageHead } from "@/lib/seo";
import legal from "@/content/legal.json";

export const Route = createFileRoute("/terms-condistions")({
  head: () =>
    pageHead({
      title: "Terms & Conditions",
      description: "Terms and conditions governing the use of the Prestige Morocco Trip website and the booking of tours and services.",
      path: "/terms-condistions/",
    }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  return (
    <>
      <PageHero compact title={copy("Terms & Conditions")} crumbs={[{ label: "Terms & Conditions" }]} />
      <section className="container-site max-w-4xl py-14 lg:py-16">
        <RichBlocks blocks={legal.terms as Block[]} />
      </section>
    </>
  );
}

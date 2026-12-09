import { useCopy } from "@/lib/i18n/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { pageHead } from "@/lib/seo";
import faqData from "@/content/faq.json";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageHead({
      title: "Frequently Asked Questions",
      description: "Answers about accommodation, shopping, activities, food, safety, transportation, customs, health and currency when travelling in Morocco.",
      path: "/faq/",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqData.flatMap((c) =>
            c.items.map((i) => ({
              "@type": "Question",
              name: i.q,
              acceptedAnswer: { "@type": "Answer", text: i.a.join(" ") },
            })),
          ),
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  const copy = useCopy();
  const first = faqData[0]?.category ?? "";
  return (
    <>
      <PageHero title={copy("FAQ")} crumbs={[{ label: "FAQ" }]} />
      <section className="container-site max-w-5xl py-16 lg:py-20">
        <div className="mb-10 text-center">
          <p className="eyebrow">{copy("FAQ'S")}</p>
          <h2 className="mt-1 text-3xl font-semibold md:text-[2.4rem]">{copy("Frequently Asked Questions")}</h2>
        </div>
        <Tabs defaultValue={first}>
          <TabsList className="flex h-auto flex-wrap justify-center gap-2 bg-transparent p-0">
            {faqData.map((c) => (
              <TabsTrigger
                key={c.category}
                value={c.category}
                className="rounded-full border border-border px-4 py-2.5 text-base data-[state=active]:border-secondary data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground"
              >
                {copy(c.category)}
              </TabsTrigger>
            ))}
          </TabsList>
          {faqData.map((c) => (
            <TabsContent key={c.category} value={c.category} className="mt-8">
              <h3 className="sr-only">{copy(c.category)}</h3>
              <Accordion type="single" collapsible className="space-y-3">
                {c.items.map((item) => (
                  <AccordionItem key={item.q} value={item.q} className="rounded-xl border border-border bg-card px-5 shadow-card data-[state=open]:border-primary">
                    <AccordionTrigger className="py-5 text-left text-lg font-semibold hover:text-gold-deep hover:no-underline">
                      {copy(item.q)}
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 pb-5 text-lg leading-relaxed text-muted-foreground">
                      {item.a.map((p) => (
                        <p key={p.slice(0, 50)}>{copy(p)}</p>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          ))}
        </Tabs>
        <div className="mt-12 rounded-xl bg-muted p-8 text-center">
          <p className="text-xl font-semibold">{copy("Still have a question?")}</p>
          <Button asChild size="xl" className="mt-4"><Link to="/contact-us">{copy("Contact Us")}</Link></Button>
        </div>
      </section>
    </>
  );
}

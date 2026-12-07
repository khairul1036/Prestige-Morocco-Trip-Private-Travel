import { LANGUAGES } from "@/lib/i18n/locales";
import { useCopy, useLocale } from "@/lib/i18n/react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { RichBlocks, type Block } from "@/components/site/RichBlocks";
import { SiteImg } from "@/components/site/SiteImg";
import { SITE } from "@/lib/site";
import { pageHead } from "@/lib/seo";
import blogData from "@/content/blog.json";

// Blog articles keep their original top-level addresses, e.g. /unlocking-the-wonders-…/
export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const post = blogData.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return { meta: [{ title: "Page not found | Prestige Morocco Trip" }, { name: "robots", content: "noindex" }] };
    const base = pageHead({ title: post.title, description: post.excerpt, path: `/${post.slug}/`, type: "article" });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            datePublished: post.date,
            author: { "@type": "Organization", name: SITE.name },
          }),
        },
      ],
    };
  },
  component: Page,
});

function Page() {
  const copy = useCopy();
  const { post } = Route.useLoaderData();
  const others = blogData.filter((p) => p.slug !== post.slug);
  const date = new Date(`${post.date}T00:00:00Z`).toLocaleDateString(LANGUAGES[useLocale()].intl, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <PageHero compact title={copy(post.title)} crumbs={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />
      <article className="container-site max-w-4xl py-14 lg:py-16">
        <SiteImg name={post.image} alt={copy(post.title)} priority className="aspect-[16/9] w-full rounded-xl" sizes="(min-width: 900px) 860px, 100vw" />
        <p className="mt-6 flex items-center gap-2 text-gold-deep">
          <CalendarDays className="size-4" aria-hidden="true" />
          <time dateTime={post.date}>{date}</time>
        </p>
        <RichBlocks blocks={post.blocks as Block[]} />
        <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-8">
          <Button asChild size="xl"><Link to="/tours-and-trips">{copy("Explore Tours")}</Link></Button>
          <Button asChild size="xl" variant="outline"><Link to="/blog">{copy("Back to Blog")}</Link></Button>
        </div>
      </article>
      {others.length > 0 && (
        <section className="bg-muted py-16">
          <div className="container-site max-w-4xl">
            <h2 className="mb-6 text-2xl font-semibold md:text-3xl">{copy("Related Articles")}</h2>
            <ul className="grid gap-6">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link to="/$slug" params={{ slug: p.slug }} className="group grid gap-4 overflow-hidden rounded-xl border border-border bg-card shadow-card sm:grid-cols-[14rem_1fr]">
                    <SiteImg name={p.image} alt="" className="aspect-[16/9] size-full sm:aspect-auto" sizes="14rem" />
                    <span className="block p-5">
                      <span className="block text-xl font-semibold group-hover:text-gold-deep">{copy(p.title)}</span>
                      <span className="mt-2 block text-muted-foreground">{copy(p.excerpt)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}

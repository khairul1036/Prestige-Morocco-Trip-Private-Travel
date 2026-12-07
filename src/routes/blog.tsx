import { useCopy } from "@/lib/i18n/react";
import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, SearchX } from "lucide-react";
import { inputClass } from "@/components/site/form-kit";
import { PageHero } from "@/components/site/PageHero";
import { SiteImg } from "@/components/site/SiteImg";
import { pageHead } from "@/lib/seo";
import blogData from "@/content/blog.json";

export const Route = createFileRoute("/blog")({
  head: () =>
    pageHead({
      title: "Our Blog",
      description: "Travel inspiration from Prestige Morocco Trip: top destinations in Morocco and affordable Morocco travel.",
      path: "/blog/",
    }),
  component: Page,
});

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function Page() {
  const copy = useCopy();
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const posts = blogData.filter((p) =>
    !term || [p.title, p.excerpt, copy(p.title), copy(p.excerpt)].join(" ").toLowerCase().includes(term),
  );
  return (
    <>
      <PageHero title={copy("Blog")} crumbs={[{ label: "Blog" }]} />
      <section className="container-site py-16 lg:py-20">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-3xl font-semibold md:text-[2.4rem]">{copy("Our Blog")}</h2>
          <label className="flex w-full flex-col gap-1.5 sm:w-80">
            <span className="text-sm font-medium">{copy("Search articles")}</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={copy("Search…")} className={inputClass} />
          </label>
        </div>
        {posts.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-muted px-6 py-14 text-center">
            <SearchX className="size-10 text-gold-deep" aria-hidden="true" />
            <p className="mt-4 text-xl font-semibold">{copy("No articles match your search")}</p>
          </div>
        ) : (
          <ul className="grid gap-7 md:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card">
                  <Link to="/$slug" params={{ slug: post.slug }} tabIndex={-1} aria-hidden="true" className="block aspect-[16/9] overflow-hidden">
                    <SiteImg name={post.image} alt="" className="size-full transition-transform duration-500 group-hover:scale-105" sizes="(min-width: 768px) 50vw, 100vw" />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-2 text-[0.95rem] text-gold-deep">
                      <CalendarDays className="size-4" aria-hidden="true" />
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold leading-snug">
                      <Link to="/$slug" params={{ slug: post.slug }} className="hover:text-gold-deep">{copy(post.title)}</Link>
                    </h3>
                    <p className="mt-2 flex-1 text-muted-foreground">{copy(post.excerpt)}</p>
                    <Link to="/$slug" params={{ slug: post.slug }} className="mt-4 inline-flex items-center gap-1.5 font-medium text-gold-deep underline-offset-4 hover:underline">{copy("Read More")}{" "}<ArrowRight className="size-4" aria-hidden="true" />
                      <span className="sr-only">: {copy(post.title)}</span>
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

import { useCopy } from "@/lib/i18n/react";
import { SiteImg } from "./SiteImg";

export type Block =
  | { t: "h2" | "h3" | "p" | "li"; text: string }
  | { t: "img"; alt: string; src: string };

/** Renders original article and legal text (headings, paragraphs, lists, photos) unchanged. */
export function RichBlocks({ blocks }: { blocks: Block[] }) {
  const copy = useCopy();
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = (key: string) => {
    if (list.length === 0) return;
    out.push(
      <ul key={key} className="my-4 list-disc space-y-2 pl-6 marker:text-primary">
        {list.map((item, i) => (
          <li key={i}>{copy(item)}</li>
        ))}
      </ul>,
    );
    list = [];
  };
  blocks.forEach((b, i) => {
    if (b.t === "li") {
      list.push(b.text);
      return;
    }
    flush(`ul-${i}`);
    if (b.t === "h2") out.push(<h2 key={i} className="mt-10 text-2xl font-semibold text-foreground md:text-3xl">{copy(b.text)}</h2>);
    else if (b.t === "h3") out.push(<h3 key={i} className="mt-8 text-xl font-semibold text-foreground md:text-2xl">{copy(b.text)}</h3>);
    else if (b.t === "p") out.push(<p key={i} className="my-4">{copy(b.text)}</p>);
    else if (b.t === "img") out.push(<SiteImg key={i} name={b.src} alt={copy(b.alt)} className="my-6 max-h-[36rem] w-full rounded-xl" sizes="(min-width: 900px) 800px, 100vw" />);
  });
  flush("ul-end");
  return <div className="text-lg leading-relaxed text-muted-foreground">{out}</div>;
}

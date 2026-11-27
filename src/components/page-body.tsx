import { TinaMarkdown } from "tinacms/dist/rich-text";

import type { PageData } from "@/lib/content";

// Tina's rich-text output has no typography plugin behind it, so the element
// styles the theme relies on are declared here (see docs/design.md).
const richTextClasses = [
  "mt-8 space-y-5 text-[0.975rem] leading-relaxed",
  "[&_h2]:font-display [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:leading-snug [&_h2]:tracking-tight",
  "[&_h3]:font-display [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:tracking-tight",
  "[&_h4]:mt-6 [&_h4]:font-semibold",
  "[&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5",
  "[&_a]:decoration-clay [&_a]:underline [&_a]:underline-offset-4",
  "[&_blockquote]:border-clay [&_blockquote]:border-l-2 [&_blockquote]:pl-5 [&_blockquote]:text-muted-foreground [&_blockquote]:italic",
  "[&_hr]:my-12",
  "[&_img]:w-full",
].join(" ");

/** Renders one CMS document: title, meta description and rich-text body. */
export function PageBody({ page }: { page: PageData }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-16 sm:py-24">
      <h1 className="font-display text-4xl leading-[1.06] tracking-tight text-balance sm:text-5xl">
        {page.title}
      </h1>
      {page.description ? (
        <p className="text-muted-foreground mt-5 max-w-2xl text-lg leading-relaxed text-balance">
          {page.description}
        </p>
      ) : null}
      <div className={richTextClasses}>
        <TinaMarkdown content={page.body} />
      </div>
    </article>
  );
}

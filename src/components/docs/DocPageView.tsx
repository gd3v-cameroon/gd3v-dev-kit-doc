import type { DocBlock, DocPage, DocSection } from "../../types/docs";
import { getAdjacentPages, getPage } from "../../content";
import { ApiTable } from "./ApiTable";
import { Callout } from "./Callout";
import { CodeBlock } from "./CodeBlock";
import { DemoStage } from "./DemoStage";
import { LinksBlock } from "./LinksBlock";
import { Pager } from "./Pager";
import { PageHeader } from "./PageHeader";
import { RichText } from "./RichText";
import { TableOfContents } from "../layout/TableOfContents";

function Block({ block }: { block: DocBlock }) {
  switch (block.type) {
    case "prose":
      return (
        <div className="space-y-3">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[70ch] text-[14px] leading-relaxed text-text-secondary">
              <RichText text={paragraph} />
            </p>
          ))}
        </div>
      );

    case "bullets":
      return (
        <ul className="max-w-[70ch] list-disc space-y-2 pl-5 marker:text-docs-link">
          {block.items.map((item) => (
            <li key={item} className="text-[14px] leading-relaxed text-text-secondary">
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol className="max-w-[72ch] space-y-4">
          {block.items.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3">
              <span className="pt-0.5 font-mono text-[12px] text-text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-[14px] font-medium text-foreground">{item.title}</span>
                {item.body ? (
                  <span className="mt-1 block text-[13.5px] leading-relaxed text-text-secondary">
                    <RichText text={item.body} />
                  </span>
                ) : null}
              </span>
            </li>
          ))}
        </ol>
      );

    case "code":
      return (
        <CodeBlock
          code={block.code}
          title={block.title ?? "Example"}
          language={block.language ?? "tsx"}
        />
      );

    case "demo":
      return <DemoStage demo={block} />;

    case "api":
      return <ApiTable group={block} />;

    case "callout":
      return <Callout callout={block} />;

    case "links":
      return <LinksBlock items={block.items} />;

    default:
      return null;
  }
}

function Section({ section, first }: { section: DocSection; first: boolean }) {
  return (
    <section
      id={section.id}
      className={`scroll-mt-24 ${first ? "" : "border-t border-border pt-8"} mt-10`}
    >
      <h2 className="docs-display text-[20px] font-semibold text-foreground">{section.title}</h2>
      <div className="mt-4 space-y-5">
        {section.blocks.map((block, index) => (
          <Block key={`${section.id}-${index}`} block={block} />
        ))}
      </div>
    </section>
  );
}

function relatedItems(page: DocPage) {
  if (!page.related?.length) return [];
  return page.related
    .map((path) => {
      const slug = path.replace(/^\//, "");
      const target = getPage(slug);
      if (!target) return null;
      return {
        label: target.title,
        to: path,
        description: target.summary,
      };
    })
    .filter((item): item is { label: string; to: string; description: string } => Boolean(item));
}

export function DocPageView({ page }: { page: DocPage }) {
  const { previous, next } = getAdjacentPages(page.slug);
  const related = relatedItems(page);

  return (
    <div className="mx-auto flex w-full max-w-[1120px] gap-10 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 xl:px-10">
      <article className="mx-auto min-w-0 max-w-[780px] flex-1 xl:mx-0">
        <PageHeader page={page} />

        <div className="mt-8">
          {page.sections.map((section, index) => (
            <Section key={section.id} section={section} first={index === 0} />
          ))}
        </div>

        {related.length > 0 ? (
          <section className="mt-12">
            <h2 className="docs-display text-[20px] font-semibold text-foreground">Related docs</h2>
            <div className="mt-4">
              <LinksBlock items={related} />
            </div>
          </section>
        ) : null}

        <Pager previous={previous} next={next} />
      </article>

      <TableOfContents key={page.slug} sections={page.sections} />
    </div>
  );
}

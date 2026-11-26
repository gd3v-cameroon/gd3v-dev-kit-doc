import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import type { DocSection } from "../../types/docs";

function useActiveSection(idsKey: string) {
  const [active, setActive] = useState(() => idsKey.split("|")[0] ?? "");

  useEffect(() => {
    const ids = idsKey.split("|").filter(Boolean);
    if (ids.length === 0) return;

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-88px 0px -62% 0px", threshold: [0, 0.2, 1] }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [idsKey]);

  return active;
}

export function TableOfContents({ sections }: { sections: DocSection[] }) {
  const idsKey = sections.map((section) => section.id).join("|");
  const active = useActiveSection(idsKey);

  if (sections.length < 2) return null;

  return (
    <aside className="sticky top-[calc(var(--docs-header)+36px)] hidden max-h-[calc(100vh-var(--docs-header)-72px)] w-[196px] shrink-0 overflow-y-auto pb-8 xl:block docs-no-scrollbar">
      <p className="mb-3 text-[12px] font-semibold text-foreground">On this page</p>
      <nav aria-label="On this page" className="space-y-0.5">
        {sections.map((section) => (
          <button
            key={section.id}
            type="button"
            data-active={active === section.id}
            className="docs-toc-link w-full text-left"
            onClick={() => {
              document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            {section.title}
          </button>
        ))}
      </nav>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="mt-5 inline-flex min-h-11 items-center gap-1.5 border-t border-border pt-4 text-[12px] text-text-muted transition-colors hover:text-foreground"
      >
        <ArrowUp size={13} strokeWidth={1.8} aria-hidden="true" />
        Back to top
      </button>
    </aside>
  );
}

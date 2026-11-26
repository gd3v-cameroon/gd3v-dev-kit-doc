import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { LinkItem } from "../../types/docs";

export function LinksBlock({ items }: { items: LinkItem[] }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li key={item.to}>
          <Link
            to={item.to}
            className="group flex min-h-14 items-start justify-between gap-4 py-3 no-underline"
          >
            <span className="min-w-0">
              <span className="block text-[14px] font-medium text-foreground transition-colors group-hover:text-docs-link">
                {item.label}
              </span>
              {item.description ? (
                <span className="mt-0.5 block text-[13px] leading-relaxed text-text-secondary">
                  {item.description}
                </span>
              ) : null}
            </span>
            <ArrowUpRight
              size={16}
              strokeWidth={1.8}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-text-muted transition-colors group-hover:text-docs-link"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

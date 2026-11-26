import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { SearchRecord } from "../../types/docs";

export function SearchResultRow({
  record,
  active = false,
  id,
  onMouseEnter,
  onSelect,
}: {
  record: SearchRecord;
  active?: boolean;
  id?: string;
  onMouseEnter?: () => void;
  onSelect?: () => void;
}) {
  const path = record.slug ? `/${record.slug}` : "/";

  return (
    <Link
      to={path}
      id={id}
      onMouseEnter={onMouseEnter}
      onClick={onSelect}
      className={`group flex min-h-16 items-start justify-between gap-4 rounded-lg px-3 py-2.5 no-underline transition-colors ${
        active ? "bg-surface-secondary" : "hover:bg-surface-secondary/70"
      }`}
    >
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-text-muted">
          <span>{record.packageLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{record.group}</span>
        </span>
        <span className="mt-0.5 block text-[13px] font-medium text-foreground transition-colors group-hover:text-docs-link">
          {record.title}
        </span>
        <span className="mt-0.5 block line-clamp-2 text-[12px] leading-relaxed text-text-secondary">
          {record.summary}
        </span>
      </span>
      <ArrowUpRight
        size={15}
        strokeWidth={1.8}
        aria-hidden="true"
        className="mt-1 shrink-0 text-text-muted transition-colors group-hover:text-docs-link"
      />
    </Link>
  );
}

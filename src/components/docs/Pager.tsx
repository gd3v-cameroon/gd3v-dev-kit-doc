import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { DocPage } from "../../types/docs";

export function Pager({ previous, next }: { previous: DocPage | null; next: DocPage | null }) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Previous and next pages"
      className="mt-12 grid gap-4 border-t border-border pt-6 sm:grid-cols-2"
    >
      {previous ? (
        <Link
          to={`/${previous.slug}`}
          className="group flex min-h-11 items-start gap-2 no-underline"
        >
          <ArrowLeft
            size={15}
            strokeWidth={1.8}
            aria-hidden="true"
            className="mt-1 shrink-0 text-text-muted transition-colors group-hover:text-foreground"
          />
          <span>
            <span className="block text-[11px] text-text-muted">Previous</span>
            <span className="block text-[13px] font-medium text-foreground transition-colors group-hover:text-docs-link">
              {previous.title}
            </span>
          </span>
        </Link>
      ) : (
        <span />
      )}

      {next ? (
        <Link
          to={`/${next.slug}`}
          className="group flex min-h-11 items-start justify-end gap-2 text-right no-underline sm:col-start-2"
        >
          <span>
            <span className="block text-[11px] text-text-muted">Next</span>
            <span className="block text-[13px] font-medium text-foreground transition-colors group-hover:text-docs-link">
              {next.title}
            </span>
          </span>
          <ArrowRight
            size={15}
            strokeWidth={1.8}
            aria-hidden="true"
            className="mt-1 shrink-0 text-text-muted transition-colors group-hover:text-foreground"
          />
        </Link>
      ) : null}
    </nav>
  );
}

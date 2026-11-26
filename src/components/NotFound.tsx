import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[720px] px-4 py-16 sm:px-6">
      <p className="font-mono text-[12px] text-text-muted">404</p>
      <h1 className="docs-display mt-3 text-[32px] font-semibold leading-[1.1] text-foreground sm:text-[40px]">
        That page does not exist
      </h1>
      <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-text-secondary">
        The URL may be outdated. Search the docs, or start from the overview.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          to="/search"
          className="inline-flex min-h-11 items-center rounded-lg bg-docs-action px-4 text-[13px] font-medium text-docs-action-text no-underline"
        >
          Search the docs
        </Link>
        <Link
          to="/"
          className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 text-[13px] font-medium text-foreground no-underline hover:bg-surface"
        >
          Go to overview
        </Link>
      </div>
    </div>
  );
}

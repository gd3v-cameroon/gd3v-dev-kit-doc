import { Link } from "react-router-dom";
import type { DocPage } from "../../types/docs";
import { PACKAGE_LABELS } from "../../content/nav";

function packageHome(page: DocPage) {
  if (page.packageId === "start") return "/";
  if (page.packageId === "guides") return null;
  return `/${page.packageId}`;
}

export function PageHeader({ page }: { page: DocPage }) {
  const home = packageHome(page);
  const packageLabel = PACKAGE_LABELS[page.packageId] ?? page.packageId;
  const showGroup = page.group !== "Overview" && page.group !== packageLabel;

  return (
    <header>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[12px] text-text-muted">
        <Link to="/" className="rounded-sm no-underline transition-colors hover:text-foreground">
          Docs
        </Link>
        <span aria-hidden="true">/</span>
        {home ? (
          <Link to={home} className="rounded-sm no-underline transition-colors hover:text-foreground">
            {packageLabel}
          </Link>
        ) : (
          <span>{packageLabel}</span>
        )}
        {showGroup ? (
          <>
            <span aria-hidden="true">/</span>
            <span>{page.group}</span>
          </>
        ) : null}
      </nav>

      <h1 className="docs-display mt-4 text-[32px] font-semibold leading-[1.08] text-foreground sm:text-[38px]">
        {page.title}
      </h1>

      <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-text-secondary">
        {page.summary}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-text-muted">
        {page.environment ? <span>{page.environment}</span> : null}
        {page.environment ? <span aria-hidden="true">·</span> : null}
        <span>v0.1.0</span>
      </div>
    </header>
  );
}

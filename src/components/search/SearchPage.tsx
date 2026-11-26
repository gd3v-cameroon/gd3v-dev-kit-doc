import { Link, useSearchParams } from "react-router-dom";
import { useSearch } from "@gd3v/hooks";
import { SearchBar } from "@gd3v/ui";
import { SEARCH_RECORDS } from "../../content";
import { PACKAGE_LABELS } from "../../content/nav";
import { SearchResultRow } from "./SearchResultRow";

const ACCESSORS = [
  { accessor: "title", priority: 5 },
  { accessor: "keywordsText", priority: 3 },
  { accessor: "exportsText", priority: 2 },
  "summary",
  "packageLabel",
  "group",
];

const PACKAGE_FILTERS = [
  { id: "all", label: "All" },
  { id: "start", label: "Start" },
  { id: "guides", label: "Guides" },
  { id: "cli", label: "CLI" },
  { id: "ui", label: "UI" },
  { id: "hooks", label: "Hooks" },
  { id: "utils", label: "Utils" },
];

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const packageFilter = params.get("package") ?? "all";

  const filteredRecords =
    packageFilter === "all"
      ? SEARCH_RECORDS
      : SEARCH_RECORDS.filter((record) => record.packageId === packageFilter);

  const { results } = useSearch(filteredRecords, {
    accessors: ACCESSORS,
    query,
    limit: 60,
  });

  const display = query.trim() ? results : filteredRecords;
  const count = display.length;

  function update(nextQuery: string, nextPackage: string) {
    const next = new URLSearchParams();
    if (nextQuery.trim()) next.set("q", nextQuery.trim());
    if (nextPackage !== "all") next.set("package", nextPackage);
    setParams(next, { replace: true });
  }

  return (
    <div className="mx-auto w-full max-w-[880px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-text-muted">
        <Link to="/" className="rounded-sm no-underline transition-colors hover:text-foreground">
          Docs
        </Link>
        <span aria-hidden="true">/</span>
        <span>Search</span>
      </nav>

      <h1 className="docs-display mt-4 text-[32px] font-semibold leading-[1.08] text-foreground sm:text-[38px]">
        Search the docs
      </h1>
      <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-text-secondary">
        Find a component, hook, utility, CLI flag, or guide. Results include the package and the
        section they belong to.
      </p>

      <div className="mt-6">
        <SearchBar
          value={query}
          onChange={(value) => update(value, packageFilter)}
          placeholder="Search components, hooks, utilities, and guides"
          autoFocus
          action={
            query ? (
              <button
                type="button"
                onClick={() => update("", packageFilter)}
                className="min-h-8 text-[11px] text-text-muted hover:text-foreground"
              >
                Clear
              </button>
            ) : null
          }
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter by package">
        {PACKAGE_FILTERS.map((filter) => {
          const active = packageFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => update(query, filter.id)}
              aria-pressed={active}
              className={`inline-flex min-h-11 items-center rounded-lg border px-2.5 text-[12px] transition-colors ${
                active
                  ? "border-border-strong bg-surface-secondary font-medium text-foreground"
                  : "border-transparent text-text-secondary hover:border-border hover:bg-surface"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-b border-border pb-2">
        <p className="text-[12px] text-text-muted" aria-live="polite">
          {count} {count === 1 ? "result" : "results"}
          {query.trim() ? ` for “${query.trim()}”` : ""}
          {packageFilter !== "all" ? ` in ${PACKAGE_LABELS[packageFilter] ?? packageFilter}` : ""}
        </p>
        {packageFilter !== "all" ? (
          <button
            type="button"
            onClick={() => update(query, "all")}
            className="text-[11px] text-text-secondary hover:text-foreground"
          >
            Clear package filter
          </button>
        ) : null}
      </div>

      {display.length > 0 ? (
        <ul className="mt-2">
          {display.map((record) => (
            <li key={record.slug || "overview"} className="border-b border-border last:border-b-0">
              <SearchResultRow record={record} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-14 text-center">
          <p className="text-[14px] font-medium text-foreground">No results for “{query}”</p>
          <p className="mt-1 text-[13px] text-text-secondary">
            Try a shorter term, or browse a package from the sidebar.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link
              to="/ui"
              className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-[12px] font-medium text-foreground hover:bg-surface"
            >
              Browse UI
            </Link>
            <Link
              to="/hooks"
              className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-[12px] font-medium text-foreground hover:bg-surface"
            >
              Browse hooks
            </Link>
            <Link
              to="/utils"
              className="inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-[12px] font-medium text-foreground hover:bg-surface"
            >
              Browse utils
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

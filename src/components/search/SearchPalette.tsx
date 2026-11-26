import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSearch } from "@gd3v/hooks";
import { SEARCH_RECORDS } from "../../content";
import { SearchResultRow } from "./SearchResultRow";

const ACCESSORS = [
  { accessor: "title", priority: 5 },
  { accessor: "keywordsText", priority: 3 },
  { accessor: "exportsText", priority: 2 },
  "summary",
  "packageLabel",
  "group",
];

export function SearchPalette({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const { results } = useSearch(SEARCH_RECORDS, {
    accessors: ACCESSORS,
    query,
    limit: 40,
  });

  const visible = query.trim() ? results.slice(0, 12) : SEARCH_RECORDS.slice(0, 8);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => inputRef.current?.focus(), 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, []);

  useEffect(() => {
    document.getElementById(`search-result-${activeIndex}`)?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  function openFullSearch() {
    const suffix = query.trim() ? `?q=${encodeURIComponent(query.trim())}` : "";
    onClose();
    navigate(`/search${suffix}`);
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[8vh] sm:pt-[12vh]" role="presentation">
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-[var(--overlay)]"
        aria-label="Close search"
        tabIndex={-1}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
        className="relative w-full max-w-[640px] overflow-hidden rounded-[10px] border border-border bg-background"
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-2">
          <Search size={18} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActiveIndex((index) => (visible.length === 0 ? 0 : (index + 1) % visible.length));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActiveIndex((index) =>
                  visible.length === 0 ? 0 : (index - 1 + visible.length) % visible.length
                );
              } else if (event.key === "Enter" && visible[activeIndex]) {
                event.preventDefault();
                const record = visible[activeIndex];
                onClose();
                navigate(record.slug ? `/${record.slug}` : "/");
              }
            }}
            placeholder="Search components, hooks, utilities, and guides"
            className="h-11 min-w-0 flex-1 bg-transparent text-[14px] text-foreground outline-none placeholder:text-text-muted"
            aria-label="Search documentation"
            aria-controls="search-results"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="hidden rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-text-muted sm:inline">
            Esc
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-1.5 docs-no-scrollbar" id="search-results">
          {visible.length > 0 ? (
            <ul className="space-y-0.5">
              {visible.map((record, index) => (
                <li key={`${record.slug}-${index}`}>
                  <SearchResultRow
                    record={record}
                    id={`search-result-${index}`}
                    active={index === activeIndex}
                    onMouseEnter={() => setActiveIndex(index)}
                    onSelect={onClose}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-3 py-8 text-center">
              <p className="text-[13px] font-medium text-foreground">No results for “{query}”</p>
              <p className="mt-1 text-[12px] text-text-secondary">
                Try a component name, a hook, or a package.
              </p>
              <button
                type="button"
                onClick={openFullSearch}
                className="mt-3 inline-flex min-h-11 items-center rounded-lg border border-border px-3 text-[12px] font-medium text-foreground hover:bg-surface-secondary"
              >
                Open the search page
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-4 py-2.5 text-[11px] text-text-muted">
          <div className="flex flex-wrap items-center gap-3">
            <span><kbd className="font-mono">↑↓</kbd> to move</span>
            <span><kbd className="font-mono">Enter</kbd> to open</span>
            <span><kbd className="font-mono">Esc</kbd> to close</span>
          </div>
          <button
            type="button"
            onClick={openFullSearch}
            className="inline-flex min-h-11 items-center text-[11px] font-medium text-text-secondary hover:text-foreground"
          >
            Open search page
          </button>
        </div>
      </div>
    </div>
  );
}

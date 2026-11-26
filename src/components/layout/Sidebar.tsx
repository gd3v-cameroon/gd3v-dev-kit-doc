import { useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Compass,
  Layers,
  Search,
  Terminal,
  Workflow,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { SEARCH_RECORDS } from "../../content";
import { NAV_GROUPS } from "../../content/nav";
import type { NavGroup, NavItem } from "../../types/docs";

const GROUP_ICONS: Record<string, LucideIcon> = {
  start: BookOpen,
  guides: Compass,
  cli: Terminal,
  ui: Layers,
  hooks: Workflow,
  utils: Wrench,
};

const SEARCH_BY_PATH = new Map(
  SEARCH_RECORDS.map((record) => [record.slug ? `/${record.slug}` : "/", record])
);

function matchesFilter(group: NavGroup, item: NavItem, query: string) {
  const record = SEARCH_BY_PATH.get(item.to);
  return (
    item.label.toLowerCase().includes(query) ||
    group.label.toLowerCase().includes(query) ||
    Boolean(record?.keywordsText.toLowerCase().includes(query)) ||
    Boolean(record?.summary.toLowerCase().includes(query))
  );
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const location = useLocation();
  const [filter, setFilter] = useState("");
  const [openOverrides, setOpenOverrides] = useState<Record<string, boolean>>({});

  const query = filter.trim().toLowerCase();
  const filtering = query.length > 0;
  const activeGroupId = NAV_GROUPS.find((group) =>
    group.items.some((item) => item.to === location.pathname)
  )?.id;

  const visibleGroups = filtering
    ? NAV_GROUPS.map((group) => ({
        ...group,
        items: group.items.filter((item) => matchesFilter(group, item, query)),
      })).filter((group) => group.items.length > 0)
    : NAV_GROUPS;

  function isOpen(group: NavGroup) {
    if (filtering) return true;
    if (openOverrides[group.id] !== undefined) return openOverrides[group.id];
    return Boolean(group.defaultOpen) || group.id === activeGroupId;
  }

  function toggleGroup(group: NavGroup) {
    setOpenOverrides((current) => ({ ...current, [group.id]: !isOpen(group) }));
  }

  return (
    <nav aria-label="Documentation" className="pb-8">
      <div className="sticky top-0 z-10 -mx-3 border-b border-border bg-surface px-3 pb-3">
        <div className="relative">
          <Search
            size={15}
            strokeWidth={1.8}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder="Filter docs"
            aria-label="Filter documentation navigation"
            autoComplete="off"
            spellCheck={false}
            className="h-11 w-full rounded-lg border border-border bg-background pl-9 pr-10 text-[13px] text-foreground outline-none transition-colors placeholder:text-text-muted hover:border-border-strong focus:border-border-strong"
          />
          {filter ? (
            <button
              type="button"
              onClick={() => setFilter("")}
              className="absolute right-1 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-text-muted transition-colors hover:bg-surface-secondary hover:text-foreground"
              aria-label="Clear navigation filter"
            >
              <X size={14} strokeWidth={1.8} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="pt-1">
        {visibleGroups.map((group) => {
          const open = isOpen(group);
          const Icon = GROUP_ICONS[group.id] ?? BookOpen;

          return (
            <div key={group.id} className="border-b border-border/70 py-1.5 last:border-b-0">
              {filtering ? (
                <div className="flex min-h-11 w-full items-center gap-2 px-2 text-[12px] font-semibold text-text-secondary">
                  <Icon
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={group.id === activeGroupId ? "text-docs-link" : "text-text-muted"}
                  />
                  <span className={group.id === activeGroupId ? "text-foreground" : undefined}>
                    {group.label}
                  </span>
                  <span className="ml-auto font-mono text-[10px] font-normal text-text-muted">
                    {group.items.length}
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleGroup(group)}
                  className="flex min-h-11 w-full items-center gap-2 rounded-md px-2 text-left text-[12px] font-semibold text-text-secondary transition-colors hover:text-foreground"
                  aria-expanded={open}
                  aria-controls={`nav-${group.id}`}
                >
                  <Icon
                    size={15}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={group.id === activeGroupId ? "text-docs-link" : "text-text-muted"}
                  />
                  <span className={group.id === activeGroupId ? "text-foreground" : undefined}>
                    {group.label}
                  </span>
                  <ChevronDown
                    size={14}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={`ml-auto shrink-0 text-text-muted transition-transform ${open ? "" : "-rotate-90"}`}
                  />
                </button>
              )}

              {open ? (
                <div id={`nav-${group.id}`} className="mt-1 space-y-0.5">
                  {group.items.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        [
                          "group flex min-h-11 items-center gap-2.5 rounded-lg pl-3 pr-2 text-[13px] leading-snug no-underline transition-colors",
                          isActive
                            ? "bg-surface-secondary font-medium text-foreground"
                            : "text-text-secondary hover:bg-surface-secondary/70 hover:text-foreground",
                        ].join(" ")
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-[1px] ${
                              isActive ? "bg-docs-link" : "bg-transparent"
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}

        {filtering && visibleGroups.length === 0 ? (
          <div className="px-2 py-8">
            <p className="text-[12px] font-medium text-foreground">No pages match “{filter}”.</p>
            <p className="mt-1 text-[11px] leading-relaxed text-text-muted">
              Try a component name, a hook, or a package.
            </p>
            <button
              type="button"
              onClick={() => setFilter("")}
              className="mt-3 inline-flex min-h-11 items-center text-[11px] font-medium text-docs-link hover:underline"
            >
              Clear filter
            </button>
          </div>
        ) : null}
      </div>
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="sticky top-[var(--docs-header)] hidden h-[calc(100vh-var(--docs-header))] w-[272px] shrink-0 overflow-y-auto border-r border-border bg-surface px-3 pt-3 lg:block docs-no-scrollbar">
      <SidebarNav />
      <div className="mx-2 border-t border-border pt-4 text-[11px] leading-relaxed text-text-muted">
        <p>Version 0.1.0</p>
        <p>React, Next.js, and Node. Tailwind CSS v4.</p>
      </div>
    </aside>
  );
}

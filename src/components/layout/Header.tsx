import { Menu, Moon, Search, Sun } from "lucide-react";
import { Brand } from "../Brand";

function shortcutLabel() {
  if (typeof navigator === "undefined") return "Ctrl K";
  const platform = navigator.platform.toLowerCase();
  const isApple = /mac|iphone|ipad|ipod/.test(platform);
  return isApple ? "⌘K" : "Ctrl K";
}

export function Header({
  isDark,
  onToggleTheme,
  onOpenSearch,
  onOpenMenu,
}: {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenMenu: () => void;
}) {
  return (
    <header className="sticky top-0 z-40 h-[var(--docs-header)] border-b border-border bg-background">
      <div className="mx-auto flex h-full w-full items-center gap-2 px-3 sm:px-4 lg:px-5">
        <button
          type="button"
          onClick={onOpenMenu}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface-secondary hover:text-foreground lg:hidden"
          aria-label="Open documentation menu"
        >
          <Menu size={19} strokeWidth={1.8} aria-hidden="true" />
        </button>

        <Brand />

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-11 items-center gap-2.5 rounded-lg border border-border bg-surface px-3 text-[13px] font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-foreground"
            aria-label="Search documentation"
          >
            <Search size={17} strokeWidth={1.8} aria-hidden="true" />
            <span className="hidden md:inline">Search docs</span>
            <kbd className="ml-2 hidden rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] font-medium text-text-muted sm:inline">
              {shortcutLabel()}
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-transparent text-text-secondary transition-colors hover:border-border hover:bg-surface hover:text-foreground"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
          >
            {isDark ? (
              <Sun size={18} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

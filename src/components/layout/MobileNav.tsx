import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";
import { Brand } from "../Brand";
import { SidebarNav } from "./Sidebar";

export function MobileNav({
  open,
  onClose,
  onOpenSearch,
}: {
  open: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="presentation">
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-[var(--overlay)]"
        aria-label="Close documentation menu"
        tabIndex={-1}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Documentation menu"
        className="relative flex h-full w-[min(320px,86vw)] flex-col border-r border-border bg-background"
      >
        <div className="flex h-[var(--docs-header)] shrink-0 items-center justify-between border-b border-border px-3">
          <Brand />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface-secondary hover:text-foreground"
            aria-label="Close documentation menu"
          >
            <X size={19} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <div className="shrink-0 border-b border-border p-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex min-h-11 w-full items-center gap-2.5 rounded-lg border border-border bg-surface px-3 text-left text-[13px] font-medium text-text-secondary transition-colors hover:border-border-strong hover:text-foreground"
          >
            <Search size={17} strokeWidth={1.8} aria-hidden="true" />
            Search docs
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 pt-3 docs-no-scrollbar">
          <SidebarNav onNavigate={onClose} />
        </div>
      </div>
    </div>
  );
}

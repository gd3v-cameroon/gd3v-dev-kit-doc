import type { DemoRef } from "../../types/docs";
import { DemoRenderer } from "../../demos/registry";

export function DemoStage({ demo }: { demo: DemoRef }) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-border bg-surface">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border px-4 py-3">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-foreground">{demo.title ?? "Live example"}</p>
          {demo.note ? (
            <p className="mt-0.5 text-[12px] leading-relaxed text-text-secondary">{demo.note}</p>
          ) : null}
        </div>
        <span className="shrink-0 text-[11px] text-text-muted">Live preview</span>
      </div>
      <div className="p-4 sm:p-5">
        <DemoRenderer demoKey={demo.key} />
      </div>
    </div>
  );
}

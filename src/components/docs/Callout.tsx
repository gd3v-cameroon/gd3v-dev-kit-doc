import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import type { DocCallout } from "../../types/docs";
import { RichText } from "./RichText";

const ICONS = {
  note: Info,
  tip: Lightbulb,
  warning: AlertTriangle,
};

const ICON_COLORS = {
  note: "text-docs-link",
  tip: "text-emerald-700 dark:text-emerald-400",
  warning: "text-amber-700 dark:text-amber-400",
};

const BORDER_COLORS = {
  note: "border-border",
  tip: "border-emerald-700/25 dark:border-emerald-400/25",
  warning: "border-amber-700/30 dark:border-amber-400/30",
};

export function Callout({ callout }: { callout: DocCallout }) {
  const Icon = ICONS[callout.tone];

  return (
    <div className={`flex gap-3 rounded-[10px] border bg-surface px-4 py-3.5 ${BORDER_COLORS[callout.tone]}`}>
      <Icon
        size={17}
        strokeWidth={1.8}
        aria-hidden="true"
        className={`mt-0.5 shrink-0 ${ICON_COLORS[callout.tone]}`}
      />
      <div className="min-w-0">
        <p className="text-[13px] font-semibold text-foreground">{callout.title}</p>
        <p className="mt-1 text-[13px] leading-relaxed text-text-secondary">
          <RichText text={callout.body} />
        </p>
      </div>
    </div>
  );
}

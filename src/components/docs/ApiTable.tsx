import type { ApiGroup } from "../../types/docs";
import { RichText } from "./RichText";

export function ApiTable({ group }: { group: ApiGroup }) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-[15px] font-semibold text-foreground">{group.title}</h3>
        {group.subtitle ? (
          <p className="mt-1 text-[13px] leading-relaxed text-text-secondary">{group.subtitle}</p>
        ) : null}
      </div>

      <div className="docs-table-wrap overflow-x-auto border-y border-border">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="bg-surface-secondary">
              <th className="px-3 py-3 text-[11px] font-semibold text-text-secondary">Name</th>
              <th className="px-3 py-3 text-[11px] font-semibold text-text-secondary">Type</th>
              <th className="px-3 py-3 text-[11px] font-semibold text-text-secondary">Default</th>
              <th className="px-3 py-3 text-[11px] font-semibold text-text-secondary">Description</th>
            </tr>
          </thead>
          <tbody>
            {group.rows.map((row) => (
              <tr key={row.name} className="border-t border-border align-top">
                <td className="px-3 py-3">
                  <span className="inline-flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[12px] font-medium text-foreground">{row.name}</span>
                    {row.required ? (
                      <span className="text-[10px] font-medium text-rose-600 dark:text-rose-400">required</span>
                    ) : null}
                  </span>
                </td>
                <td className="px-3 py-3 font-mono text-[11px] leading-relaxed text-docs-link">
                  {row.type}
                </td>
                <td className="px-3 py-3 font-mono text-[11px] leading-relaxed text-text-muted">
                  {row.defaultValue ?? "None"}
                </td>
                <td className="px-3 py-3 text-[12px] leading-relaxed text-text-secondary">
                  <RichText text={row.description} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

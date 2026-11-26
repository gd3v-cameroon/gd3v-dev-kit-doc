import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Copy, Package, Terminal } from "lucide-react";
import { Button, Switch, Tableau, toast } from "@gd3v/ui";
import { useTableau } from "@gd3v/hooks";
import { copyToClipboard } from "@gd3v/utils";
import { HandNote } from "./HandNote";
import { LinksBlock } from "./docs/LinksBlock";

const INSTALL_COMMAND = "npm i -g @gd3v/cli && gd3v add ui hooks utils";

const PACKAGES = [
  { name: "@gd3v/ui", to: "/ui", description: "Components for React and Next.js" },
  { name: "@gd3v/hooks", to: "/hooks", description: "Client behavior for React and Next.js" },
  { name: "@gd3v/utils", to: "/utils", description: "Server and browser helpers" },
  { name: "@gd3v/cli", to: "/cli", description: "Detects Vite and Next.js" },
];

const START_STEPS = [
  {
    title: "Install the packages",
    description: "One command adds the runtime packages. The CLI handles Tailwind v4 and the theme.",
    to: "/install",
  },
  {
    title: "Make the theme yours",
    description: "Change tokens in gd3v-theme.css. Dark mode is a class on the html element.",
    to: "/theming",
  },
  {
    title: "Build a real screen",
    description: "Follow a guide for a settings form, a data explorer, uploads, or overlays.",
    to: "/guides/settings-form",
  },
];

const GUIDE_LINKS = [
  { label: "Settings form", to: "/guides/settings-form", description: "useRecord, fields, validation, and toast feedback." },
  { label: "Data explorer", to: "/guides/data-explorer", description: "useSearch, useTableau, and a responsive Tableau." },
  { label: "File uploads", to: "/guides/file-uploads", description: "useFilePicker, previews, limits, and cleanup." },
  { label: "Modals and drawers", to: "/guides/overlays", description: "One headless popup manager for both layouts." },
  { label: "Notifications", to: "/guides/notifications", description: "Success, failure, actions, and loading updates." },
  { label: "Next.js and server code", to: "/guides/nextjs-and-server", description: "App Router providers, client boundaries, route handlers, and Node." },
  { label: "Theme overrides", to: "/guides/theme-overrides", description: "Brand color, radius, field height, and dark mode." },
];

const RELEASES = [
  { id: 1, name: "v0.1.0", owner: "Ada Lovelace", status: "Stable" },
  { id: 2, name: "v0.2.0-rc.1", owner: "Grace Hopper", status: "Preview" },
  { id: 3, name: "v0.2.0-rc.2", owner: "Alan Turing", status: "Preview" },
  { id: 4, name: "v0.0.9", owner: "Margaret Hamilton", status: "Stable" },
];

function InstallBlock() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    const ok = await copyToClipboard(INSTALL_COMMAND);
    if (!ok) {
      toast.error("Could not copy the command");
      return;
    }
    setCopied(true);
    toast.success("Install command copied");
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="rounded-[10px] border border-[#2b3d5c] bg-[#101f38] p-5 text-slate-100 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[12px] font-medium text-slate-400">
          <Terminal size={14} strokeWidth={1.8} aria-hidden="true" />
          Install
        </span>
        <span className="font-mono text-[11px] text-slate-400">v0.1.0</span>
      </div>

      <div className="mt-3 flex items-stretch overflow-hidden rounded-lg border border-[#2b3d5c] bg-[#0a1424]">
        <code className="flex min-w-0 flex-1 items-center px-3 py-3 font-mono text-[12px] text-slate-200 sm:text-[13px]">
          <span className="mr-2 select-none text-slate-400">$</span>
          <span className="truncate">{INSTALL_COMMAND}</span>
        </code>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 border-l border-[#2b3d5c] px-3 text-[12px] font-medium text-slate-200 transition-colors hover:bg-[#16294a] hover:text-white"
          aria-label={copied ? "Copied install command" : "Copy install command"}
        >
          {copied ? (
            <Check size={14} strokeWidth={1.8} aria-hidden="true" />
          ) : (
            <Copy size={14} strokeWidth={1.8} aria-hidden="true" />
          )}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="mt-2 hidden justify-end sm:flex">
        <HandNote arrow="left" className="text-[17px] text-amber-300/90" arrowClassName="-ml-1">
          it patches your CSS
        </HandNote>
      </div>

      <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
        {PACKAGES.map((pkg) => (
          <li key={pkg.name}>
            <Link
              to={pkg.to}
              className="group flex min-h-12 items-center justify-between gap-3 py-2.5 no-underline"
            >
              <span className="min-w-0">
                <span className="block font-mono text-[12px] font-medium text-slate-100 transition-colors group-hover:text-amber-300">
                  {pkg.name}
                </span>
                <span className="block text-[11px] text-slate-400">{pkg.description}</span>
              </span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.8}
                aria-hidden="true"
                className="shrink-0 text-slate-500 transition-colors group-hover:text-slate-200"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReleaseProof() {
  const [stableOnly, setStableOnly] = useState(true);
  const table = useTableau(RELEASES, {
    rowKey: "id",
    filterFn: stableOnly ? (row) => row.status === "Stable" : undefined,
  });

  return (
    <div className="overflow-hidden rounded-[10px] border border-border bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <p className="text-[13px] font-semibold text-foreground">Release board</p>
          <p className="text-[11px] text-text-muted">Built with Tableau and useTableau.</p>
        </div>
        <Switch checked={stableOnly} onChange={setStableOnly} label="Stable only" />
      </div>
      <div className="p-3 sm:p-4">
        <Tableau
          headers={["Release", "Owner", "Status"]}
          columns={["name", "owner", "status"]}
          rowKey="id"
          data={table.paginatedData}
          selectable={false}
          profileColumnIndexes={[1]}
          showProfileLabel
          renderActions={(row) => (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => toast.info(`Opening ${row.name}`)}
            >
              Open
            </Button>
          )}
        />
      </div>
    </div>
  );
}

export function OverviewPage() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(360px,420px)] lg:gap-12">
        <div className="max-w-[620px]">
          <p className="font-mono text-[11px] text-text-muted">v0.1.0 · React 18+ · Next.js · Tailwind CSS v4</p>
          <h1 className="docs-display mt-4 text-[40px] font-semibold leading-[1.02] text-foreground sm:text-[52px] lg:text-[56px]">
            The React and Next.js pieces we build with.
          </h1>
          <p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-text-secondary">
            Components and hooks for React and Next.js. Utilities that run in the browser and on
            Node. Install one package or all three. The CLI connects Tailwind v4 and the editable theme.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/install"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-docs-action px-4 text-[13px] font-medium text-docs-action-text no-underline transition-opacity hover:opacity-90"
            >
              Install the kit
              <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <Link
              to="/ui"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-[13px] font-medium text-foreground no-underline transition-colors hover:bg-surface"
            >
              <Package size={15} strokeWidth={1.8} aria-hidden="true" />
              Browse components
            </Link>
          </div>

          <p className="mt-5 text-[12px] text-text-muted">
            Four targets. Zero cross-dependencies. Browser and server.
          </p>
        </div>

        <InstallBlock />
      </section>

      <section className="mt-16 border-t border-border pt-10">
        <div className="max-w-[54ch]">
          <h2 className="docs-display text-[24px] font-semibold text-foreground sm:text-[28px]">
            This is the kit running
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-text-secondary">
            A real table, switch, and action button from the package. The filter state comes from
            the headless table hook.
          </p>
        </div>
        <div className="mt-6">
          <ReleaseProof />
        </div>
      </section>

      <section className="mt-16 border-t border-border pt-10">
        <div className="max-w-[54ch]">
          <h2 className="docs-display text-[24px] font-semibold text-foreground sm:text-[28px]">
            Start with three steps
          </h2>
        </div>
        <ol className="mt-6 divide-y divide-border border-y border-border">
          {START_STEPS.map((step, index) => (
            <li key={step.title}>
              <Link
                to={step.to}
                className="group grid min-h-16 grid-cols-[32px_minmax(0,1fr)_20px] items-start gap-3 py-4 no-underline"
              >
                <span className="pt-0.5 font-mono text-[12px] text-text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-[15px] font-medium text-foreground transition-colors group-hover:text-docs-link">
                    {step.title}
                  </span>
                  <span className="mt-0.5 block max-w-[62ch] text-[13px] leading-relaxed text-text-secondary">
                    {step.description}
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="mt-1 text-text-muted transition-colors group-hover:text-docs-link"
                />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 rounded-[10px] border border-border bg-surface p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-[56ch]">
            <h2 className="docs-display text-[24px] font-semibold text-foreground sm:text-[28px]">
              Recipes for real screens
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-text-secondary">
              Each guide is a full working pattern with the states, validation, and edge cases you
              need before shipping.
            </p>
          </div>
          <Link
            to="/guides/settings-form"
            className="inline-flex min-h-11 items-center gap-2 text-[13px] font-medium text-foreground no-underline hover:text-docs-link"
          >
            Start with the settings form
            <ArrowRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-6">
          <LinksBlock items={GUIDE_LINKS} />
        </div>
      </section>
    </div>
  );
}

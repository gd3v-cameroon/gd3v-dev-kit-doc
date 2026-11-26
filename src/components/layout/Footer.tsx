import { Link } from "react-router-dom";
import { BrandMark } from "../Brand";

const COLUMNS = [
  {
    title: "Start",
    links: [
      { label: "Install", to: "/install" },
      { label: "Theming", to: "/theming" },
      { label: "Architecture", to: "/architecture" },
      { label: "Search docs", to: "/search" },
    ],
  },
  {
    title: "Packages",
    links: [
      { label: "@gd3v/ui", to: "/ui" },
      { label: "@gd3v/hooks", to: "/hooks" },
      { label: "@gd3v/utils", to: "/utils" },
      { label: "gd3v CLI", to: "/cli" },
    ],
  },
  {
    title: "Guides",
    links: [
      { label: "Settings form", to: "/guides/settings-form" },
      { label: "Data explorer", to: "/guides/data-explorer" },
      { label: "File uploads", to: "/guides/file-uploads" },
      { label: "Next.js and server code", to: "/guides/nextjs-and-server" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr_1fr] lg:px-8">
        <div className="max-w-xs">
          <Link to="/" className="inline-flex min-h-11 items-center gap-2.5 rounded-lg text-foreground">
            <BrandMark size={26} />
            <span className="text-[14px] font-semibold tracking-tight">GD3V Dev Kit</span>
          </Link>
          <p className="mt-3 text-[13px] leading-relaxed text-text-secondary">
            Components and hooks for React and Next.js. Utilities for Node and the browser.
          </p>
          <p className="mt-3 font-mono text-[11px] text-text-muted">v0.1.0</p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <p className="text-[12px] font-semibold text-foreground">{column.title}</p>
            <ul className="mt-2 space-y-0.5">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-11 items-center text-[13px] text-text-secondary no-underline transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-2 px-4 py-5 text-[12px] text-text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>GD3V Dev Kit documentation</p>
          <p>Built for React 18 and newer, Next.js App Router, and Tailwind CSS v4</p>
        </div>
      </div>
    </footer>
  );
}

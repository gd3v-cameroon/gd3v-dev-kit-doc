import { defineDoc, linksSection } from "../helpers";
import type { DocPage } from "../../types/docs";

export const UI_OVERVIEW_PAGES: DocPage[] = [
  defineDoc({
    slug: "ui",
    title: "@gd3v/ui",
    packageId: "ui",
    group: "Overview",
    summary:
      "Styled React and Next.js components for forms, overlays, tables, date and time pickers, and rich text. Built on Tailwind CSS v4 and semantic CSS variables.",
    environment: "Client and SSR",
    keywords: ["components", "react ui", "next.js", "app router", "tailwind v4", "design system", "dark mode"],
    exports: ["Button", "Input", "Tableau", "RichTextEditor", "DatePicker", "Toaster"],
    what: [
      "The package ships styled components that read from the same semantic tokens. You can switch light and dark mode by toggling the `.dark` class on `<html>`.",
      "It is a compiled ESM package with type declarations and `use client` directive support for Next.js App Router. React 18 and newer is a peer dependency.",
      "The UI package has no dependency on `@gd3v/hooks` or `@gd3v/utils`. Install it alone if you only need components.",
    ],
    when: [
      "You need a complete React screen: forms, menus, feedback, tables, pickers, and a rich text editor.",
      "You want the GD3V theme with editable tokens in your own project.",
      "You need components that work in Next.js App Router, Vite, Remix, or a plain React app with Tailwind v4.",
      "You need to keep interactive components inside a Next.js client boundary while the rest of the page stays on the server.",
    ],
    usage: [
      {
        title: "Install with the CLI",
        language: "bash",
        code: `npm i -g @gd3v/cli
gd3v add ui

# Or without installing
npx @gd3v/cli add ui`,
      },
      {
        title: "Use a component",
        language: "tsx",
        code: `import { Button, Input } from "@gd3v/ui";

export function PublishBar() {
  return (
    <form className="flex max-w-md flex-col gap-3">
      <Input label="Release name" placeholder="v0.2.0" />
      <Button type="submit">Publish release</Button>
    </form>
  );
}`,
      },
    ],
    extraSections: [
      linksSection("explore", "Browse the component docs", [
        { label: "Theme and CSS utilities", to: "/ui/theme", description: "Tokens, dark mode, grids, modal shells, and rich text styles." },
        { label: "Actions and controls", to: "/ui/button", description: "Button, Loader, Pressable, and Square." },
        { label: "Display and identity", to: "/ui/badge", description: "Badge, Profile, AvatarStack, Accordion, Stack, Tooltip, and Toast." },
        { label: "Form controls", to: "/ui/input", description: "Input, TextArea, OTPInput, SearchBar, Switch, Select, and Dropdown." },
        { label: "Data and rich content", to: "/ui/tableau", description: "Tableau, RichTextEditor, the Chrono date suite, and useMediaQuery." },
      ]),
    ],
    notes: [
      {
        tone: "note",
        title: "Tailwind CSS v4 is required",
        body: "The CLI installs Tailwind CSS v4 and its Vite or PostCSS adapter when needed. It also copies `gd3v-theme.css` next to your global stylesheet and adds the `@source` rule that scans the package classes.",
      },
      {
        tone: "warning",
        title: "Do not point @source at the package source",
        body: "In a published app, point it at `node_modules/@gd3v/ui/dist`. The CLI calculates the relative path from your global CSS file.",
      },
      {
        tone: "note",
        title: "Next.js client boundaries",
        body: "Interactive components use state, effects, portals, or browser APIs. In Next.js App Router, import them inside a `\"use client\"` file. Keep static layout and data work in server components, and pass serializable data across the boundary.",
      },
    ],
    related: ["/guides/nextjs-and-server", "/install", "/ui/theme", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "ui/theme",
    title: "Theme and CSS utilities",
    packageId: "ui",
    group: "Styling system",
    summary:
      "Three modular stylesheets for semantic tokens, utility classes, modal and drawer shells, mobile sheets, and rich text output.",
    environment: "Client and SSR",
    keywords: ["theme", "tokens", "dark mode", "css variables", "grid", "po-container", "oc-right"],
    exports: ["styles.css", "base.css", "theme.css"],
    what: [
      "`@gd3v/ui/styles.css` imports `theme.css` and `base.css`. Use it for the fastest manual setup.",
      "`@gd3v/ui/base.css` contains utility classes, animations, popup and offcanvas containers, sheet styles, and the `.gd-rte-content` rich text styles. Pair it with your own `gd3v-theme.css` copy.",
      "`@gd3v/ui/theme.css` contains the `:root` and `.dark` variables, the `@theme inline` mappings, and static typography, font, spacing, and radius tokens.",
      "The CLI copies `theme.css` into your project as `gd3v-theme.css`. Your copy is never overwritten when you run the CLI again.",
    ],
    when: [
      "You want to change brand colors, surfaces, fonts, spacing, or radius across every component.",
      "You need a centered modal shell or an edge drawer without writing layout CSS.",
      "You need to render saved RichTextEditor HTML with the same typography as the editor.",
    ],
    usage: [
      {
        title: "Global CSS set up by the CLI",
        language: "css",
        code: `@import "tailwindcss";

/* gd3v:ui:start */
@import "@gd3v/ui/base.css";
@import "./gd3v-theme.css";
@source "../node_modules/@gd3v/ui/dist";
/* gd3v:ui:end */`,
      },
      {
        title: "Override tokens in gd3v-theme.css",
        language: "css",
        code: `:root {
  --primary: #2563eb;
  --surface: #ffffff;
  --input-height: 44px;
}

.dark {
  --background: #0b1120;
  --surface: #111827;
  --primary: #60a5fa;
}

@theme {
  --radius-secondary: 10px;
}`,
      },
      {
        title: "Toggle dark mode",
        language: "tsx",
        code: `document.documentElement.classList.toggle("dark");`,
      },
      {
        title: "Modal and drawer shells",
        language: "tsx",
        code: `<div className="po-container">
  <div className="po-head">Create item</div>
  <div className="po-body">Body content scrolls here.</div>
  <div className="po-foot">
    <Button variant="ghost">Cancel</Button>
    <Button>Save</Button>
  </div>
</div>

<div className="oc-right bg-surface">
  <div className="oc-head">Filters</div>
  <div className="oc-body">Drawer content</div>
</div>`,
      },
    ],
    demos: [{ key: "ui-theme", title: "Semantic tokens and auto-fit grid" }],
    api: [
      {
        title: "Semantic tokens in gd3v-theme.css",
        subtitle: "Override any token to rebrand the component library.",
        rows: [
          {
            name: "--background / --background-secondary",
            type: "color",
            defaultValue: "#ffffff / #e6eef5 (dark #0d1117 / #1d2125)",
            description: "Page canvas and the secondary canvas.",
          },
          {
            name: "--surface / --surface-secondary",
            type: "color",
            defaultValue: "#f9fbfc / #edf2f7 (dark #1d2125 / #252b32)",
            description: "Cards, popovers, inputs, and secondary controls.",
          },
          {
            name: "--foreground / --text-primary / --text-secondary / --text-muted",
            type: "color",
            defaultValue: "#171717 / #44546f / #6b7280 / #64748b",
            description: "Text hierarchy used by `text-foreground` and `text-text-*` utilities.",
          },
          {
            name: "--primary / --secondary / --accent",
            type: "color",
            defaultValue: "#3b82f6 / #6b7280 / #f59e0b (dark #60a5fa / #9ea9b1 / #fbbf24)",
            description: "Brand colors. `--color-primary-foreground` is derived from the background.",
          },
          {
            name: "--border / --border-strong / --overlay",
            type: "color",
            defaultValue: "#dee2e6 / #cbd5e1 / rgba(9, 30, 66, 0.54)",
            description: "Hairline borders, stronger dividers, and the backdrop tint.",
          },
          {
            name: "--input-height / --padding-primary / --padding-secondary",
            type: "length",
            defaultValue: "40px / 15px / 7.5px",
            description: "Shared field height, exposed as `h-input`, and standard panel padding.",
          },
          {
            name: "--radius-primary / --radius-secondary",
            type: "length",
            defaultValue: "22px / 11px",
            description: "Tailwind v4 radius tokens used by components.",
          },
          {
            name: "--text-display to --text-nav-label-mobile",
            type: "typography scale",
            defaultValue: "13 semantic sizes",
            description: "Fluid clamp scale with paired line height and weight tokens.",
          },
        ],
      },
      {
        title: "Utility classes in base.css",
        rows: [
          {
            name: "grid-100-fill to grid-450-fill",
            type: "@utility",
            defaultValue: "auto-fill, minmax(Npx, 1fr)",
            description: "Responsive grids that pack as many columns as fit. Step size is 50px.",
          },
          {
            name: "grid-100-fit to grid-450-fit",
            type: "@utility",
            defaultValue: "auto-fit, minmax(Npx, 1fr)",
            description: "Responsive grids that stretch columns to fill the row.",
          },
          {
            name: ".po-container, .po-head, .po-body, .po-foot",
            type: "CSS class",
            defaultValue: "450px by 500px shell",
            description: "Centered modal with a fixed header, scrollable body, and footer.",
          },
          {
            name: ".oc-left, .oc-right, .oc-top, .oc-bottom",
            type: "CSS class",
            defaultValue: "450px edges, 40vh top and bottom",
            description: "Edge drawers. Below 768px they become bottom sheets unless you add `.not_page`.",
          },
          {
            name: ".sheet, .sheet--handle, .dropdown-sheet-backdrop",
            type: "CSS class",
            defaultValue: "max-height 97dvh",
            description: "Mobile bottom sheet with a handle and safe-area inset.",
          },
          {
            name: ".gd-rte-content",
            type: "CSS class",
            defaultValue: "rich text styles",
            description: "Styles headings, lists, quotes, tables, code, links, and task lists from RichTextEditor.",
          },
          {
            name: ".gd-backdrop, .gd-no-scrollbar, .h-input",
            type: "CSS class",
            defaultValue: "helpers",
            description: "Blurred backdrop tint, hidden scrollbar, and the shared 40px input height.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Keep @source relative to your CSS file",
        body: "For a global CSS file at `src/index.css`, the default `@source \"../node_modules/@gd3v/ui/dist\"` is correct. Move it if your CSS file lives somewhere else.",
      },
      {
        tone: "note",
        title: "Dark mode is a class, not a media query",
        body: "The token block switches on `.dark`. Add it to `<html>` before paint when you want to avoid a flash of the wrong theme.",
      },
    ],
    related: ["/install", "/theming", "/ui/tooltip"],
  }),
];

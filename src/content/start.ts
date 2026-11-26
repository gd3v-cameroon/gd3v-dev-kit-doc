import { defineDoc, stepsSection } from "./helpers";
import type { DocPage } from "../types/docs";

export const START_PAGES: DocPage[] = [
  defineDoc({
    slug: "install",
    title: "Install the Dev Kit",
    packageId: "start",
    group: "Getting started",
    summary:
      "Use the gd3v CLI to add one package or all three. It detects your package manager and framework, configures Tailwind v4, and connects the editable theme in React, Next.js, and plain Node projects.",
    environment: "Node.js 20+",
    keywords: ["install", "CLI", "setup", "tailwind", "vite", "next.js", "app router", "node", "postcss"],
    exports: ["@gd3v/cli", "gd3v"],
    what: [
      "Install the CLI globally with `npm i -g @gd3v/cli`, then run `gd3v add` inside an existing project with a `package.json`. You can also run `npx @gd3v/cli add` without installing. You can add `ui`, `hooks`, and `utils` in one command or one at a time.",
      "The CLI detects npm, pnpm, or yarn. It reads `package.json#packageManager`, lockfiles, and the user agent before falling back to npm.",
      "For `ui`, it checks React and Tailwind versions, prepares the Vite or PostCSS integration, copies `gd3v-theme.css`, and patches your global CSS with a guarded import block. Next.js uses the PostCSS path and `app/globals.css`.",
      "The `utils` target works in a Node project that has no React, no Tailwind, and no frontend framework.",
    ],
    when: [
      "You are adding the Dev Kit to an existing React or Next.js project.",
      "You need server-safe helpers in a Node service, route handler, or script.",
      "You want Tailwind v4 and the GD3V theme configured without manual steps.",
      "You want to preview changes before the CLI writes files.",
    ],
    usage: [
      {
        title: "Install the CLI and add packages",
        language: "bash",
        code: `# Install the CLI globally (command becomes gd3v)
npm i -g @gd3v/cli

# All three runtime packages
gd3v add ui hooks utils

# One package
gd3v add ui

# Preview without writing files
gd3v add ui --dry-run

# Choose a global CSS file and package manager
gd3v add ui --css src/styles/globals.css --package-manager pnpm`,
      },
      {
        title: "Run without installing",
        language: "bash",
        code: `npx @gd3v/cli add ui hooks utils`,
      },
      {
        title: "Manual install",
        language: "bash",
        code: `npm install @gd3v/ui @gd3v/hooks @gd3v/utils`,
      },
    ],
    extraSections: [
      stepsSection("what-runs", "What the CLI does for ui", [
        { title: "Check React and Tailwind", body: "React 18 or newer is required. Tailwind versions below 4 are rejected. If Tailwind v4 is missing, the CLI installs it." },
        { title: "Prepare the framework adapter", body: "Vite projects get the @tailwindcss/vite plugin. Next.js and generic setups get a PostCSS config with @tailwindcss/postcss." },
        { title: "Find or create the global CSS", body: "The CLI discovers the app stylesheet and adds an import to the framework entry when it creates a new file." },
        { title: "Copy the theme", body: "theme.css is copied as gd3v-theme.css beside your global CSS. An existing file is never overwritten." },
        { title: "Patch a guarded block", body: "The CLI adds @import \"tailwindcss\", @gd3v/ui/base.css, ./gd3v-theme.css, and the relative @source path inside gd3v:ui markers." },
      ]),
    ],
    api: [
      {
        title: "CLI options",
        rows: [
          { name: "--yes, -y", type: "boolean", defaultValue: "false", description: "Accept safe defaults without prompts. Fails with multiple CSS candidates unless --css is also passed." },
          { name: "--dry-run", type: "boolean", defaultValue: "false", description: "Preview installs, config changes, theme copies, and CSS edits without writing files." },
          { name: "--css <path>", type: "string", defaultValue: "Auto-discovered", description: "Explicit path to the global CSS file. The path must end in .css." },
          { name: "--package-manager <name>", type: '"npm" | "pnpm" | "yarn"', defaultValue: "Auto-detected", description: "Override package manager detection." },
          { name: "--no-install", type: "boolean", defaultValue: "false", description: "Skip the package manager install command. For ui without dry-run, the package must already resolve on disk." },
          { name: "--help, -h", type: "boolean", defaultValue: "false", description: "Print usage and exit." },
          { name: "--version, -v", type: "boolean", defaultValue: "false", description: "Print the CLI version and exit." },
        ],
      },
      {
        title: "Targets",
        rows: [
          { name: "ui", type: "React 18+ and Tailwind v4", description: "Installs @gd3v/ui, configures Tailwind, copies the theme, and patches the global CSS." },
          { name: "hooks", type: "React 18+", description: "Checks React and installs @gd3v/hooks." },
          { name: "utils", type: "Node and browser", description: "Installs @gd3v/utils with no React or framework requirement." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "The CLI does not replace your stylesheet",
        body: "It adds a managed block and preserves the rest of your CSS. Review the diff once after the first run, especially if you have custom PostCSS or Vite config.",
      },
      {
        tone: "tip",
        title: "Start with dry-run on an existing app",
        body: "`--dry-run` prints every planned change. It is the safest way to see what the CLI will touch before it writes.",
      },
      {
        tone: "note",
        title: "Next.js App Router",
        body: "Next.js gets a PostCSS config and `app/globals.css`. Interactive components and hooks belong in client components. Put `ChronoProvider`, `PopupProvider`, and `Toaster` in a `\"use client\"` provider file. The Next.js guide has the full layout.",
      },
    ],
    related: ["/guides/nextjs-and-server", "/cli", "/theming", "/architecture"],
  }),
  defineDoc({
    slug: "theming",
    title: "Theming and dark mode",
    packageId: "start",
    group: "Getting started",
    summary:
      "Change the brand, surfaces, type, and radius through semantic CSS variables. Dark mode is a class on the html element.",
    environment: "Client and SSR",
    keywords: ["theme", "dark mode", "tokens", "CSS variables", "brand", "radius", "next.js", "app router"],
    exports: ["theme.css", "base.css"],
    what: [
      "The CLI copies the theme to `gd3v-theme.css` in your project. That file belongs to you and is not overwritten on later CLI runs.",
      "All tokens live in `:root` and `.dark`. Tailwind utilities map to them through `@theme inline`, so a token change moves every component.",
      "Dark mode uses the `.dark` class on `<html>`. The theme also sets `color-scheme` so native controls match.",
      "In Next.js App Router, the global CSS file is usually `app/globals.css`. A theme toggle must run in a client component because it reads storage and changes the document element.",
    ],
    when: [
      "You need to rebrand the component library.",
      "You need to change the input height, radius, or font.",
      "You need a theme toggle that persists.",
    ],
    usage: [
      {
        title: "Edit gd3v-theme.css",
        language: "css",
        code: `:root {
  --primary: #2563eb;
  --accent: #f59e0b;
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
        title: "Toggle before paint",
        language: "html",
        code: `<script>
  try {
    const stored = localStorage.getItem("gd3v_docs_theme");
    const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
    const useDark = stored === "dark" || (stored !== "light" && prefersDark);
    document.documentElement.classList.toggle("dark", useDark);
    document.documentElement.style.colorScheme = useDark ? "dark" : "light";
  } catch (error) {}
</script>`,
      },
    ],
    demos: [{ key: "ui-theme", title: "Semantic tokens in both themes" }],
    api: [
      {
        title: "Core tokens",
        rows: [
          { name: "--background, --background-secondary", type: "color", defaultValue: "#ffffff / #e6eef5", description: "Page and secondary canvas." },
          { name: "--surface, --surface-secondary", type: "color", defaultValue: "#f9fbfc / #edf2f7", description: "Panels, cards, and controls." },
          { name: "--foreground, --text-primary, --text-secondary, --text-muted", type: "color", defaultValue: "#171717 / #44546f / #6b7280 / #64748b", description: "Ink hierarchy." },
          { name: "--primary, --secondary, --accent", type: "color", defaultValue: "#3b82f6 / #6b7280 / #f59e0b", description: "Brand colors." },
          { name: "--border, --border-strong, --overlay", type: "color", defaultValue: "#dee2e6 / #cbd5e1 / rgba(9,30,66,0.54)", description: "Borders and backdrop." },
          { name: "--input-height", type: "length", defaultValue: "40px", description: "Shared field height." },
          { name: "--radius-primary, --radius-secondary", type: "length", defaultValue: "22px / 11px", description: "Component radius tokens." },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Change tokens, not component CSS",
        body: "Token overrides reach every component and utility. Overriding internal component classes will break when the package updates.",
      },
      {
        tone: "note",
        title: "Contrast check",
        body: "When you change primary or text colors, check both light and dark contrast. Small muted labels should stay at 4.5 to 1 or better.",
      },
      {
        tone: "tip",
        title: "Next.js theme toggle",
        body: "Keep the storage read and the class change in a client component. A server layout can render the toggle, but the event handler and `document.documentElement` access cannot run on the server.",
      },
    ],
    related: ["/ui/theme", "/guides/theme-overrides", "/guides/nextjs-and-server", "/install"],
  }),
  defineDoc({
    slug: "architecture",
    title: "Architecture",
    packageId: "start",
    group: "Getting started",
    summary:
      "Four independent targets for React, Next.js, and Node, with ESM output, Tailwind v4 scanning, and a strict no-cross-dependency rule.",
    environment: "Node.js 20+",
    keywords: ["architecture", "packages", "ESM", "tree shaking", "Tailwind", "dependencies", "next.js", "node", "server"],
    exports: ["@gd3v/ui", "@gd3v/hooks", "@gd3v/utils", "@gd3v/cli", "gd3v"],
    what: [
      "`@gd3v/ui`, `@gd3v/hooks`, and `@gd3v/utils` do not import each other. You can install one package, two, or all three.",
      "The packages are compiled ESM with type declarations. React is a peer dependency for the UI and hooks packages. The utils package has no React dependency, so it also runs in a pure Node service.",
      "Tailwind v4 scans the compiled UI output through `@source`. The CLI calculates that path from your global CSS file, including `app/globals.css` in Next.js.",
    ],
    when: [
      "You need to decide which package to install.",
      "You need to understand why a package works without the others.",
      "You need to review the distribution model before publishing or vendoring.",
      "You need to know which package is safe in a Next.js server component, route handler, or Node job.",
    ],
    usage: [
      {
        title: "Workspace shape",
        language: "text",
        code: `gd3v-dev-kit/
  packages/
    cli/     @gd3v/cli
    ui/      @gd3v/ui      React and Tailwind v4 peer
    hooks/   @gd3v/hooks   React peer, zero runtime dependencies
    utils/   @gd3v/utils   zero dependencies, Node and browser
  examples/
    nextjs/
    react/`,
      },
      {
        title: "Dependency direction",
        language: "text",
        code: `@gd3v/ui      independent
@gd3v/hooks   independent
@gd3v/utils   independent
@gd3v/cli     installs and configures the runtime packages`,
      },
    ],
    api: [
      {
        title: "Package matrix",
        rows: [
          { name: "@gd3v/ui", type: "React 18+, Next.js, React DOM 18+, Tailwind CSS v4", description: "Styled components, theme files, and the Chrono suite. Interactive pieces belong in client components." },
          { name: "@gd3v/hooks", type: "React 18+, Next.js client components, React DOM 18+", description: "Headless hooks and their internal helpers. Zero runtime dependencies." },
          { name: "@gd3v/utils", type: "Node, Next.js server, workers, browser", description: "Universal helpers. Zero dependencies and no React. Safe in server components, route handlers, and scripts." },
          { name: "@gd3v/cli", type: "Node.js 20+", description: "Setup CLI (command: gd3v). Detects the package manager and framework, including Next.js and Vite, then installs and configures." },
        ],
      },
      {
        title: "Runtime matrix",
        rows: [
          { name: "Browser and React client components", type: "UI and hooks", description: "Components, event handlers, state, portals, pickers, and the rich text editor." },
          { name: "Next.js server components", type: "Utils", description: "Use validation, formatting, object, date, money, and file helpers without a client boundary. Do not use hooks or DOM APIs here." },
          { name: "Next.js route handlers and server actions", type: "Utils", description: "Validate payloads, shape API responses, and prepare data before it reaches the client." },
          { name: "Node scripts, jobs, and services", type: "Utils", description: "The utils package has no React dependency, so it runs in plain Node 20 or newer projects." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "One exception, one direction",
        body: "The UI package does not depend on hooks. Component types live with their component. Shared behavior belongs in the package that needs it.",
      },
      {
        tone: "tip",
        title: "Tree shaking",
        body: "The runtime packages are ESM and side-effect free except for CSS. Import only what you use and let the bundler drop the rest.",
      },
    ],
    related: ["/install", "/guides/nextjs-and-server", "/cli", "/ui", "/hooks", "/utils"],
  }),
];

import { defineDoc, stepsSection } from "./helpers";
import type { DocPage } from "../types/docs";

export const CLI_PAGES: DocPage[] = [
  defineDoc({
    slug: "cli",
    title: "@gd3v/cli",
    packageId: "cli",
    group: "CLI",
    summary:
      "The setup CLI for the Dev Kit. It installs packages, checks React and Tailwind versions, configures Vite or Next.js with PostCSS, and connects the editable theme.",
    environment: "Node.js 20+",
    keywords: ["@gd3v/cli", "CLI", "gd3v add", "node", "npm", "pnpm", "yarn", "tailwind", "vite", "next.js", "app router", "postcss"],
    exports: ["@gd3v/cli", "gd3v add"],
    what: [
      "Install it globally with `npm i -g @gd3v/cli` (or run `npx @gd3v/cli add` without installing), then run `gd3v add <package...>` inside a project with a `package.json`. Valid targets are `ui`, `hooks`, and `utils`.",
      "The CLI walks up to find the nearest `package.json`, detects the package manager, and runs the matching install command.",
      "In Next.js, the ui target uses the PostCSS adapter and `app/globals.css`. In Vite, it adds the `@tailwindcss/vite` plugin.",
      "Every target can run on its own. Duplicate targets in one command are removed automatically.",
    ],
    when: [
      "You are adding a package to an existing app.",
      "You want the Tailwind v4 and theme setup handled for you.",
      "You want a dry run before the CLI edits config or CSS.",
    ],
    usage: [
      {
        title: "Commands",
        language: "bash",
        code: `# Install the CLI globally (command becomes gd3v)
npm i -g @gd3v/cli

gd3v add ui
gd3v add hooks
gd3v add utils
gd3v add ui hooks utils --yes
gd3v add ui --dry-run
gd3v add ui --css src/styles/globals.css --package-manager pnpm

# Or without installing
npx @gd3v/cli add ui`,
      },
    ],
    extraSections: [
      stepsSection("detection", "Detection order", [
        { title: "Package manager", body: "The --package-manager flag wins. Then package.json#packageManager, then pnpm-lock.yaml, yarn.lock, package-lock.json, or npm-shrinkwrap.json, then npm_config_user_agent, then npm." },
        { title: "Framework", body: "next is detected from package.json. vite is detected from package.json. Everything else uses the PostCSS path." },
        { title: "Global CSS", body: "The CLI searches common entry files such as app/globals.css, src/index.css, src/styles/globals.css, and app/globals.css. You can override the choice with --css." },
      ]),
    ],
    api: [
      {
        title: "Options",
        rows: [
          { name: "--yes, -y", type: "boolean", defaultValue: "false", description: "Accept safe defaults. Creates a suggested CSS file when none exists and migrates the legacy UI import. Fails with multiple CSS candidates unless --css is passed." },
          { name: "--dry-run", type: "boolean", defaultValue: "false", description: "Logs planned installs, framework changes, theme copies, and CSS edits without writing files or running installs." },
          { name: "--css <path>", type: "string", defaultValue: "None", description: "Target a specific global CSS file for the ui target. Must end in .css." },
          { name: "--package-manager <name>", type: '"npm" | "pnpm" | "yarn"', defaultValue: "Auto-detected", description: "Override package manager detection." },
          { name: "--no-install", type: "boolean", defaultValue: "false", description: "Skip the install command. For ui without dry-run, @gd3v/ui must already resolve on disk so its theme and dist path can be read." },
          { name: "--help, -h", type: "boolean", defaultValue: "false", description: "Print help and exit." },
          { name: "--version, -v", type: "boolean", defaultValue: "false", description: "Print the CLI version and exit." },
        ],
      },
      {
        title: "Requirements",
        rows: [
          { name: "Node.js", type: "20 or newer", description: "Required by the CLI package." },
          { name: "Project", type: "package.json", description: "The CLI stops at the nearest package.json while walking up from the current directory." },
          { name: "React", type: "18 or newer", description: "Checked for hooks and ui." },
          { name: "Tailwind", type: "v4", description: "Versions below 4 are rejected. A missing installation is added for ui." },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Use --dry-run in a large app",
        body: "The dry run is explicit and complete. It is the quickest way to review the plan before the CLI touches Vite, PostCSS, or global CSS.",
      },
      {
        tone: "warning",
        title: "Do not run ui with --no-install before the package exists",
        body: "Without a dry run, the ui target reads `dist/theme.css` and `dist` from the installed package. With `--no-install`, make sure the package is already installed or linked.",
      },
    ],
    related: ["/install", "/guides/nextjs-and-server", "/cli/targets", "/cli/theme"],
  }),
  defineDoc({
    slug: "cli/targets",
    title: "CLI targets",
    packageId: "cli",
    group: "CLI",
    summary:
      "What gd3v add does for utils, hooks, and ui, including the framework integrations and the guarded CSS block.",
    environment: "Node.js 20+",
    keywords: ["targets", "ui", "hooks", "utils", "vite", "postcss", "CSS"],
    exports: ["gd3v add ui", "gd3v add hooks", "gd3v add utils"],
    what: [
      "Each target is a separate flow. The CLI only checks the requirements that target needs.",
      "The ui target has the most steps because it wires Tailwind v4 and the theme into your app.",
      "Targets run in the order you pass them, with duplicates removed.",
    ],
    when: [
      "You want to know exactly what a command will change.",
      "You are debugging a setup step.",
      "You are adding a package to a monorepo package rather than the root.",
    ],
    usage: [
      {
        title: "Add packages",
        language: "bash",
        code: `gd3v add utils
gd3v add hooks
gd3v add ui

# Combine them in one pass
gd3v add ui hooks utils --yes`,
      },
    ],
    extraSections: [
      stepsSection("utils", "gd3v add utils", [
        { title: "Find the project", body: "The CLI walks up from the current directory to the nearest package.json." },
        { title: "Detect the package manager", body: "It uses the override, package.json field, lockfile, or user agent." },
        { title: "Install", body: "Checks whether @gd3v/utils resolves. Installs it when missing, unless --no-install or --dry-run is set." },
      ]),
      stepsSection("hooks", "gd3v add hooks", [
        { title: "Find the project and package manager", body: "Same discovery as the utils target." },
        { title: "Check React", body: "Uses the installed version first, then the declared version. React 18 or newer is required." },
        { title: "Install", body: "Installs @gd3v/hooks when it is not already resolvable." },
      ]),
      stepsSection("ui", "gd3v add ui", [
        { title: "Check React and Tailwind", body: "React 18 or newer is required. Tailwind versions below 4 are rejected. A missing Tailwind v4 is added." },
        { title: "Plan the framework integration", body: "Vite gets @tailwindcss/vite through AST editing. Next.js and generic setups get a PostCSS config with @tailwindcss/postcss." },
        { title: "Install the UI package", body: "@gd3v/ui is added as a dependency. Missing Tailwind adapter packages are added as dev dependencies." },
        { title: "Resolve the global CSS", body: "The CLI finds the stylesheet, or creates one and adds an import to the framework entry such as app/layout.tsx or src/main.tsx." },
        { title: "Copy the theme", body: "theme.css becomes gd3v-theme.css beside the global CSS. An existing theme is never overwritten." },
        { title: "Patch the CSS block", body: "The CLI adds @import \"tailwindcss\" when missing and the managed block with base.css, theme.css, and the relative @source." },
      ]),
    ],
    notes: [
      {
        tone: "note",
        title: "Vite without a Vite config uses PostCSS",
        body: "If vite is declared but no vite.config file exists, the ui target falls back to the PostCSS path. Add a Vite config if you want the Vite plugin.",
      },
      {
        tone: "tip",
        title: "Check the theme after the first run",
        body: "The copied gd3v-theme.css is now yours. Commit it so your brand tokens are part of the app history.",
      },
    ],
    related: ["/cli", "/cli/theme", "/install"],
  }),
  defineDoc({
    slug: "cli/theme",
    title: "CLI theme and CSS setup",
    packageId: "cli",
    group: "CLI",
    summary:
      "How the ui target copies the editable theme, patches global CSS, and keeps your overrides safe on later runs.",
    environment: "Node.js 20+",
    keywords: ["theme", "CSS", "gd3v-theme", "@source", "legacy import", "migration"],
    exports: ["gd3v-theme.css", "gd3v:ui:start", "gd3v:ui:end"],
    what: [
      "The CLI copies `@gd3v/ui/dist/theme.css` to `gd3v-theme.css` next to your global CSS file.",
      "It inserts a guarded block between `/* gd3v:ui:start */` and `/* gd3v:ui:end */`. Re-runs update that block and leave the rest of the file alone.",
      "If your CSS still imports `@gd3v/ui/styles.css`, the CLI offers to migrate to `@gd3v/ui/base.css` plus your local theme. With `--yes`, it migrates automatically.",
    ],
    when: [
      "You want a theme file you can edit and commit.",
      "You need the correct Tailwind v4 @source path.",
      "You are upgrading from the legacy all-in-one stylesheet import.",
    ],
    usage: [
      {
        title: "The managed block",
        language: "css",
        code: `@import "tailwindcss";

/* gd3v:ui:start */
@import "@gd3v/ui/base.css";
@import "./gd3v-theme.css";
@source "../node_modules/@gd3v/ui/dist";
/* gd3v:ui:end */`,
      },
      {
        title: "Legacy import",
        language: "css",
        code: `/* Before */
@import "@gd3v/ui/styles.css";

/* After */
@import "@gd3v/ui/base.css";
@import "./gd3v-theme.css";`,
      },
      {
        title: "Force a CSS file",
        language: "bash",
        code: `gd3v add ui --css app/globals.css --yes`,
      },
    ],
    api: [
      {
        title: "Managed block parts",
        rows: [
          { name: "@import \"@gd3v/ui/base.css\"", type: "CSS import", description: "Utilities, animations, modal and drawer shells, and rich text styles." },
          { name: "@import \"./gd3v-theme.css\"", type: "CSS import", description: "Your local theme copy. The CLI never overwrites it." },
          { name: "@source \"../node_modules/@gd3v/ui/dist\"", type: "Tailwind directive", description: "Scans the compiled component classes. The path is relative to the CSS file." },
          { name: "gd3v:ui:start and gd3v:ui:end", type: "markers", description: "The managed region. Keep both markers in place." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "Do not remove the markers",
        body: "Without the start and end markers, the CLI cannot safely update only its own imports and may skip the file.",
      },
      {
        tone: "note",
        title: "Move the @source when the CSS moves",
        body: "If you move your global CSS, update the relative @source path so Tailwind still scans the UI package classes.",
      },
    ],
    related: ["/install", "/theming", "/ui/theme"],
  }),
];

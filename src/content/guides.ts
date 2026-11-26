import { defineGuide, bulletsSection, calloutSection, codeSection, demoSection, linksSection, overview, stepsSection } from "./helpers";
import type { DocPage } from "../types/docs";

export const GUIDE_PAGES: DocPage[] = [
  defineGuide({
    slug: "guides/settings-form",
    title: "Build a settings form",
    summary:
      "A complete workspace settings form with useRecord, Input, Select, Switch, TextArea, validation, dirty tracking, and a toast.",
    keywords: ["guide", "form", "settings", "useRecord", "validation", "toast"],
    sections: [
      overview([
        "This recipe builds a settings form that loads existing values, validates as you type, warns before you lose changes, and saves with a toast.",
        "The state lives in `useRecord`. The visual fields come from `@gd3v/ui`. No form library is required.",
      ]),
      bulletsSection("pieces", "What you need", [
        "`useRecord` for state, nested updates, validation, and dirty tracking.",
        "`Input`, `TextArea`, `Select`, and `Switch` for the fields.",
        "`Button` and `toast` for save feedback.",
      ]),
      codeSection("state", "Step 1: create the record", [
        {
          title: "Workspace settings record",
          language: "tsx",
          code: `import { useRecord } from "@gd3v/hooks";

type WorkspaceSettings = {
  name: string;
  slug: string;
  plan: string;
  region: string;
  timezone: string;
  alerts: boolean;
  weeklyDigest: boolean;
  description: string;
};

const initialSettings: WorkspaceSettings = {
  name: "GD3V Studio",
  slug: "gd3v-studio",
  plan: "team",
  region: "us-east",
  timezone: "UTC",
  alerts: true,
  weeklyDigest: false,
  description: "Tools for teams that ship React apps.",
};

export function useWorkspaceSettings() {
  return useRecord(initialSettings, {
    rules: {
      name: { required: true, minLength: 2, maxLength: 60 },
      slug: { required: true, pattern: /^[a-z0-9-]+$/ },
      plan: { required: true },
      region: { required: true },
      description: { maxLength: 240 },
    },
  });
}`,
        },
      ]),
      codeSection("fields", "Step 2: connect the fields", [
        {
          title: "Settings panel",
          language: "tsx",
          code: `import { Button, Input, Select, Switch, TextArea } from "@gd3v/ui";
import { toast } from "@gd3v/ui";

const [form, record] = useWorkspaceSettings();

<div className="max-w-2xl space-y-5">
  <Input
    label="Workspace name"
    value={form.name}
    error={record.errors.name}
    onChange={(value) => record.set("name", String(value))}
  />

  <Input
    label="Workspace slug"
    description="Used in URLs. Lowercase letters, numbers, and hyphens."
    value={form.slug}
    error={record.errors.slug}
    onChange={(value) => record.set("slug", String(value))}
  />

  <Select
    label="Plan"
    value={form.plan}
    onChange={(option) => record.set("plan", option.value)}
    options={[
      { value: "starter", label: "Starter" },
      { value: "team", label: "Team" },
      { value: "enterprise", label: "Enterprise" },
    ]}
  />

  <Select
    label="Region"
    value={form.region}
    onChange={(option) => record.set("region", option.value)}
    options={[
      { value: "us-east", label: "US East" },
      { value: "eu-west", label: "EU West" },
      { value: "ap-south", label: "Asia Pacific" },
    ]}
  />

  <Switch
    checked={form.alerts}
    onChange={(checked) => record.set("alerts", checked)}
    label="Failure alerts"
    description="Send a notification when a deploy fails."
  />

  <Switch
    checked={form.weeklyDigest}
    onChange={(checked) => record.set("weeklyDigest", checked)}
    label="Weekly digest"
    description="A Monday summary of workspace activity."
  />

  <TextArea
    label="Description"
    value={form.description}
    onChange={(value) => record.set("description", String(value))}
    autoResize
    minLines={3}
    maxLines={6}
    showCharCount
    charMax={240}
  />

  <div className="flex items-center gap-3 border-t border-border pt-4">
    <Button
      disabled={!record.isDirty}
      loading={saving}
      onClick={save}
    >
      Save changes
    </Button>
    <Button variant="ghost" onClick={() => record.reset()} disabled={!record.isDirty}>
      Reset
    </Button>
  </div>
</div>`,
        },
      ]),
      codeSection("save", "Step 3: save and report", [
        {
          title: "Save handler",
          language: "tsx",
          code: `const [saving, setSaving] = useState(false);

async function save() {
  if (!record.validate()) {
    toast.error({ title: "Check the highlighted fields" });
    return;
  }

  setSaving(true);
  try {
    await updateWorkspace(form);
    toast.success({ title: "Settings saved" });
    record.reset();
  } catch (error) {
    toast.error({
      title: "Could not save settings",
      description: error instanceof Error ? error.message : "Try again.",
    });
  } finally {
    setSaving(false);
  }
}`,
        },
      ]),
      demoSection("live-example", "Live example", [
        { key: "guide-settings", title: "Workspace settings form" },
      ]),
      calloutSection("notes", "Notes and edge cases", [
        {
          tone: "tip",
          title: "Disable save until something changes",
          body: "`record.isDirty` compares against the initial clone. A disabled save button is clearer than a button that silently does nothing.",
        },
        {
          tone: "warning",
          title: "Do not trust client validation",
          body: "Run the same checks on the server. The browser rules are for fast feedback, not security.",
        },
        {
          tone: "note",
          title: "Nested settings",
          body: "Use `record.setNested(\"notifications.email\", false)` for nested objects. The errors map uses the same dot path.",
        },
      ]),
      linksSection("related", "Related docs", [
        { label: "useRecord", to: "/hooks/use-record", description: "Full state, validation, and dirty tracking reference." },
        { label: "Input", to: "/ui/input", description: "Field chrome, icons, counters, and errors." },
        { label: "Select", to: "/ui/select", description: "Keyboard listbox with hidden form input support." },
        { label: "Toast", to: "/ui/toast", description: "Success, error, and action feedback." },
      ]),
    ],
    related: ["/hooks/use-record", "/ui/input", "/ui/select", "/ui/toast"],
  }),
  defineGuide({
    slug: "guides/data-explorer",
    title: "Build a data explorer",
    summary:
      "A searchable, sortable, paginated table with useSearch, useTableau, and Tableau.",
    keywords: ["guide", "table", "search", "filter", "pagination", "useTableau"],
    sections: [
      overview([
        "This explorer combines two headless hooks with the Tableau component. Search ranks matches, the table state handles filters, sorting, pagination, and selection, and Tableau renders the result.",
        "The same pattern works for members, orders, issues, or any client-side dataset that fits in memory.",
      ]),
      bulletsSection("pieces", "What you need", [
        "`useSearch` for ranked search across a title and category.",
        "`useTableau` for sorting, pagination, selection, and row removal.",
        "`Tableau` for the table, avatars, rows, and empty state.",
      ]),
      codeSection("data", "Step 1: define the data and search", [
        {
          title: "Search and table state",
          language: "tsx",
          code: `import { useSearch, useTableau } from "@gd3v/hooks";

const members = [
  { id: 1, name: "Ada Lovelace", role: "Admin", status: "Active", team: "Platform" },
  { id: 2, name: "Grace Hopper", role: "Engineer", status: "Active", team: "Compiler" },
  { id: 3, name: "Alan Turing", role: "Engineer", status: "Invited", team: "Research" },
  { id: 4, name: "Margaret Hamilton", role: "Lead", status: "Active", team: "Flight" },
];

const search = useSearch(members, {
  accessors: [
    { accessor: "name", priority: 3 },
    { accessor: "team", priority: 2 },
    "role",
    "status",
  ],
  limit: 100,
});

const table = useTableau(search.results, {
  rowKey: "id",
  initialPageSize: 6,
  initialSort: { key: "name", direction: "asc" },
});`,
        },
      ]),
      codeSection("ui", "Step 2: render the explorer", [
        {
          title: "Search, table, and pager",
          language: "tsx",
          code: `import { Button, SearchBar, Tableau } from "@gd3v/ui";
import { useState } from "react";

const [selected, setSelected] = useState<unknown[]>([]);

<div className="space-y-4">
  <div className="flex flex-wrap items-end gap-3">
    <div className="min-w-64 flex-1">
      <SearchBar
        placeholder="Search people, teams, or roles"
        value={search.query}
        onChange={search.setQuery}
        action={
          search.query ? (
            <button type="button" onClick={search.clear} className="text-xs text-text-muted">
              Clear
            </button>
          ) : null
        }
      />
    </div>
    <Button
      variant="outline"
      size="sm"
      onClick={() => table.sort("name")}
    >
      Sort by name ({table.sortConfig.direction})
    </Button>
  </div>

  <Tableau
    headers={["Member", "Role", "Team", "Status"]}
    columns={["name", "role", "team", "status"]}
    rowKey="id"
    data={table.paginatedData}
    profileColumnIndexes={[0]}
    showProfileLabel
    selectedRows={selected}
    onSelectRow={(key, index, checked) =>
      setSelected((current) =>
        checked ? [...current, key] : current.filter((value) => value !== key)
      )
    }
    onSelectAll={(checked) =>
      setSelected(checked ? table.paginatedData.map((row) => row.id) : [])
    }
    emptyState={
      <div className="px-4 py-10 text-center text-sm text-text-secondary">
        No members match “{search.query}”.
      </div>
    }
  />

  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-text-muted">
    <span>
      {table.processedData.length} matches, page {table.currentPage} of {table.totalPages}
    </span>
    <div className="flex gap-2">
      <Button
        size="sm"
        variant="outline"
        disabled={table.currentPage <= 1}
        onClick={() => table.setCurrentPage((page) => page - 1)}
      >
        Previous
      </Button>
      <Button
        size="sm"
        variant="outline"
        disabled={table.currentPage >= table.totalPages}
        onClick={() => table.setCurrentPage((page) => page + 1)}
      >
        Next
      </Button>
    </div>
  </div>
</div>`,
        },
      ]),
      demoSection("live-example", "Live example", [
        { key: "guide-data", title: "Searchable member table" },
      ]),
      calloutSection("notes", "Notes and edge cases", [
        {
          tone: "tip",
          title: "Debounce the query for large data",
          body: "`useSearch` runs on each query update. Wrap the query with `useDebouncedValue` when the dataset is large or the accessor list is expensive.",
        },
        {
          tone: "note",
          title: "Select all is view aware",
          body: "`table.selectAll` can scope to the current view. The recipe uses the current page for header selection.",
        },
        {
          tone: "warning",
          title: "Server side data needs server side state",
          body: "These hooks work on an in-memory array. For server pagination, keep the table state but fetch pages from your API instead of slicing locally.",
        },
      ]),
      linksSection("related", "Related docs", [
        { label: "useSearch", to: "/hooks/use-search", description: "Weighted accessors, controlled query, and result limits." },
        { label: "useTableau", to: "/hooks/use-tableau", description: "Filters, sorting, pagination, selection, and removal." },
        { label: "Tableau", to: "/ui/tableau", description: "Rows, avatars, selection, loading, and responsive columns." },
      ]),
    ],
    related: ["/hooks/use-search", "/hooks/use-tableau", "/ui/tableau"],
  }),
  defineGuide({
    slug: "guides/file-uploads",
    title: "Build a file upload flow",
    summary:
      "A custom upload area with type and size validation, previews, removal, and upload progress using useFilePicker.",
    keywords: ["guide", "upload", "files", "images", "preview", "validation"],
    sections: [
      overview([
        "This flow uses `useFilePicker` for the hidden file input, validation, preview URLs, and cleanup. You own the visible button, drop area, previews, and upload request.",
        "The hook does not send the file. It prepares a clean list of `File` objects that your upload function can send with FormData.",
      ]),
      stepsSection("steps", "The flow", [
        { title: "Pick files", body: "The user clicks your button. The hook opens the hidden input and validates the selection." },
        { title: "Show previews", body: "Image and video files include preview URLs. Every file includes a name, size, and type." },
        { title: "Upload", body: "Send the accepted `File` objects to your API. Show progress and a toast when it finishes." },
        { title: "Clean up", body: "Remove files or call clear. Object URLs are revoked automatically." },
      ]),
      codeSection("state", "Step 1: pick and validate", [
        {
          title: "Picker configuration",
          language: "tsx",
          code: `import { useFilePicker } from "@gd3v/hooks";
import { Button, toast } from "@gd3v/ui";

const picker = useFilePicker({
  accept: "image/*,.pdf",
  maxSize: 5,
  maxFiles: 4,
  onError: (error) => {
    toast.error({
      title: error.code === "FILE_TOO_LARGE" ? "File is too large" : "File not accepted",
      description: error.message,
    });
  },
});`,
        },
      ]),
      codeSection("ui", "Step 2: render the upload area", [
        {
          title: "Picker UI",
          language: "tsx",
          code: `<div className="space-y-4">
  <div className="flex items-center justify-between gap-3">
    <div>
      <p className="text-sm font-medium text-foreground">Attachments</p>
      <p className="text-xs text-text-muted">Images or PDF, up to 5 MB each, 4 files total.</p>
    </div>
    <Button size="sm" onClick={picker.pick}>
      Choose files
    </Button>
  </div>

  {picker.files.length > 0 ? (
    <ul className="divide-y divide-border border-y border-border">
      {picker.files.map((file) => (
        <li key={file.id} className="flex items-center gap-3 py-3">
          {file.isImage ? (
            <img
              src={file.previewUrl}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-md border border-border object-cover"
            />
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-[11px] font-medium text-text-muted">
              {file.name.split(".").pop()?.toUpperCase()}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-foreground">{file.name}</p>
            <p className="text-xs text-text-muted">{Math.round(file.size / 1024)} KB</p>
          </div>
          <Button size="sm" variant="ghost" onClick={() => picker.removeFile(file.id)}>
            Remove
          </Button>
        </li>
      ))}
    </ul>
  ) : null}
</div>`,
        },
      ]),
      codeSection("upload", "Step 3: upload accepted files", [
        {
          title: "Upload handler",
          language: "tsx",
          code: `async function upload() {
  const body = new FormData();
  picker.files.forEach((file) => body.append("files", file.file));

  const response = await fetch("/api/attachments", {
    method: "POST",
    body,
  });

  if (!response.ok) {
    toast.error({ title: "Upload failed" });
    return;
  }

  toast.success({ title: "Attachments uploaded" });
  picker.clear();
}`,
        },
      ]),
      demoSection("live-example", "Live example", [
        { key: "guide-uploads", title: "Upload images and PDF files" },
      ]),
      calloutSection("notes", "Notes and edge cases", [
        {
          tone: "warning",
          title: "Validate on the server",
          body: "MIME types and sizes can be spoofed. Check the file signature, size, and extension again on the server.",
        },
        {
          tone: "note",
          title: "Object URL lifetime",
          body: "The hook revokes preview URLs when a file is removed or the component unmounts. Do not reuse a preview URL after cleanup.",
        },
        {
          tone: "tip",
          title: "Show limits before the picker",
          body: "Put the size and type rules in the visible copy so the user knows before choosing a file.",
        },
      ]),
      linksSection("related", "Related docs", [
        { label: "useFilePicker", to: "/hooks/use-file-picker", description: "Full option and return reference." },
        { label: "Files", to: "/utils/files", description: "File size and type label helpers." },
        { label: "Toast", to: "/ui/toast", description: "Upload errors and success feedback." },
      ]),
    ],
    related: ["/hooks/use-file-picker", "/utils/files", "/ui/toast"],
  }),
  defineGuide({
    slug: "guides/overlays",
    title: "Build modals and drawers",
    summary:
      "Use one headless popup manager for a centered modal, a right drawer, and a mobile bottom sheet.",
    keywords: ["guide", "modal", "drawer", "popup", "sheet", "overlay"],
    sections: [
      overview([
        "`usePopup` manages one popup at a time. It handles the portal, backdrop, Escape, scroll lock, and focusable dialog semantics.",
        "The `po-*` and `oc-*` classes from `@gd3v/ui/base.css` give you the standard modal and edge drawer shells. On mobile, the edge drawers become bottom sheets unless you add `.not_page`.",
      ]),
      stepsSection("setup", "Setup", [
        { title: "Mount the provider", body: "Wrap the app in `<PopupProvider>` once. It renders the host and the portal." },
        { title: "Open a modal", body: "Call `open` with a `po-container` body. The header, scrollable body, and footer stay in place." },
        { title: "Open a drawer", body: "Use `placement: \"right\"` and the `oc-right` class for a side drawer." },
      ]),
      codeSection("modal", "Centered modal", [
        {
          title: "Create project modal",
          language: "tsx",
          code: `import { usePopup } from "@gd3v/hooks";
import { Button, Input } from "@gd3v/ui";

const { open } = usePopup();

open({
  placement: "center",
  className: "po-container bg-surface",
  ariaLabel: "Create project",
  content: ({ close }) => (
    <>
      <div className="po-head">
        <h2 className="text-card-title text-foreground">Create project</h2>
      </div>
      <div className="po-body space-y-4">
        <Input label="Project name" placeholder="Release board" />
        <Input label="Repository" placeholder="team/repo" />
      </div>
      <div className="po-foot">
        <Button variant="ghost" onClick={close}>Cancel</Button>
        <Button onClick={() => { createProject(); close(); }}>Create</Button>
      </div>
    </>
  ),
});`,
        },
      ]),
      codeSection("drawer", "Right drawer", [
        {
          title: "Filter drawer",
          language: "tsx",
          code: `open({
  placement: "right",
  className: "oc-right bg-surface",
  ariaLabel: "Filters",
  content: ({ close }) => (
    <>
      <div className="oc-head">
        <h2 className="text-card-title text-foreground">Filters</h2>
      </div>
      <div className="oc-body space-y-4">
        <Input label="Owner" placeholder="Any owner" />
        <Input label="Label" placeholder="Any label" />
      </div>
      <div className="oc-foot">
        <Button variant="ghost" onClick={close}>Reset</Button>
        <Button onClick={close}>Apply</Button>
      </div>
    </>
  ),
});`,
        },
      ]),
      demoSection("live-example", "Live example", [
        { key: "guide-overlays", title: "Modal and drawer launcher" },
      ]),
      calloutSection("notes", "Notes and edge cases", [
        {
          tone: "warning",
          title: "Mount one host",
          body: "Multiple hosts render duplicate overlays. Keep one `<PopupProvider>` or `<PopupHost />` at the app root.",
        },
        {
          tone: "tip",
          title: "Use placement none with care",
          body: "For self-positioned overlays, put the position and layout classes on the popup config itself. An unstyled content wrapper can stretch across the width and catch backdrop clicks.",
        },
        {
          tone: "note",
          title: "Mobile sheets",
          body: "The `oc-left`, `oc-right`, and `oc-top` classes convert to bottom sheets below 768px. Add `not_page` when you want the drawer to stay a side panel.",
        },
      ]),
      linksSection("related", "Related docs", [
        { label: "usePopup", to: "/hooks/use-popup", description: "Placement, config, lifecycle, and imperative API." },
        { label: "Theme and CSS utilities", to: "/ui/theme", description: "Modal and drawer shell classes." },
        { label: "Dropdown", to: "/ui/dropdown", description: "A smaller anchored overlay for menus and filters." },
      ]),
    ],
    related: ["/hooks/use-popup", "/ui/theme", "/ui/dropdown"],
  }),
  defineGuide({
    slug: "guides/notifications",
    title: "Build notification feedback",
    summary:
      "A consistent toast system for saves, failures, background jobs, and actions with retry.",
    keywords: ["guide", "toast", "notification", "feedback", "error", "action"],
    sections: [
      overview([
        "Good feedback answers three questions: did it work, what happened, and what can I do next. The Toast system covers short confirmations, persistent failures, and long tasks that update in place.",
        "Mount one `<Toaster />` in the root. Trigger toasts from event handlers, data services, or route actions.",
      ]),
      bulletsSection("rules", "Rules for useful toasts", [
        "Use a success toast for an action that has finished. Do not use it for every click.",
        "Keep errors persistent when the user must decide something.",
        "Use a loading toast for a task that takes longer than a moment, then update the same toast.",
        "Put one clear action on the toast. More than one action becomes noise.",
      ]),
      codeSection("setup", "Step 1: mount the viewport", [
        {
          title: "Root layout",
          language: "tsx",
          code: `import type { ReactNode } from "react";
import { Toaster } from "@gd3v/ui";

export function Root({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster position="auto" maxVisible={3} />
    </>
  );
}`,
        },
      ]),
      codeSection("variants", "Step 2: pick the right variant", [
        {
          title: "Success, error, and action",
          language: "tsx",
          code: `import { toast } from "@gd3v/ui";

// Short confirmation
toast.success({ title: "Draft saved" });

// A failure that needs a decision
toast.error({
  title: "Could not publish",
  description: "The build failed. Fix the error and try again.",
  duration: 0,
  actions: [
    {
      label: "View build",
      variant: "primary",
      onClick: () => openBuildLog(),
    },
  ],
});

// Undo
toast.info({
  title: "Project archived",
  duration: 8000,
  actions: [{ label: "Undo", onClick: undoArchive }],
});`,
        },
      ]),
      codeSection("loading", "Step 3: update a long task", [
        {
          title: "Loading to success",
          language: "tsx",
          code: `const id = toast.loading("Exporting CSV");

try {
  await exportCsv();
  toast.update(id, {
    variant: "success",
    title: "Export ready",
    description: "The download will start in a moment.",
    duration: 5000,
  });
} catch (error) {
  toast.update(id, {
    variant: "error",
    title: "Export failed",
    duration: 0,
  });
}`,
        },
      ]),
      demoSection("live-example", "Live example", [
        { key: "guide-notifications", title: "Toast variants and actions" },
      ]),
      calloutSection("notes", "Notes and edge cases", [
        {
          tone: "note",
          title: "One viewport",
          body: "A second `<Toaster />` duplicates every notification. Keep one in the root layout.",
        },
        {
          tone: "tip",
          title: "Do not replace inline validation",
          body: "Toasts are for results that happen away from the field. Keep field errors next to the field so the user knows where to fix them.",
        },
        {
          tone: "warning",
          title: "Screen reader load",
          body: "The error variant uses `role=\"alert\"`, the rest use `role=\"status\"`. Avoid firing several toasts at once for one action.",
        },
      ]),
      linksSection("related", "Related docs", [
        { label: "Toast and Toaster", to: "/ui/toast", description: "Full options for the store, viewport, and toast items." },
        { label: "Badge", to: "/ui/badge", description: "Unread counts for notification centers." },
        { label: "Settings form guide", to: "/guides/settings-form", description: "Save, validate, and report form results." },
      ]),
    ],
    related: ["/ui/toast", "/ui/badge", "/guides/settings-form"],
  }),
  defineGuide({
    slug: "guides/nextjs-and-server",
    title: "Next.js and server code",
    summary:
      "Use the components and hooks in Next.js App Router client components, and use the utils package in server components, route handlers, server actions, and Node.",
    keywords: ["guide", "next.js", "app router", "server components", "route handlers", "server actions", "node", "backend", "use client"],
    sections: [
      overview([
        "The Dev Kit works in two places. The UI and hooks packages run in React and Next.js on the client. The utils package runs on the server as well as in the browser.",
        "This guide keeps the Next.js boundary clean: server components fetch and prepare data, client components handle interaction, and route handlers or server actions use the same utility functions.",
      ]),
      bulletsSection("where-it-runs", "Where each package runs", [
        "`@gd3v/ui` renders in React and Next.js client components. Interactive components use state, portals, effects, or browser APIs.",
        "`@gd3v/hooks` runs in client components. Add `\"use client\"` at the top of the file that calls the hook.",
        "`@gd3v/utils` runs in server components, route handlers, server actions, Node scripts, workers, and the browser.",
      ]),
      stepsSection("setup", "Set up the Next.js App Router", [
        { title: "Use app/globals.css", body: "The CLI detects Next.js, uses the PostCSS adapter, and writes the GD3V block into `app/globals.css`. The theme is available to every component." },
        { title: "Add a client provider file", body: "ChronoProvider, PopupProvider, and Toaster need a client boundary. Put them in `app/providers.tsx` with `\"use client\"`." },
        { title: "Keep layout on the server", body: "`app/layout.tsx` stays a server component. It imports the global CSS and renders the client provider around the page." },
        { title: "Use utils on both sides", body: "Import validation, formatting, and sorting helpers in route handlers, server actions, and client components." },
      ]),
      codeSection("app-router", "Step 1: CSS, providers, and layout", [
        {
          title: "app/globals.css",
          language: "css",
          code: `@import "tailwindcss";

/* gd3v:ui:start */
@import "@gd3v/ui/base.css";
@import "./gd3v-theme.css";
@source "../node_modules/@gd3v/ui/dist";
/* gd3v:ui:end */`,
        },
        {
          title: "app/providers.tsx",
          language: "tsx",
          code: `"use client";

import type { ReactNode } from "react";
import { ChronoProvider, Toaster } from "@gd3v/ui";
import { PopupProvider } from "@gd3v/hooks";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ChronoProvider locale="en-US" weekStartsOn={1}>
      <PopupProvider defaultPlacement="center">
        {children}
        <Toaster position="auto" maxVisible={3} />
      </PopupProvider>
    </ChronoProvider>
  );
}`,
        },
        {
          title: "app/layout.tsx",
          language: "tsx",
          code: `import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "./providers";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}`,
        },
      ]),
      codeSection("client", "Step 2: use components and hooks in a client file", [
        {
          title: "app/settings/settings-form.tsx",
          language: "tsx",
          code: `"use client";

import { useRecord } from "@gd3v/hooks";
import { Button, Input, toast } from "@gd3v/ui";

export function SettingsForm({ initialName }: { initialName: string }) {
  const [form, record] = useRecord(
    { name: initialName },
    { rules: { name: { required: true, minLength: 2 } } }
  );

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!record.validate()) {
          toast.error({ title: "Check the name" });
          return;
        }
        toast.success({ title: "Saved" });
      }}
    >
      <Input
        label="Workspace name"
        value={form.name}
        error={record.errors.name}
        onChange={(value) => record.set("name", String(value))}
      />
      <Button type="submit" disabled={!record.isDirty}>
        Save
      </Button>
    </form>
  );
}`,
        },
        {
          title: "app/settings/page.tsx",
          language: "tsx",
          code: `import { SettingsForm } from "./settings-form";

export default function SettingsPage() {
  return <SettingsForm initialName="GD3V Studio" />;
}`,
        },
      ]),
      codeSection("server", "Step 3: use utils in route handlers and server actions", [
        {
          title: "app/api/members/route.ts",
          language: "ts",
          code: `import { filterDataset, runValidation, sortObject } from "@gd3v/utils";

export async function POST(request: Request) {
  const body = await request.json();
  const emailError = runValidation(body.email, { required: true, email: true });

  if (emailError) {
    return Response.json({ error: emailError }, { status: 422 });
  }

  const active = filterDataset(body.members, "status", "active");
  return Response.json({ members: sortObject(active, "name", "asc") });
}`,
        },
        {
          title: "app/actions.ts",
          language: "ts",
          code: `"use server";

import { Record } from "@gd3v/utils";

export async function updateWorkspace(input: { name: string; slug: string }) {
  const record = new Record(input, {
    rules: {
      name: { required: true, minLength: 2 },
      slug: { required: true, pattern: /^[a-z0-9-]+$/ },
    },
  });

  if (!record.isValid) {
    return { ok: false, errors: record.errors };
  }

  // Replace with your database call.
  await db.workspace.update({ data: record.data });
  return { ok: true };
}`,
        },
      ]),
      codeSection("node", "Step 4: use the same helpers in Node", [
        {
          title: "scripts/invoice.ts",
          language: "ts",
          code: `import { addToDate, createId, formatMoney, runValidation } from "@gd3v/utils";

const email = "billing@example.com";
const error = runValidation(email, { required: true, email: true });

if (error) throw new Error(error);

const invoice = {
  id: createId(),
  dueDate: addToDate(new Date(), 14, "d"),
  total: formatMoney(129900, { currency: "USD" }),
};

console.log(invoice);`,
        },
      ]),
      demoSection("live-example", "Live example", [
        { key: "utils-validation", title: "The same validation helper in a browser preview", note: "This demo runs in the browser. Run the same function in a route handler or Node script with the same input." },
      ]),
      calloutSection("notes", "Notes and edge cases", [
        {
          tone: "warning",
          title: "Keep hooks in client components",
          body: "A Next.js server component cannot call `useState`, `useEffect`, or any hook from this package. Add `\"use client\"` to the file that calls the hook.",
        },
        {
          tone: "note",
          title: "Providers need a client file",
          body: "ChronoProvider, PopupProvider, and Toaster hold state or portals. Put them in a dedicated client provider file so the root layout can stay on the server.",
        },
        {
          tone: "note",
          title: "Do not cross the boundary with functions",
          body: "Pass serializable data from server components into client components. Functions, class instances, and DOM nodes cannot cross that boundary.",
        },
        {
          tone: "warning",
          title: "Edge runtimes are not Node",
          body: "Route handlers on the Edge runtime do not have the full Node API. The utils package uses guarded browser helpers and Web Crypto, but check any Node-specific code before deploying to Edge.",
        },
      ]),
      linksSection("related", "Related docs", [
        { label: "Install the Dev Kit", to: "/install", description: "CLI detection for Next.js, Vite, and package managers." },
        { label: "Utilities overview", to: "/utils", description: "Server and browser helpers, validation, dates, money, and files." },
        { label: "Architecture", to: "/architecture", description: "Which package runs where, and why the runtime packages stay independent." },
        { label: "Hooks overview", to: "/hooks", description: "Client behavior for popups, records, tables, and gestures." },
      ]),
    ],
    related: ["/install", "/utils", "/architecture", "/hooks"],
  }),
  defineGuide({
    slug: "guides/theme-overrides",
    title: "Override the theme",
    summary:
      "A practical pass over brand color, radius, field height, and dark mode without touching component internals.",
    keywords: ["guide", "theme", "dark mode", "tokens", "brand", "radius"],
    sections: [
      overview([
        "The theme is a set of CSS variables. The fastest and safest way to make the components match your product is to change those variables in `gd3v-theme.css`.",
        "This recipe changes the brand blue, softens the radius, makes fields taller, and adds a dark surface with a readable primary color.",
      ]),
      stepsSection("principles", "Rules that keep upgrades safe", [
        { title: "Override tokens", body: "Change variables in :root and .dark. Do not target component class names." },
        { title: "Check both themes", body: "Every color change needs a dark counterpart. Test text contrast in both." },
        { title: "Keep one radius scale", body: "Use the radius tokens. If you change one, change the related scale together." },
        { title: "Avoid color mixing for text", body: "Text colors should meet 4.5 to 1. Decorative tints can be softer." },
      ]),
      codeSection("tokens", "Step 1: update the tokens", [
        {
          title: "gd3v-theme.css",
          language: "css",
          code: `:root {
  --primary: #1d4ed8;
  --accent: #c2410c;
  --background: #ffffff;
  --surface: #f8fafc;
  --border: #e2e8f0;
  --input-height: 44px;
}

.dark {
  --primary: #93c5fd;
  --accent: #fdba74;
  --background: #0b1120;
  --surface: #111827;
  --border: #273449;
}

@theme {
  --radius-primary: 10px;
  --radius-secondary: 8px;
}`,
        },
      ]),
      codeSection("toggle", "Step 2: own the theme toggle", [
        {
          title: "Apply the class before paint",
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
        {
          title: "Toggle at runtime",
          language: "tsx",
          code: `function toggleTheme() {
  const root = document.documentElement;
  const next = root.classList.contains("dark") ? "light" : "dark";
  root.classList.toggle("dark", next === "dark");
  root.style.colorScheme = next;
  localStorage.setItem("gd3v_docs_theme", next);
}`,
        },
      ]),
      demoSection("live-example", "Live example", [
        { key: "guide-theme", title: "Tokens in the current theme" },
      ]),
      calloutSection("notes", "Notes and edge cases", [
        {
          tone: "warning",
          title: "Contrast is a product requirement",
          body: "A brand color can fail on a surface. Check the primary text color, muted labels, borders, and disabled states in both themes.",
        },
        {
          tone: "note",
          title: "The CLI keeps your file",
          body: "Re-running `gd3v add ui` does not overwrite `gd3v-theme.css`. Keep it under version control.",
        },
        {
          tone: "tip",
          title: "Scope a theme when needed",
          body: "You can wrap a section in a container with a `.dark` class to preview dark surfaces, but the token values are global. Do not use scoped classes as a second theme.",
        },
      ]),
      linksSection("related", "Related docs", [
        { label: "Theming and dark mode", to: "/theming", description: "The core token and dark mode reference." },
        { label: "Theme and CSS utilities", to: "/ui/theme", description: "Stylesheet entry points and layout utility classes." },
        { label: "CLI theme setup", to: "/cli/theme", description: "How the CLI copies and patches the theme." },
      ]),
    ],
    related: ["/theming", "/ui/theme", "/cli/theme"],
  }),
];

import { useState, type ComponentType } from "react";
import {
  useFilePicker,
  usePopup,
  useRecord,
  useSearch,
  useTableau,
} from "@gd3v/hooks";
import {
  Button,
  Input,
  SearchBar,
  Select,
  Switch,
  Tableau,
  TextArea,
  toast,
} from "@gd3v/ui";
import { Check, Upload, X } from "lucide-react";

function GuideSettingsDemo() {
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [form, record] = useRecord(
    {
      name: "GD3V Studio",
      slug: "gd3v-studio",
      plan: "team",
      region: "us-east",
      alerts: true,
      digest: false,
      description: "Tools for teams that ship React apps.",
    },
    {
      rules: {
        name: { required: true, minLength: 2, maxLength: 60 },
        slug: { required: true, pattern: /^[a-z0-9-]+$/ },
        plan: { required: true },
        region: { required: true },
        description: { maxLength: 240 },
      },
    }
  );

  function save() {
    if (!record.validate()) {
      toast.error({ title: "Check the highlighted fields" });
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedAt(new Date().toLocaleTimeString());
      record.reset();
      toast.success({ title: "Settings saved" });
    }, 900);
  }

  return (
    <div className="max-w-2xl space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="Workspace name"
          value={form.name}
          error={record.errors.name}
          onChange={(value) => record.set("name", String(value))}
        />
        <Input
          label="Workspace slug"
          description="Lowercase letters, numbers, and hyphens."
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
      </div>

      <Switch
        checked={form.alerts}
        onChange={(checked) => record.set("alerts", checked)}
        label="Failure alerts"
        description="Send a notification when a deploy fails."
      />
      <Switch
        checked={form.digest}
        onChange={(checked) => record.set("digest", checked)}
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

      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
        <Button disabled={!record.isDirty} loading={saving} onClick={save}>
          Save changes
        </Button>
        <Button variant="ghost" onClick={() => record.reset()} disabled={!record.isDirty}>
          Reset
        </Button>
        <span className="text-[11px] text-text-muted">
          {savedAt ? `Last saved at ${savedAt}` : "Change a field to enable save."}
        </span>
      </div>

      <div className="rounded-lg border border-border bg-background p-3 font-mono text-[11px] text-text-secondary">
        <p>isDirty: <span className="text-foreground">{String(record.isDirty)}</span></p>
        <p>isValid: <span className="text-foreground">{String(record.isValid)}</span></p>
        <p>changed: <span className="text-foreground">{record.getChangedKeys().join(", ") || "none"}</span></p>
      </div>
    </div>
  );
}

const MEMBERS = [
  { id: 1, name: "Ada Lovelace", role: "Admin", team: "Platform", status: "Active" },
  { id: 2, name: "Grace Hopper", role: "Engineer", team: "Compiler", status: "Active" },
  { id: 3, name: "Alan Turing", role: "Engineer", team: "Research", status: "Invited" },
  { id: 4, name: "Margaret Hamilton", role: "Lead", team: "Flight", status: "Active" },
  { id: 5, name: "Ken Thompson", role: "Engineer", team: "Systems", status: "Active" },
  { id: 6, name: "Barbara Liskov", role: "Advisor", team: "Platform", status: "Invited" },
  { id: 7, name: "Donald Knuth", role: "Advisor", team: "Research", status: "Active" },
  { id: 8, name: "Katherine Johnson", role: "Analyst", team: "Flight", status: "Active" },
];

function GuideDataDemo() {
  const search = useSearch(MEMBERS, {
    accessors: [
      { accessor: "name", priority: 4 },
      { accessor: "team", priority: 2 },
      "role",
      "status",
    ],
    limit: 100,
  });
  const table = useTableau(search.results, {
    rowKey: "id",
    initialPageSize: 4,
    initialSort: { key: "name", direction: "asc" },
  });
  const [selected, setSelected] = useState<unknown[]>([]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-2">
        <div className="min-w-56 flex-1">
          <SearchBar
            placeholder="Search people, teams, or roles"
            value={search.query}
            onChange={search.setQuery}
            action={
              search.query ? (
                <button type="button" onClick={search.clear} className="text-[11px] text-text-muted hover:text-foreground">
                  Clear
                </button>
              ) : null
            }
          />
        </div>
        <Button size="sm" variant="outline" onClick={() => table.sort("name")}>
          Sort name ({table.sortConfig.direction})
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
        onSelectRow={(key, _index, checked) =>
          setSelected((current) => (checked ? [...current, key] : current.filter((value) => value !== key)))
        }
        onSelectAll={(checked) =>
          setSelected(checked ? table.paginatedData.map((row) => row.id) : [])
        }
        emptyState={
          <div className="px-4 py-8 text-center text-[13px] text-text-secondary">
            No members match “{search.query}”.
          </div>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-text-muted">
        <span>
          {table.processedData.length} matches, page {table.currentPage} of {table.totalPages}
        </span>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" disabled={table.currentPage <= 1} onClick={() => table.setCurrentPage((page) => page - 1)}>
            Previous
          </Button>
          <Button size="sm" variant="outline" disabled={table.currentPage >= table.totalPages} onClick={() => table.setCurrentPage((page) => page + 1)}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

function GuideUploadsDemo() {
  const [uploading, setUploading] = useState(false);
  const picker = useFilePicker({
    accept: "image/*,.pdf",
    maxSize: 5,
    maxFiles: 4,
    onError: (error) => toast.error({ title: "File not accepted", description: error.message }),
  });

  function upload() {
    if (picker.files.length === 0) {
      toast.info("Choose at least one file");
      return;
    }

    setUploading(true);
    window.setTimeout(() => {
      setUploading(false);
      picker.clear();
      toast.success({ title: "Attachments uploaded" });
    }, 1100);
  }

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[13px] font-medium text-foreground">Attachments</p>
          <p className="text-[12px] text-text-muted">Images or PDF, up to 5 MB each, 4 files total.</p>
        </div>
        <Button size="sm" onClick={picker.pick} icon={<Upload size={14} strokeWidth={1.8} />}>
          Choose files
        </Button>
      </div>

      {picker.files.length > 0 ? (
        <ul className="divide-y divide-border border-y border-border">
          {picker.files.map((file) => (
            <li key={file.id} className="flex items-center gap-3 py-2.5">
              {file.isImage ? (
                <img
                  src={file.previewUrl}
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-md border border-border object-cover"
                />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-[10px] font-medium text-text-muted">
                  {file.name.split(".").pop()?.toUpperCase()}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12px] text-foreground">{file.name}</span>
                <span className="block text-[11px] text-text-muted">{Math.round(file.size / 1024)} KB</span>
              </span>
              <button
                type="button"
                onClick={() => picker.removeFile(file.id)}
                className="inline-flex min-h-9 items-center gap-1 text-[11px] text-text-muted hover:text-rose-600"
              >
                <X size={13} strokeWidth={1.8} aria-hidden="true" />
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg border border-dashed border-border-strong bg-background px-4 py-8 text-center text-[12px] text-text-secondary">
          No files chosen. The preview URL is revoked when a file is removed.
        </p>
      )}

      <div className="flex items-center gap-2">
        <Button size="sm" loading={uploading} onClick={upload} disabled={picker.files.length === 0}>
          Upload attachments
        </Button>
        {picker.files.length > 0 ? (
          <Button size="sm" variant="ghost" onClick={picker.clear}>
            Clear all
          </Button>
        ) : null}
      </div>
    </div>
  );
}

function GuideOverlaysDemo() {
  const { open } = usePopup();

  function openModal() {
    open({
      placement: "center",
      className: "po-container bg-surface",
      ariaLabel: "Create project",
      content: ({ close }) => (
        <>
          <div className="po-head">
            <h3 className="text-card-title text-foreground">Create project</h3>
            <button type="button" onClick={close} className="text-[12px] text-text-muted hover:text-foreground">
              Close
            </button>
          </div>
          <div className="po-body space-y-3">
            <Input label="Project name" placeholder="Release board" />
            <Input label="Repository" placeholder="team/repo" />
          </div>
          <div className="po-foot">
            <Button variant="ghost" onClick={close}>Cancel</Button>
            <Button
              onClick={() => {
                close();
                toast.success({ title: "Project created" });
              }}
            >
              Create project
            </Button>
          </div>
        </>
      ),
    });
  }

  function openDrawer() {
    open({
      placement: "right",
      className: "oc-right bg-surface",
      ariaLabel: "Filters",
      content: ({ close }) => (
        <>
          <div className="oc-head">
            <h3 className="text-card-title text-foreground">Filters</h3>
            <button type="button" onClick={close} className="text-[12px] text-text-muted hover:text-foreground">
              Close
            </button>
          </div>
          <div className="oc-body space-y-3">
            <Input label="Owner" placeholder="Any owner" />
            <Input label="Label" placeholder="Any label" />
            <Input label="Status" placeholder="Any status" />
          </div>
          <div className="oc-foot">
            <Button variant="ghost" onClick={close}>Reset</Button>
            <Button onClick={close}>Apply filters</Button>
          </div>
        </>
      ),
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={openModal}>Open modal</Button>
      <Button variant="outline" onClick={openDrawer}>Open drawer</Button>
      <span className="self-center text-[12px] text-text-muted">Escape and the backdrop close both.</span>
    </div>
  );
}

function GuideNotificationsDemo() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => toast.success({ title: "Draft saved" })}>
          Success
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            toast.info({
              title: "Project archived",
              duration: 8000,
              actions: [{ label: "Undo", onClick: () => toast.success("Archive undone") }],
            })
          }
        >
          Undo action
        </Button>
        <Button
          size="sm"
          variant="danger"
          onClick={() =>
            toast.error({
              title: "Could not publish",
              description: "The build failed.",
              duration: 0,
              actions: [{ label: "View build", variant: "primary", onClick: () => toast.info("Opening build log") }],
            })
          }
        >
          Persistent error
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            const id = toast.loading("Exporting CSV");
            window.setTimeout(() => {
              toast.update(id, {
                variant: "success",
                title: "Export ready",
                description: "The download will start in a moment.",
                duration: 4000,
              });
            }, 1300);
          }}
        >
          Loading then success
        </Button>
      </div>
      <p className="text-[12px] text-text-muted">Errors stay open until dismissed when you set duration to 0.</p>
    </div>
  );
}

function GuideThemeDemo() {
  const swatches = [
    { label: "Primary", varName: "--primary" },
    { label: "Accent", varName: "--accent" },
    { label: "Background", varName: "--background" },
    { label: "Surface", varName: "--surface" },
    { label: "Border", varName: "--border" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
      <div className="space-y-2">
        {swatches.map((swatch) => (
          <div key={swatch.label} className="flex items-center gap-3 rounded-lg border border-border bg-background p-2.5">
            <span
              className="h-7 w-7 shrink-0 rounded-md border border-border-strong"
              style={{ backgroundColor: `var(${swatch.varName})` }}
              aria-hidden="true"
            />
            <span className="text-[12px] text-foreground">{swatch.label}</span>
            <span className="ml-auto font-mono text-[10px] text-text-muted">{swatch.varName}</span>
          </div>
        ))}
      </div>
      <div className="space-y-3 rounded-lg border border-border bg-background p-3">
        <p className="text-[12px] font-medium text-foreground">Same components, current tokens</p>
        <Input label="Workspace" placeholder="GD3V Studio" />
        <Switch checked label="Failure alerts" onChange={() => undefined} />
        <div className="flex gap-2">
          <Button size="sm">Save</Button>
          <Button size="sm" variant="outline" icon={<Check size={14} strokeWidth={1.8} />}>
            Validated
          </Button>
        </div>
      </div>
    </div>
  );
}

export const GUIDE_DEMOS: Record<string, ComponentType> = {
  "guide-settings": GuideSettingsDemo,
  "guide-data": GuideDataDemo,
  "guide-uploads": GuideUploadsDemo,
  "guide-overlays": GuideOverlaysDemo,
  "guide-notifications": GuideNotificationsDemo,
  "guide-theme": GuideThemeDemo,
};

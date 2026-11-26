import { useState, type ComponentType } from "react";
import {
  useDebouncedValue,
  useFilePicker,
  useKeyboardShortcut,
  useListNavigator,
  useLocalStorage,
  useLongPress,
  useMediaQuery,
  usePopup,
  useQueryParams,
  useRecord,
  useSearch,
  useStateless,
  useSwipe,
  useTableau,
  type PopupPlacement,
} from "@gd3v/hooks";
import { Button, Input, Select, toast } from "@gd3v/ui";
import { Trash2 } from "lucide-react";

function PopupDemo() {
  const { open } = usePopup();
  const [placement, setPlacement] = useState<PopupPlacement>("center");

  function launch() {
    if (placement === "right") {
      open({
        placement: "right",
        className: "oc-right bg-surface",
        ariaLabel: "Filter drawer",
        content: ({ close }) => (
          <>
            <div className="oc-head">
              <h3 className="text-card-title text-foreground">Filters</h3>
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
      });
      return;
    }

    open({
      placement,
      className: "m-4 w-full max-w-md rounded-lg border border-border bg-surface p-5",
      ariaLabel: "Popup example",
      content: ({ close }) => (
        <div className="space-y-4">
          <div>
            <h3 className="text-card-title text-foreground">Placement: {String(placement)}</h3>
            <p className="mt-1 text-[13px] leading-relaxed text-text-secondary">
              Escape and the backdrop close this popup. Body scroll is locked while it is open.
            </p>
          </div>
          <div className="flex justify-end">
            <Button size="sm" onClick={close}>Close</Button>
          </div>
        </div>
      ),
    });
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="w-48">
        <Select
          label="Placement"
          value={String(placement)}
          onChange={(option) => setPlacement(option.value as PopupPlacement)}
          options={["center", "top", "bottom", "left", "right", "top-left", "bottom-right", "none"].map((value) => ({
            value,
            label: value,
          }))}
        />
      </div>
      <Button onClick={launch}>Open popup</Button>
    </div>
  );
}

function RecordDemo() {
  const [form, record] = useRecord(
    { name: "Ada Lovelace", email: "ada@gd3v.dev", password: "", confirm: "" },
    {
      rules: {
        name: { required: true, minLength: 2 },
        email: { required: true, email: true },
        password: { required: true, minLength: 6 },
      },
      crossRules: [
        {
          fields: ["password", "confirm"],
          validate: (data) =>
            data.password && data.confirm && data.password !== data.confirm
              ? { confirm: "Passwords do not match" }
              : null,
        },
      ],
    }
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="Name"
          value={form.name}
          error={record.errors.name}
          onChange={(value) => record.set("name", String(value))}
        />
        <Input
          label="Email"
          value={form.email}
          error={record.errors.email}
          onChange={(value) => record.set("email", String(value))}
        />
        <Input
          label="Password"
          type="password"
          value={form.password}
          error={record.errors.password}
          onChange={(value) => record.set("password", String(value))}
        />
        <Input
          label="Confirm password"
          type="password"
          value={form.confirm}
          error={record.errors.confirm}
          onChange={(value) => record.set("confirm", String(value))}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
        <span className="font-mono text-[11px] text-text-muted">
          Changed: {record.getChangedKeys().join(", ") || "none"}
        </span>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => record.reset()}>Reset</Button>
          <Button
            size="sm"
            onClick={() => {
              if (record.validate()) toast.success("Record is valid");
              else toast.error("Fix the highlighted fields");
            }}
          >
            Validate
          </Button>
        </div>
      </div>
    </div>
  );
}

const PEOPLE = [
  { id: 1, name: "Ada Lovelace", role: "Admin", team: "Platform", status: "Active" },
  { id: 2, name: "Grace Hopper", role: "Engineer", team: "Compiler", status: "Active" },
  { id: 3, name: "Alan Turing", role: "Engineer", team: "Research", status: "Invited" },
  { id: 4, name: "Margaret Hamilton", role: "Lead", team: "Flight", status: "Active" },
  { id: 5, name: "Ken Thompson", role: "Engineer", team: "Systems", status: "Active" },
  { id: 6, name: "Barbara Liskov", role: "Advisor", team: "Platform", status: "Invited" },
  { id: 7, name: "Donald Knuth", role: "Advisor", team: "Research", status: "Active" },
];

function TableauDemo() {
  const table = useTableau(PEOPLE, {
    rowKey: "id",
    initialPageSize: 4,
    initialSort: { key: "name", direction: "asc" },
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          placeholder="Filter name"
          value={table.filters.name ?? ""}
          onChange={(value) => {
            table.setFilters((current) => ({ ...current, name: String(value) }));
            table.setCurrentPage(1);
          }}
          className="max-w-xs"
        />
        <Button size="sm" variant="outline" onClick={() => table.sort("name")}>
          Sort name ({table.sortConfig.direction})
        </Button>
      </div>

      <div className="overflow-hidden rounded-lg border border-border">
        <table className="w-full text-left text-[12px]">
          <thead className="bg-surface-secondary text-text-secondary">
            <tr>
              <th className="px-3 py-2 font-medium">Name</th>
              <th className="hidden px-3 py-2 font-medium sm:table-cell">Role</th>
              <th className="hidden px-3 py-2 font-medium sm:table-cell">Team</th>
              <th className="px-3 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {table.paginatedData.map((row) => (
              <tr key={row.id} className="border-t border-border">
                <td className="px-3 py-2 text-foreground">{row.name}</td>
                <td className="hidden px-3 py-2 text-text-secondary sm:table-cell">{row.role}</td>
                <td className="hidden px-3 py-2 text-text-secondary sm:table-cell">{row.team}</td>
                <td className="px-3 py-2 text-text-secondary">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-[11px] text-text-muted">
        <span>
          {table.processedData.length} rows, page {table.currentPage} of {table.totalPages}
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

function SearchDemo() {
  const { results, query, setQuery, clear } = useSearch(PEOPLE, {
    accessors: [
      { accessor: "name", priority: 4 },
      { accessor: "team", priority: 2 },
      "role",
      "status",
    ],
  });

  return (
    <div className="max-w-xl space-y-3">
      <div className="flex gap-2">
        <Input
          placeholder="Search people"
          value={query}
          onChange={(value) => setQuery(String(value))}
          className="flex-1"
        />
        <Button size="sm" variant="outline" onClick={clear} disabled={!query}>Clear</Button>
      </div>
      <ul className="divide-y divide-border border-y border-border">
        {results.map((person) => (
          <li key={person.id} className="flex items-center justify-between py-2 text-[13px]">
            <span className="text-foreground">{person.name}</span>
            <span className="text-text-muted">{person.team}</span>
          </li>
        ))}
        {results.length === 0 ? (
          <li className="py-4 text-[13px] text-text-secondary">No matches for “{query}”.</li>
        ) : null}
      </ul>
    </div>
  );
}

function FilePickerDemo() {
  const picker = useFilePicker({
    accept: "image/*,.pdf",
    maxSize: 5,
    maxFiles: 3,
    onError: (error) => toast.error({ title: "File not accepted", description: error.message }),
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" onClick={picker.pick}>Choose files</Button>
        {picker.files.length > 0 ? (
          <Button size="sm" variant="outline" onClick={picker.clear}>Clear all</Button>
        ) : null}
      </div>
      {picker.error ? <p className="text-[12px] text-rose-600 dark:text-rose-400">{picker.error.message}</p> : null}
      {picker.files.length > 0 ? (
        <ul className="divide-y divide-border border-y border-border">
          {picker.files.map((file) => (
            <li key={file.id} className="flex items-center gap-3 py-2.5">
              {file.isImage ? (
                <img src={file.previewUrl} alt="" width={36} height={36} className="h-9 w-9 rounded-md border border-border object-cover" />
              ) : (
                <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-[10px] text-text-muted">
                  {file.name.split(".").pop()?.toUpperCase()}
                </span>
              )}
              <span className="min-w-0 flex-1 truncate text-[12px] text-foreground">{file.name}</span>
              <button
                type="button"
                onClick={() => picker.removeFile(file.id)}
                className="inline-flex min-h-9 items-center gap-1 text-[11px] text-text-muted hover:text-rose-600"
              >
                <Trash2 size={13} strokeWidth={1.8} aria-hidden="true" />
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[12px] text-text-muted">Images or PDF, up to 5 MB each, 3 files total.</p>
      )}
    </div>
  );
}

function StorageDemo() {
  const [note, setNote, resetNote] = useLocalStorage("gd3v_demo_note", "Hello GD3V");

  return (
    <div className="max-w-md space-y-3">
      <Input label="Persisted note" value={note} onChange={(value) => setNote(String(value))} />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={resetNote}>Reset storage</Button>
        <span className="text-[11px] text-text-muted">Reload the page. The value stays.</span>
      </div>
    </div>
  );
}

function QueryParamsDemo() {
  const params = useQueryParams("?tab=settings&page=2");

  return (
    <div className="rounded-lg border border-border bg-background p-3 font-mono text-[12px] text-text-secondary">
      <p>tab = {params.tab ?? "undefined"}</p>
      <p>page = {params.page ?? "undefined"}</p>
      <p className="mt-2 font-sans text-[11px] text-text-muted">
        The demo passes an explicit query string instead of reading the browser URL.
      </p>
    </div>
  );
}

function DebounceDemo() {
  const [value, setValue] = useState("");
  const debounced = useDebouncedValue(value, 400);

  return (
    <div className="max-w-md space-y-3">
      <Input label="Type here" value={value} onChange={(next) => setValue(String(next))} />
      <div className="rounded-lg border border-border bg-background p-3 font-mono text-[12px]">
        <p className="text-text-muted">Immediate</p>
        <p className="text-foreground">{value || "(empty)"}</p>
        <p className="mt-2 text-text-muted">Debounced after 400ms</p>
        <p className="text-docs-link">{debounced || "(empty)"}</p>
      </div>
    </div>
  );
}

function StatelessDemo() {
  const [ref, setValue] = useStateless(0);
  const [snapshot, setSnapshot] = useState(0);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm" variant="outline" onClick={() => setValue((current) => current + 1)}>
        Increment silently
      </Button>
      <Button size="sm" onClick={() => setSnapshot(ref.current)}>
        Read ref
      </Button>
      <span className="font-mono text-[12px] text-text-muted">Snapshot: {snapshot}</span>
    </div>
  );
}

function MediaQueryDemo() {
  const isMobile = useMediaQuery("mobile");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const viewport = useMediaQuery();

  return (
    <div className="space-y-2 text-[12px]">
      <p className="font-mono text-text-secondary">
        useMediaQuery(&quot;mobile&quot;) = <strong className="text-docs-link">{String(isMobile)}</strong>
      </p>
      <p className="font-mono text-text-secondary">
        prefers-reduced-motion = <strong className="text-docs-link">{String(reduceMotion)}</strong>
      </p>
      <p className="font-mono text-text-secondary">
        viewport = <strong className="text-foreground">{viewport.width} × {viewport.height}</strong>, {viewport.breakpoint}
      </p>
    </div>
  );
}

function KeyboardShortcutDemo() {
  const [count, setCount] = useState(0);

  useKeyboardShortcut(["shift", "d"], () => {
    setCount((value) => value + 1);
    toast.success("Shift + D pressed");
  });

  return (
    <div className="flex flex-wrap items-center gap-3">
      <kbd className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-foreground">
        Shift + D
      </kbd>
      <span className="text-[12px] text-text-secondary">Press it anywhere on this page.</span>
      <span className="font-mono text-[12px] text-text-muted">Count: {count}</span>
    </div>
  );
}

function LongPressDemo() {
  const [count, setCount] = useState(0);
  const handlers = useLongPress({
    allowMouse: true,
    onLongPress: () => {
      setCount((value) => value + 1);
      toast.success("Long press fired");
    },
  });

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        {...handlers}
        className="cursor-pointer select-none rounded-lg border border-border bg-background px-4 py-2.5 text-[12px] font-medium text-foreground"
      >
        Hold for 450ms
      </div>
      <span className="font-mono text-[12px] text-text-muted">Fired: {count}</span>
    </div>
  );
}

function SwipeDemo() {
  const [count, setCount] = useState(0);
  const { handlers, deltaX, isSwiping } = useSwipe({
    onSwipeLeft: () => {
      setCount((value) => value + 1);
      toast.info("Swiped left");
    },
    onSwipeRight: () => {
      setCount((value) => value + 1);
      toast.info("Swiped right");
    },
  });

  return (
    <div className="space-y-2">
      <div
        {...handlers}
        style={{ transform: isSwiping ? `translateX(${Math.max(-80, Math.min(80, deltaX))}px)` : undefined }}
        className="rounded-lg border border-dashed border-border-strong bg-background px-4 py-3 text-[12px] text-text-secondary"
      >
        Swipe here on a touch screen
      </div>
      <p className="font-mono text-[11px] text-text-muted">Swipes: {count}</p>
    </div>
  );
}

function ListNavigatorDemo() {
  const steps = [
    { id: "account", title: "Account" },
    { id: "billing", title: "Billing" },
    { id: "confirm", title: "Confirm" },
  ];

  const nav = useListNavigator({
    elements: steps,
    className: "cursor-pointer rounded-lg border px-3 py-2 text-[12px] transition-colors",
    activeClass: "border-primary bg-surface text-foreground",
    inactiveClass: "border-border bg-background text-text-secondary",
    renderItem: (step, { isActive }) => (
      <span>{isActive ? "Active" : "Step"}: {step.title}</span>
    ),
  });

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">{nav.renderedItems}</div>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="outline" onClick={nav.prev}>Previous</Button>
        <Button size="sm" onClick={nav.next}>Next</Button>
        <span className="font-mono text-[11px] text-text-muted">
          {nav.activeNumber} of {steps.length}
        </span>
      </div>
    </div>
  );
}

export const HOOK_DEMOS: Record<string, ComponentType> = {
  "hooks-popup": PopupDemo,
  "hooks-record": RecordDemo,
  "hooks-tableau": TableauDemo,
  "hooks-search": SearchDemo,
  "hooks-file-picker": FilePickerDemo,
  "hooks-storage": StorageDemo,
  "hooks-query-params": QueryParamsDemo,
  "hooks-debounce": DebounceDemo,
  "hooks-stateless": StatelessDemo,
  "hooks-media-query": MediaQueryDemo,
  "hooks-keyboard-shortcut": KeyboardShortcutDemo,
  "hooks-long-press": LongPressDemo,
  "hooks-swipe": SwipeDemo,
  "hooks-list-navigator": ListNavigatorDemo,
};

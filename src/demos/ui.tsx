import { useState, type ComponentType } from "react";
import {
  Accordion,
  AvatarStack,
  Badge,
  Button,
  Calendar,
  DatePicker,
  DateTimePicker,
  Dropdown,
  Input,
  Loader,
  OTPInput,
  Pressable,
  Profile,
  RichTextEditor,
  SearchBar,
  Select,
  Square,
  Stack,
  Switch,
  Tableau,
  TextArea,
  TimePicker,
  Tooltip,
  toast,
  useMediaQuery,
} from "@gd3v/ui";
import { Bell, Mail, MoreHorizontal, Plus, Search } from "lucide-react";

function ThemeDemo() {
  const swatches = [
    { label: "bg-background", varName: "--background" },
    { label: "bg-surface", varName: "--surface" },
    { label: "bg-surface-secondary", varName: "--surface-secondary" },
    { label: "bg-primary", varName: "--primary" },
    { label: "bg-accent", varName: "--accent" },
    { label: "border-border", varName: "--border" },
  ];

  return (
    <div className="space-y-3">
      <div className="grid-150-fit gap-3">
        {swatches.map((swatch) => (
          <div key={swatch.label} className="flex items-center gap-3 rounded-lg border border-border bg-background p-2.5">
            <span
              className="h-8 w-8 shrink-0 rounded-md border border-border-strong"
              style={{ backgroundColor: `var(${swatch.varName})` }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="truncate font-mono text-[11px] font-medium text-foreground">{swatch.label}</p>
              <p className="truncate font-mono text-[10px] text-text-muted">{swatch.varName}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="text-[12px] text-text-muted">
        Switch the site theme in the header. The same markup reads the dark tokens.
      </p>
    </div>
  );
}

function ButtonDemo() {
  const [loading, setLoading] = useState(false);
  const variants = ["primary", "secondary", "outline", "ghost", "danger"] as const;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2.5">
        {variants.map((variant) => (
          <Button key={variant} variant={variant} size="sm" onClick={() => toast.info(`Clicked ${variant}`)}>
            {variant}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-4">
        <Button size="sm" variant="outline" onClick={() => setLoading((value) => !value)}>
          Toggle loading
        </Button>
        <Button size="sm" loading={loading} icon={<Plus size={15} strokeWidth={1.8} />}>
          Create project
        </Button>
        <Button size="lg" variant="primary" trailingIcon={<span aria-hidden="true">→</span>}>
          Large action
        </Button>
      </div>
    </div>
  );
}

function LoaderDemo() {
  return (
    <div className="flex flex-wrap items-center gap-8">
      <div className="flex items-center gap-4">
        <Loader size="1.5rem" />
        <span className="text-[13px] text-text-secondary">Primary</span>
      </div>
      <div className="flex items-center gap-4">
        <Loader color="success" size="2rem" ringWidth="4px" />
        <span className="text-[13px] text-text-secondary">Success</span>
      </div>
      <div className="flex items-center gap-4">
        <Loader color="danger" size="2.5rem" ringWidth="5px" />
        <span className="text-[13px] text-text-secondary">Danger</span>
      </div>
    </div>
  );
}

function PressableDemo() {
  const [pending, setPending] = useState<string | null>(null);

  function run(label: string) {
    setPending(label);
    window.setTimeout(() => {
      setPending(null);
      toast.success(`${label} finished`);
    }, 1200);
  }

  return (
    <div className="max-w-sm divide-y divide-border overflow-hidden rounded-lg border border-border bg-background">
      <Pressable className="justify-between px-3 py-2.5" onClick={() => toast.info("Opening profile")}>
        <span>Profile settings</span>
      </Pressable>
      <Pressable
        className="justify-between px-3 py-2.5"
        loading={pending === "Sync"}
        onClick={() => run("Sync")}
      >
        <span>Sync workspace</span>
      </Pressable>
      <Pressable className="justify-between px-3 py-2.5" onClick={() => toast.info("Opening members")}>
        <span>Manage members</span>
      </Pressable>
    </div>
  );
}

function SquareDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <Square
          aria-label="Increment"
          className="border border-border bg-background text-foreground"
          onPress={() => setCount((value) => value + 1)}
        >
          <Plus size={16} strokeWidth={1.8} aria-hidden="true" />
        </Square>
        <Square
          aria-label="More actions"
          className="border border-border bg-background text-foreground"
          onPress={() => toast.info("Row menu")}
        >
          <MoreHorizontal size={16} strokeWidth={1.8} aria-hidden="true" />
        </Square>
        <span className="font-mono text-[12px] text-text-muted">Increments: {count}</span>
      </div>
      <button
        type="button"
        onClick={() => toast.info("The row action ran. The square click stayed inside.")}
        className="flex w-full max-w-sm items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5 text-left text-[13px] text-foreground"
      >
        Clickable row
        <Square
          aria-label="Row actions"
          className="text-text-secondary"
          onPress={() => toast.success("Nested action only")}
        >
          <MoreHorizontal size={16} strokeWidth={1.8} aria-hidden="true" />
        </Square>
      </button>
    </div>
  );
}

function BadgeDemo() {
  const [count, setCount] = useState(14);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-5">
        <Badge count={count} max={9} visuallyHidden={`${count} unread alerts`}>
          <Square aria-label="Notifications" className="border border-border bg-background text-foreground" onPress={() => setCount((value) => value + 1)}>
            <Bell size={18} strokeWidth={1.8} aria-hidden="true" />
          </Square>
        </Badge>
        <Badge dot>
          <Profile name="Ada Lovelace" size={40} />
        </Badge>
        <span className="text-[12px] text-text-muted">Count {count}. The max is 9, so larger values show 9+.</span>
      </div>
    </div>
  );
}

function ProfileDemo() {
  return (
    <div className="flex flex-wrap items-center gap-5">
      <div className="flex flex-col items-center gap-1.5">
        <Profile name="Ada Lovelace" size={48} online />
        <span className="text-[11px] text-text-muted">Online</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <Profile name="Grace Hopper" size={48} radius={10} />
        <span className="text-[11px] text-text-muted">Rounded square</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <Profile name="Alan Turing" size={48} color="#1d4ed8" />
        <span className="text-[11px] text-text-muted">Custom color</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <Profile name="Margaret Hamilton" size={48} noBackground />
        <span className="text-[11px] text-text-muted">No background</span>
      </div>
    </div>
  );
}

function AvatarStackDemo() {
  return (
    <AvatarStack
      maxCount={3}
      avatars={[
        { name: "Ada Lovelace" },
        { name: "Grace Hopper" },
        { name: "Alan Turing" },
        { name: "Margaret Hamilton" },
        { name: "Ken Thompson" },
      ]}
      onMoreClick={(avatars) => toast.info(`${avatars.length} people in this workspace`)}
    />
  );
}

function AccordionDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Accordion header="Plain disclosure" defaultOpen>
        <p className="text-[13px] leading-relaxed text-text-secondary">
          The plain variant is borderless. Use it inside a larger section where the section already has a surface.
        </p>
      </Accordion>
      <Accordion header="Card disclosure" variant="card">
        <p className="text-[13px] leading-relaxed text-text-secondary">
          The card variant adds a surface and a border. The collapsed panel is inert, so controls inside it cannot be tabbed.
        </p>
      </Accordion>
    </div>
  );
}

function StackDemo() {
  const [overlap, setOverlap] = useState(true);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="space-y-2">
        <p className="text-[12px] font-medium text-foreground">Flex row</p>
        <Stack direction="row" gap={10} align="center">
          <Stack.Item grow={1}>
            <div className="rounded-lg border border-border bg-background px-3 py-2 text-[12px] text-text-secondary">Grow</div>
          </Stack.Item>
          <Stack.Item shrink={0}>
            <div className="rounded-lg border border-border bg-background px-3 py-2 text-[12px] text-text-secondary">Fixed</div>
          </Stack.Item>
        </Stack>
      </div>
      <div className="space-y-3">
        <Switch checked={overlap} onChange={setOverlap} label="Overlap cards" />
        <Stack
          gap={8}
          overlap={{
            enabled: overlap,
            mode: "stack",
            axis: "y",
            offset: 12,
            scaleStep: 0.04,
            fitContent: true,
          }}
        >
          {["Production", "Staging", "Canary"].map((label) => (
            <div key={label} className="rounded-lg border border-border bg-background px-4 py-3 text-[12px] font-medium text-foreground">
              {label}
            </div>
          ))}
        </Stack>
      </div>
    </div>
  );
}

function TooltipDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Tooltip content="Deletes the workspace and all projects" placement="top">
        <Button size="sm" variant="danger">Delete</Button>
      </Tooltip>
      <Tooltip content="Opens the deploy log in a new panel" placement="bottom">
        <Button size="sm" variant="outline">Deploy log</Button>
      </Tooltip>
      <Tooltip
        content="This hint can hold a link"
        placement="right"
        triggers={["hover", "focus", "click"]}
        interactive
      >
        <Button size="sm" variant="ghost">Interactive</Button>
      </Tooltip>
    </div>
  );
}

function ToastDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button size="sm" onClick={() => toast.success({ title: "Settings saved" })}>
        Success
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          toast.info({
            title: "Build queued",
            description: "You can leave this page.",
          })
        }
      >
        Info
      </Button>
      <Button
        size="sm"
        variant="danger"
        onClick={() =>
          toast.error({
            title: "Upload failed",
            description: "The file is larger than 5 MB.",
            actions: [{ label: "Retry", variant: "primary", onClick: () => toast.info("Retrying") }],
          })
        }
      >
        Error with action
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
              duration: 4000,
            });
          }, 1500);
        }}
      >
        Loading to success
      </Button>
    </div>
  );
}

function SwitchDemo() {
  const [alerts, setAlerts] = useState(true);
  const [digest, setDigest] = useState(false);

  return (
    <div className="max-w-md space-y-4">
      <Switch
        checked={alerts}
        onChange={setAlerts}
        size="md"
        color="success"
        label="Failure alerts"
        description="Send a message when a deploy fails."
      />
      <Switch
        checked={digest}
        onChange={setDigest}
        label="Weekly digest"
        description="A Monday summary of workspace activity."
      />
    </div>
  );
}

function InputDemo() {
  const [email, setEmail] = useState("ada@example.com");
  const error = email && !email.includes("@") ? "Enter a valid email address" : "";

  return (
    <div className="max-w-md space-y-4">
      <Input
        id="demo-email"
        label="Work email"
        type="email"
        value={email}
        error={error}
        leadingIcon={<Mail size={16} strokeWidth={1.8} aria-hidden="true" />}
        onChange={(value) => setEmail(String(value))}
      />
      <Input
        label="Release name"
        placeholder="v0.2.0"
        trailingLabel="Optional"
        showCharCount
        charMax={40}
      />
    </div>
  );
}

function TextAreaDemo() {
  const [value, setValue] = useState("Added the settings form guide and the new search page.");

  return (
    <div className="max-w-xl">
      <TextArea
        label="Release summary"
        value={value}
        onChange={(next) => setValue(String(next))}
        autoResize
        minLines={3}
        maxLines={8}
        showCharCount
        charMax={240}
      />
    </div>
  );
}

function OTPDemo() {
  const [value, setValue] = useState("");

  return (
    <div className="max-w-md">
      <OTPInput
        label="Verification code"
        length={6}
        value={value}
        onChange={setValue}
        onComplete={(code) => {
          toast.success(`Code entered: ${code}`);
        }}
      />
    </div>
  );
}

function SearchBarDemo() {
  const [query, setQuery] = useState("");
  const items = ["Button", "Input", "Tableau", "DatePicker", "usePopup", "formatMoney"];
  const matches = items.filter((item) => item.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="max-w-md space-y-3">
      <SearchBar
        value={query}
        onChange={setQuery}
        onSearch={(value) => toast.info(`Search submitted: ${value || "empty"}`)}
        placeholder="Search components"
        action={
          query ? (
            <button type="button" onClick={() => setQuery("")} className="min-h-8 text-[11px] text-text-muted hover:text-foreground">
              Clear
            </button>
          ) : (
            <Search size={14} strokeWidth={1.8} aria-hidden="true" className="text-text-muted" />
          )
        }
      />
      <ul className="divide-y divide-border border-y border-border">
        {matches.map((item) => (
          <li key={item} className="py-2 text-[13px] text-text-secondary">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SelectDemo() {
  const [role, setRole] = useState("editor");

  return (
    <div className="max-w-sm">
      <Select
        label="Role"
        value={role}
        onChange={(option) => setRole(option.value)}
        options={[
          { value: "admin", label: "Administrator" },
          { value: "editor", label: "Editor" },
          { value: "viewer", label: "Viewer", disabled: true },
        ]}
      />
    </div>
  );
}

function DropdownDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Dropdown
        direction="bottom-start"
        actioner={({ isOpen }) => (
          <Button variant="outline">{isOpen ? "Close menu" : "Open menu"}</Button>
        )}
        menuClass="min-w-48 rounded-lg border border-border bg-surface p-1"
      >
        <Pressable className="px-3 py-2 text-[13px]" onClick={() => toast.success("API key copied")}>
          Copy API key
        </Pressable>
        <Pressable className="px-3 py-2 text-[13px]" onClick={() => toast.info("Opening deploy log")}>
          Open deploy log
        </Pressable>
        <Pressable className="close px-3 py-2 text-[13px] text-rose-600 dark:text-rose-400">
          Close menu
        </Pressable>
      </Dropdown>
      <span className="text-[12px] text-text-muted">The last row uses the `.close` class.</span>
    </div>
  );
}

function TableauDemo() {
  const rows = [
    { id: 1, name: "Ada Lovelace", package: "@gd3v/ui", status: "Stable" },
    { id: 2, name: "Grace Hopper", package: "@gd3v/hooks", status: "Stable" },
    { id: 3, name: "Alan Turing", package: "@gd3v/utils", status: "Stable" },
  ];
  const [selected, setSelected] = useState<unknown[]>([1]);

  return (
    <div className="space-y-2">
      <Tableau
        headers={["Maintainer", "Package", "Status"]}
        columns={["name", "package", "status"]}
        rowKey="id"
        data={rows}
        profileColumnIndexes={[0]}
        showProfileLabel
        selectedRows={selected}
        onSelectRow={(key, _index, checked) =>
          setSelected((current) => (checked ? [...current, key] : current.filter((value) => value !== key)))
        }
        onSelectAll={(checked) => setSelected(checked ? rows.map((row) => row.id) : [])}
        renderActions={(row) => (
          <Button size="sm" variant="ghost" onClick={() => toast.info(`Inspecting ${row.package}`)}>
            Inspect
          </Button>
        )}
      />
      <p className="text-[12px] text-text-muted">{selected.length} row(s) selected.</p>
    </div>
  );
}

function RTEDemo() {
  const [html, setHtml] = useState(
    "<h3>Release checklist</h3><p>Edit this content. The output is sanitized HTML.</p><ul data-task-list='true'><li data-checked='true'><input type='checkbox' data-rte-task-check='true' checked /> Run the test suite</li><li data-checked='false'><input type='checkbox' data-rte-task-check='true' /> Publish v0.1.0</li></ul>"
  );

  return (
    <div className="space-y-4">
      <RichTextEditor
        value={html}
        onChange={(next) => setHtml(next)}
        counters={["words", "characters"]}
        minHeight="8rem"
        tools={["heading3", "bold", "italic", "bulletList", "taskList", "link", "codeBlock", "clearFormatting"]}
      />
      <div className="rounded-lg border border-border bg-background p-3">
        <p className="mb-2 text-[11px] font-medium text-text-muted">Saved HTML output</p>
        <div className="gd-rte-content text-[13px] text-foreground" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}

function ChronoDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <DatePicker label="Release date" disablePast />
      <TimePicker label="Deploy window" minuteStep={15} />
      <DateTimePicker label="Publish at" />
      <DatePicker label="Audit cutoff" disableFuture />
    </div>
  );
}

function DatePickerDemo() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <div className="max-w-sm">
      <DatePicker
        label="Release date"
        value={value}
        onChange={(next) => setValue(next as string | null)}
        disablePast
        valueFormat="iso-date"
      />
    </div>
  );
}

function TimePickerDemo() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <div className="max-w-sm">
      <TimePicker
        label="Deploy window"
        value={value}
        onChange={(next) => setValue(next as string | null)}
        minuteStep={15}
      />
    </div>
  );
}

function DateTimePickerDemo() {
  return (
    <div className="max-w-sm">
      <DateTimePicker label="Publish at" valueFormat="iso" disablePast />
    </div>
  );
}

function CalendarDemo() {
  const [value, setValue] = useState<Date | null>(new Date());
  return (
    <div className="flex justify-center rounded-lg border border-border bg-background p-3">
      <Calendar value={value} onSelect={(date) => setValue(date)} weekStartsOn={1} />
    </div>
  );
}

function MediaQueryDemo() {
  const viewport = useMediaQuery();

  return (
    <div className="grid-150-fit gap-3 font-mono text-[11px]">
      <div className="rounded-lg border border-border bg-background p-3">
        <span className="text-text-muted">Breakpoint:</span>{" "}
        <strong className="text-docs-link">{viewport.breakpoint}</strong>
      </div>
      <div className="rounded-lg border border-border bg-background p-3">
        <span className="text-text-muted">Size:</span>{" "}
        <strong className="text-foreground">{viewport.width} × {viewport.height}</strong>
      </div>
      <div className="rounded-lg border border-border bg-background p-3">
        <span className="text-text-muted">Orientation:</span>{" "}
        <strong className="text-foreground">{viewport.orientation}</strong>
      </div>
      <div className="rounded-lg border border-border bg-background p-3">
        <span className="text-text-muted">Touch:</span>{" "}
        <strong className="text-foreground">{String(viewport.isTouch)}</strong>
      </div>
    </div>
  );
}

export const UI_DEMOS: Record<string, ComponentType> = {
  "ui-theme": ThemeDemo,
  "ui-button": ButtonDemo,
  "ui-loader": LoaderDemo,
  "ui-pressable": PressableDemo,
  "ui-square": SquareDemo,
  "ui-badge": BadgeDemo,
  "ui-profile": ProfileDemo,
  "ui-avatar-stack": AvatarStackDemo,
  "ui-accordion": AccordionDemo,
  "ui-stack": StackDemo,
  "ui-tooltip": TooltipDemo,
  "ui-toast": ToastDemo,
  "ui-switch": SwitchDemo,
  "ui-input": InputDemo,
  "ui-text-area": TextAreaDemo,
  "ui-otp": OTPDemo,
  "ui-search-bar": SearchBarDemo,
  "ui-select": SelectDemo,
  "ui-dropdown": DropdownDemo,
  "ui-tableau": TableauDemo,
  "ui-rte": RTEDemo,
  "ui-chrono": ChronoDemo,
  "ui-date-picker": DatePickerDemo,
  "ui-time-picker": TimePickerDemo,
  "ui-date-time-picker": DateTimePickerDemo,
  "ui-calendar": CalendarDemo,
  "ui-media-query": MediaQueryDemo,
};

import { defineDoc } from "../helpers";
import type { DocPage } from "../../types/docs";

export const UI_DATA_PAGES: DocPage[] = [
  defineDoc({
    slug: "ui/tableau",
    title: "Tableau",
    packageId: "ui",
    group: "Data and rich content",
    summary:
      "A responsive data table with record or cell-array rows, selection, keyboard rows, avatar columns, loading skeletons, empty states, and breakpoint rules.",
    environment: "Client and SSR",
    keywords: ["table", "data grid", "rows", "selection", "sort", "responsive"],
    exports: ["Tableau", "TableauProps", "TableauHeader", "TableauRow", "TableauCellContext", "TableauResponsiveRule"],
    what: [
      "`Tableau` renders object rows or arrays of cell values. It derives columns from the first object when you do not pass `columns`.",
      "Selection supports individual rows and an indeterminate select-all header. Clickable rows are keyboard activatable with Enter and Space.",
      "`profileColumnIndexes` renders avatars in selected columns. `lineClamp` and `showTooltips` handle long text.",
      "Use `responsive` rules with `useMediaQuery` to hide columns at small breakpoints.",
    ],
    when: [
      "You need a data table with selection and row actions.",
      "You need a responsive list that collapses columns on mobile.",
      "You need a table that pairs with `useTableau` for filtering, sorting, and pagination.",
    ],
    usage: [
      {
        title: "Member table",
        language: "tsx",
        code: `import { Tableau, Button } from "@gd3v/ui";

<Tableau
  headers={["Member", "Role", "Status"]}
  columns={["name", "role", "status"]}
  rowKey="id"
  profileColumnIndexes={[0]}
  showProfileLabel
  data={[
    { id: 1, name: "Ada Lovelace", role: "Admin", status: "Active" },
    { id: 2, name: "Alan Turing", role: "Editor", status: "Invited" },
  ]}
  renderActions={(row) => (
    <Button size="sm" variant="ghost">Manage {row.id}</Button>
  )}
/>`,
      },
      {
        title: "Responsive columns",
        language: "tsx",
        code: `<Tableau
  headers={["Member", "Role", "Status", "Joined"]}
  columns={["name", "role", "status", "joined"]}
  rowKey="id"
  data={members}
  responsive={[
    { breakpoint: "md", hideColumns: [3] },
    { breakpoint: "sm", hideColumns: [1, 3] },
  ]}
/>`,
      },
    ],
    demos: [{ key: "ui-tableau", title: "Selection, avatars, and row actions" }],
    api: [
      {
        title: "TableauProps",
        rows: [
          {
            name: "headers, data",
            type: "readonly TableauHeader[] / readonly R[]",
            defaultValue: "undefined / []",
            description: "Column labels and rows.",
          },
          {
            name: "columns, skipFields",
            type: "readonly (keyof R)[]",
            defaultValue: "Auto-derived",
            description: "Projection and exclusions for object rows.",
          },
          {
            name: "rowKey",
            type: "keyof R | ((row, index) => Key)",
            defaultValue: "Row index",
            description: "Stable row identity for React keys and selection.",
          },
          {
            name: "selectable",
            type: "boolean",
            defaultValue: "true",
            description: "Shows selection checkboxes.",
          },
          {
            name: "selectedRows",
            type: "readonly unknown[]",
            defaultValue: "[]",
            description: "Controlled selected row keys.",
          },
          {
            name: "onSelectRow, onSelectAll",
            type: "callbacks",
            defaultValue: "None",
            description: "Row and select-all handlers.",
          },
          {
            name: "onRowClick",
            type: "(row, index) => void",
            defaultValue: "None",
            description: "Makes rows clickable and keyboard activatable.",
          },
          {
            name: "renderCell, renderActions",
            type: "render functions",
            defaultValue: "None",
            description: "Custom cells and a trailing actions column.",
          },
          {
            name: "profileColumnIndexes",
            type: "readonly number[]",
            defaultValue: "[]",
            description: "Columns rendered with `Profile`.",
          },
          {
            name: "lineClamp, showTooltips",
            type: "1 to 6 / boolean",
            defaultValue: "1 / false",
            description: "Clamps long cells and adds tooltips.",
          },
          {
            name: "loading, loadingRows, loadingLabel",
            type: "boolean / number / string",
            defaultValue: 'false / 5 / "Loading table data"',
            description: "Skeleton loading state.",
          },
          {
            name: "emptyState",
            type: "ReactNode",
            defaultValue: "null",
            description: "Content when there are no rows and the table is not loading.",
          },
          {
            name: "responsive",
            type: "TableauResponsiveRule[]",
            defaultValue: "None",
            description: "Breakpoint rules that hide or collapse columns.",
          },
          {
            name: "stickyHeader, maxHeight",
            type: "boolean / number | string",
            defaultValue: "true / None",
            description: "Sticky header and bounded scroll container.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Use a real row key",
        body: "Selection and row removal are tracked by `rowKey`. Use a stable database id rather than the row index.",
      },
      {
        tone: "note",
        title: "Pair with useTableau",
        body: "The headless `useTableau` hook handles filtering, sorting, pagination, and row removal. Tableau is the presentation layer.",
      },
    ],
    related: ["/hooks/use-tableau", "/ui/profile", "/guides/data-explorer"],
  }),
  defineDoc({
    slug: "ui/rich-text-editor",
    title: "RichTextEditor",
    packageId: "ui",
    group: "Data and rich content",
    summary:
      "A sanitized WYSIWYG editor with a dynamic toolbar, task lists, tables, links, images, counters, and localization.",
    environment: "Browser only",
    keywords: ["rich text", "wysiwyg", "editor", "html", "toolbar", "sanitize"],
    exports: ["RichTextEditor", "DEFAULT_LABELS", "RICH_TEXT_EDITOR_LABEL_KEYS", "RichTextEditorProps", "RichTextEditorHandle"],
    what: [
      "The editor sanitizes HTML on load, paste, drop, and change. The enabled sanitizer tags follow the `tools` list.",
      "The toolbar uses `ResizeObserver` to move overflow actions into a menu instead of wrapping unpredictably.",
      "Task lists, tables, code blocks, colors, highlights, links, images, and math symbols are optional through `tools`.",
      "Use `onImageUpload` to send dropped or pasted files to your storage and return the final URL.",
    ],
    when: [
      "You need formatted release notes, comments, or documentation inside the app.",
      "You need a controlled HTML field with counters and limits.",
      "You need a task list or table inside the editor.",
    ],
    usage: [
      {
        title: "Controlled editor",
        language: "tsx",
        code: `import { RichTextEditor } from "@gd3v/ui";

const [html, setHtml] = useState("<p>Hello world</p>");

<RichTextEditor
  value={html}
  onChange={(nextHtml, meta) => setHtml(nextHtml)}
  placeholder="Write release notes"
  counters={["words", "characters"]}
  tools={["heading2", "bold", "italic", "bulletList", "taskList", "link", "codeBlock"]}
/>`,
      },
      {
        title: "Upload images",
        language: "tsx",
        code: `<RichTextEditor
  onImageUpload={async (file) => {
    const url = await uploadToStorage(file);
    return url;
  }}
/>`,
      },
      {
        title: "Render saved HTML",
        language: "tsx",
        code: `<div
  className="gd-rte-content"
  dangerouslySetInnerHTML={{ __html: savedHtml }}
/>`,
      },
    ],
    demos: [{ key: "ui-rte", title: "Editor and saved output preview" }],
    api: [
      {
        title: "RichTextEditorProps",
        rows: [
          {
            name: "value, defaultValue",
            type: "string | null / string",
            defaultValue: "undefined",
            description: "Controlled or uncontrolled sanitized HTML.",
          },
          {
            name: "onChange",
            type: "(html, meta) => void",
            defaultValue: "None",
            description: "Receives HTML and text, word, character, and empty metrics.",
          },
          {
            name: "tools",
            type: 'RichTextEditorTool[] | "all"',
            defaultValue: '"all"',
            description: "Visible toolbar commands. The sanitizer uses the same allowlist.",
          },
          {
            name: "placeholder",
            type: "string",
            defaultValue: '""',
            description: "Placeholder when the editor is empty.",
          },
          {
            name: "disabled, readOnly",
            type: "boolean",
            defaultValue: "false",
            description: "Disable editing or hide interactive controls.",
          },
          {
            name: "minHeight, maxHeight",
            type: "number | string",
            defaultValue: '"10rem" / None',
            description: "Editable content height bounds.",
          },
          {
            name: "counters, limits",
            type: '("words" | "characters")[] / RichTextEditorLimits',
            defaultValue: "[] / None",
            description: "Counters and optional enforced limits.",
          },
          {
            name: "onImageUpload",
            type: "(file: File) => Promise<string>",
            defaultValue: "None",
            description: "Upload handler for selected, pasted, or dropped images.",
          },
          {
            name: "labels",
            type: "RichTextEditorLabels",
            defaultValue: "DEFAULT_LABELS",
            description: "Localization overrides for any of the 75 label keys.",
          },
          {
            name: "fontFamilies, fontSizes",
            type: "option arrays",
            defaultValue: "Built in",
            description: "Options for the font family and size menus.",
          },
        ],
      },
      {
        title: "Imperative handle",
        rows: [
          { name: "focus(), blur()", type: "() => void", description: "Move focus into or out of the editor." },
          { name: "getHTML(), getText()", type: "() => string", description: "Read the current sanitized content." },
          { name: "setHTML(html), clear()", type: "(html: string) => void / () => void", description: "Replace or clear content." },
          { name: "execute(tool)", type: "(tool: RichTextEditorTool) => void", description: "Run a toolbar command." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "Render saved HTML with the matching styles",
        body: "Wrap saved output in `.gd-rte-content`. Without it, headings, task checkboxes, tables, and code blocks will not match the editor.",
      },
      {
        tone: "note",
        title: "Browser only and client only in Next.js",
        body: "The editor depends on `contentEditable` and DOM selection APIs. In Next.js App Router, render it from a `\"use client\"` file. In other SSR apps, guard it behind a mounted check.",
      },
    ],
    related: ["/utils/strings", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "ui/chrono-provider",
    title: "ChronoProvider",
    packageId: "ui",
    group: "Date and time",
    summary:
      "The context provider for locale, week start, time format, minute steps, and picker defaults across the Chrono suite.",
    environment: "Client and SSR",
    keywords: ["chrono", "date", "time", "locale", "provider", "week start"],
    exports: ["ChronoProvider", "useChrono", "useChronoDefaults", "ChronoProviderProps", "ChronoDefaults"],
    what: [
      "Wrap your app once with `ChronoProvider`. `DatePicker`, `TimePicker`, `DateTimePicker`, `useChrono`, and `useChronoDefaults` require it.",
      "The provider merges nested providers with parent defaults, so a section can override the locale without repeating every setting.",
      "Built-in label dictionaries cover English, French, Spanish, and German. Any label can be overridden.",
    ],
    when: [
      "You use any Chrono picker in the app.",
      "You need one locale, week start, and time format across scheduling screens.",
      "You need to override picker labels for a product voice.",
    ],
    usage: [
      {
        title: "App root",
        language: "tsx",
        code: `import { ChronoProvider } from "@gd3v/ui";

<ChronoProvider locale="en-US" weekStartsOn={1} hour12={false}>
  <App />
</ChronoProvider>`,
      },
      {
        title: "Read the context",
        language: "tsx",
        code: `import { useChrono, useChronoDefaults } from "@gd3v/ui";

const { locale, format, parse } = useChrono();
const defaults = useChronoDefaults();`,
      },
    ],
    demos: [{ key: "ui-chrono", title: "Pick a date and time with provider defaults" }],
    api: [
      {
        title: "ChronoProviderProps",
        rows: [
          {
            name: "locale",
            type: '"en" | "fr" | "es" | "de" | string',
            defaultValue: '"en-US"',
            description: "Intl formatting locale and built-in label dictionary.",
          },
          {
            name: "hour12",
            type: "boolean",
            defaultValue: "Derived from locale",
            description: "Forces 12-hour or 24-hour time.",
          },
          {
            name: "weekStartsOn",
            type: "0 | 1 | 2 | 3 | 4 | 5 | 6",
            defaultValue: "1",
            description: "First day of the week. 0 is Sunday.",
          },
          {
            name: "minuteStep",
            type: "number",
            defaultValue: "1",
            description: "Minute wheel interval.",
          },
          {
            name: "showSeconds",
            type: "boolean",
            defaultValue: "false",
            description: "Adds a seconds wheel to time pickers.",
          },
          {
            name: "clearable",
            type: "boolean",
            defaultValue: "true",
            description: "Shows a clear button when a value is set.",
          },
          {
            name: "displayFormat",
            type: "ChronoDisplayFormat",
            defaultValue: '"DD MMM YYYY"',
            description: "Default display pattern or keyword.",
          },
          {
            name: "labels",
            type: "Partial<ChronoLabels>",
            defaultValue: "Resolved from locale",
            description: "Override select date, select time, today, clear, now, done, and other labels.",
          },
          {
            name: "date, time, datetime",
            type: "Picker defaults",
            defaultValue: "See template",
            description: "Per-picker display format and value format defaults.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "Pickers throw outside the provider",
        body: "`Calendar` works standalone. The pickers and the Chrono hooks do not. Mount the provider above every route that uses them.",
      },
    ],
    related: ["/ui/date-picker", "/ui/time-picker", "/ui/date-time-picker", "/ui/calendar"],
  }),
  defineDoc({
    slug: "ui/date-picker",
    title: "DatePicker",
    packageId: "ui",
    group: "Date and time",
    summary:
      "A date field with a calendar popover on desktop, a bottom sheet on mobile, keyboard entry, bounds, and custom disabled dates.",
    environment: "Client and SSR",
    keywords: ["date picker", "calendar", "date", "min date", "max date"],
    exports: ["DatePicker", "DatePickerProps", "BasePickerProps", "PickerValue", "ValueFormat"],
    what: [
      "`DatePicker` combines a text field with a calendar. Typing is supported, and the calendar opens in a popover or mobile sheet.",
      "Use `minDate`, `maxDate`, `disablePast`, `disableFuture`, or `isDateDisabled` to constrain selection.",
      "`valueFormat` controls the serialized value sent to `onChange` and the hidden input.",
    ],
    when: [
      "You need a release date, due date, or scheduling field.",
      "You need to block past dates or specific weekdays.",
      "You need a form value in ISO, timestamp, or a custom format.",
    ],
    usage: [
      {
        title: "Release date",
        language: "tsx",
        code: `import { DatePicker } from "@gd3v/ui";

const [date, setDate] = useState<string | null>(null);

<DatePicker
  label="Release date"
  value={date}
  onChange={(value) => setDate(value as string | null)}
  disablePast
  valueFormat="iso-date"
/>`,
      },
    ],
    demos: [{ key: "ui-date-picker", title: "Date bounds and ISO value" }],
    api: [
      {
        title: "DatePickerProps",
        rows: [
          {
            name: "value, defaultValue, onChange",
            type: "Date | string | number | null",
            defaultValue: "undefined",
            description: "Controlled or uncontrolled value. `onChange` receives the serialized value and the raw Date.",
          },
          {
            name: "displayFormat",
            type: "ChronoDisplayFormat",
            defaultValue: '"DD MMM YYYY"',
            description: "Input display pattern.",
          },
          {
            name: "valueFormat",
            type: '"iso" | "iso-local" | "iso-offset" | "iso-date" | "iso-time" | "timestamp" | "date"',
            defaultValue: '"iso-date"',
            description: "Format for the emitted value and hidden input.",
          },
          {
            name: "minDate, maxDate",
            type: "PickerValue",
            defaultValue: "None",
            description: "Inclusive date bounds.",
          },
          {
            name: "disablePast, disableFuture",
            type: "boolean",
            defaultValue: "false",
            description: "Disables dates before or after today.",
          },
          {
            name: "isDateDisabled",
            type: "(date: Date) => boolean",
            defaultValue: "None",
            description: "Custom per-day disable rule.",
          },
          {
            name: "weekStartsOn",
            type: "0 to 6",
            defaultValue: "Provider value",
            description: "Overrides the provider week start.",
          },
          {
            name: "closeOnSelect, clearable",
            type: "boolean",
            defaultValue: "true / provider value",
            description: "Close on day select and show a clear action.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Requires ChronoProvider",
        body: "Mount `ChronoProvider` above the picker. The provider supplies locale, labels, week start, and default formats.",
      },
    ],
    related: ["/ui/chrono-provider", "/ui/time-picker", "/ui/calendar"],
  }),
  defineDoc({
    slug: "ui/time-picker",
    title: "TimePicker",
    packageId: "ui",
    group: "Date and time",
    summary:
      "A scroll-wheel time selector with 12-hour or 24-hour mode, optional seconds, minute steps, and a mobile bottom sheet.",
    environment: "Client and SSR",
    keywords: ["time picker", "time", "hour", "minute", "12 hour", "24 hour"],
    exports: ["TimePicker", "TimePickerProps"],
    what: [
      "`TimePicker` renders hour, minute, and optional second wheels with accessible listbox semantics.",
      "Use `minuteStep` for quarter-hour scheduling. Use `hour12` to override the provider format.",
      "The mobile layout uses a bottom sheet, so the control stays usable on small screens.",
    ],
    when: [
      "You need a start time or deploy window.",
      "You need 15-minute increments.",
      "You need a 24-hour time field.",
    ],
    usage: [
      {
        title: "Quarter-hour window",
        language: "tsx",
        code: `import { TimePicker } from "@gd3v/ui";

const [time, setTime] = useState<string | null>(null);

<TimePicker
  label="Start time"
  value={time}
  onChange={(value) => setTime(value as string | null)}
  minuteStep={15}
  hour12={false}
/>`,
      },
    ],
    demos: [{ key: "ui-time-picker", title: "Minute steps and 24-hour mode" }],
    api: [
      {
        title: "TimePickerProps",
        rows: [
          {
            name: "value, defaultValue, onChange",
            type: "PickerValue",
            defaultValue: "undefined",
            description: "Controlled or uncontrolled time value.",
          },
          {
            name: "hour12",
            type: "boolean",
            defaultValue: "Provider value",
            description: "12-hour AM/PM or 24-hour wheels.",
          },
          {
            name: "showSeconds",
            type: "boolean",
            defaultValue: "false",
            description: "Adds a seconds wheel.",
          },
          {
            name: "minuteStep",
            type: "number",
            defaultValue: "1",
            description: "Minute interval.",
          },
          {
            name: "displayFormat, valueFormat",
            type: "ChronoDisplayFormat / ValueFormat",
            defaultValue: "Provider value",
            description: "Display and serialized output formats.",
          },
          {
            name: "clearable, disabled",
            type: "boolean",
            defaultValue: "true / false",
            description: "Clear action and disabled state.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Match the locale",
        body: "Leave `hour12` unset when you want the provider locale to decide. Set it only when a specific screen needs a fixed format.",
      },
    ],
    related: ["/ui/date-picker", "/ui/date-time-picker", "/ui/chrono-provider"],
  }),
  defineDoc({
    slug: "ui/date-time-picker",
    title: "DateTimePicker",
    packageId: "ui",
    group: "Date and time",
    summary:
      "A combined calendar and time selector with a side-by-side desktop layout and segmented date and time tabs on mobile.",
    environment: "Client and SSR",
    keywords: ["datetime picker", "date and time", "schedule", "appointment"],
    exports: ["DateTimePicker", "DateTimePickerProps"],
    what: [
      "`DateTimePicker` combines the calendar and time panel in one control.",
      "On desktop the calendar and wheels sit side by side. On mobile the control uses date and time tabs in a bottom sheet.",
      "It accepts the date bounds from `BasePickerProps`, so you can block past dates and restrict the calendar.",
    ],
    when: [
      "You need one field for a publish time or appointment.",
      "You need date and time validation in a single control.",
      "You need a mobile-friendly scheduling field.",
    ],
    usage: [
      {
        title: "Scheduled publish",
        language: "tsx",
        code: `import { DateTimePicker } from "@gd3v/ui";

<DateTimePicker
  label="Publish at"
  valueFormat="iso"
  disablePast
  minuteStep={5}
/>`,
      },
    ],
    demos: [{ key: "ui-date-time-picker", title: "Combined date and time" }],
    api: [
      {
        title: "DateTimePickerProps",
        rows: [
          {
            name: "BasePickerProps",
            type: "Shared picker props",
            defaultValue: "See DatePicker",
            description: "Value, change, formats, bounds, clear, label, name, locale, and styling.",
          },
          {
            name: "hour12",
            type: "boolean",
            defaultValue: "Provider value",
            description: "Time format.",
          },
          {
            name: "showSeconds",
            type: "boolean",
            defaultValue: "false",
            description: "Adds a seconds wheel.",
          },
          {
            name: "minuteStep",
            type: "number",
            defaultValue: "1",
            description: "Minute interval.",
          },
          {
            name: "weekStartsOn",
            type: "0 to 6",
            defaultValue: "Provider value",
            description: "Calendar week start.",
          },
          {
            name: "isDateDisabled",
            type: "(date: Date) => boolean",
            defaultValue: "None",
            description: "Custom disabled dates.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "ISO by default",
        body: "`DateTimePicker` defaults `valueFormat` to `iso`, which includes the full timestamp. Use `iso-local` if you need a local wall-clock string.",
      },
    ],
    related: ["/ui/date-picker", "/ui/time-picker", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "ui/calendar",
    title: "Calendar",
    packageId: "ui",
    group: "Date and time",
    summary:
      "A standalone month calendar with year and month drill-down and full keyboard grid navigation.",
    environment: "Client and SSR",
    keywords: ["calendar", "month", "date", "keyboard", "standalone"],
    exports: ["Calendar", "CalendarProps"],
    what: [
      "`Calendar` renders a month grid with year and month drill-down. It does not require `ChronoProvider`.",
      "Arrow keys move by day. Page Up and Page Down move by month. Shift with Page Up or Page Down moves by year.",
      "Use it when you need an always-visible calendar rather than a field and popover.",
    ],
    when: [
      "You need a date panel in a scheduling screen.",
      "You need a calendar without a text input.",
      "You need a standalone date grid with custom disabled days.",
    ],
    usage: [
      {
        title: "Standalone calendar",
        language: "tsx",
        code: `import { Calendar } from "@gd3v/ui";

const [value, setValue] = useState<Date | null>(new Date());

<Calendar
  value={value}
  onSelect={(date) => setValue(date)}
  weekStartsOn={1}
  locale="en-US"
/>`,
      },
    ],
    demos: [{ key: "ui-calendar", title: "Month navigation and selection" }],
    api: [
      {
        title: "CalendarProps",
        rows: [
          {
            name: "value",
            type: "Date | null",
            required: true,
            description: "Selected date.",
          },
          {
            name: "onSelect",
            type: "(date: Date) => void",
            required: true,
            description: "Fires when a day is selected.",
          },
          {
            name: "minDate, maxDate",
            type: "Date | null",
            defaultValue: "None",
            description: "Inclusive range limits.",
          },
          {
            name: "isDateDisabled",
            type: "(date: Date) => boolean",
            defaultValue: "None",
            description: "Custom disabled dates.",
          },
          {
            name: "weekStartsOn",
            type: "0 to 6",
            defaultValue: "1",
            description: "First weekday column.",
          },
          {
            name: "locale",
            type: "ChronoLocale",
            defaultValue: '"en-US"',
            description: "Weekday and month header locale.",
          },
          {
            name: "labels",
            type: "Partial<ChronoLabels>",
            defaultValue: "Resolved from locale",
            description: "Accessible and button labels.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Use it for booking layouts",
        body: "A visible calendar works well beside a list of available times. The pickers are better when the calendar should stay out of the layout.",
      },
    ],
    related: ["/ui/date-picker", "/ui/date-time-picker", "/ui/chrono-provider"],
  }),
  defineDoc({
    slug: "ui/use-media-query",
    title: "useMediaQuery (UI)",
    packageId: "ui",
    group: "Responsive",
    summary:
      "A zero-argument viewport hook bundled with the UI package for breakpoint, orientation, and touch detection.",
    environment: "Client and SSR",
    keywords: ["media query", "viewport", "breakpoint", "responsive", "touch"],
    exports: ["useMediaQuery", "Viewport", "ViewportBreakpoint", "Orientation"],
    what: [
      "The UI version takes no arguments and returns the full `Viewport` object.",
      "It reports width, height, orientation, touch capability, the current Tailwind breakpoint, and boolean flags for each breakpoint.",
      "The initial SSR values use a smartphone width. The hook updates after mount with `requestAnimationFrame` and listens for resize.",
    ],
    when: [
      "You need breakpoint flags inside a component.",
      "You need to adapt a layout without writing media query CSS.",
      "You need to detect touch or orientation.",
    ],
    usage: [
      {
        title: "Read the viewport",
        language: "tsx",
        code: `import { useMediaQuery } from "@gd3v/ui";

const { breakpoint, isMobile, orientation, isTouch } = useMediaQuery();`,
      },
      {
        title: "Custom CSS queries",
        language: "tsx",
        code: `import { useMediaQuery } from "@gd3v/hooks";

const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");`,
      },
    ],
    demos: [{ key: "ui-media-query", title: "Live viewport metrics" }],
    api: [
      {
        title: "Viewport fields",
        rows: [
          { name: "width, height", type: "number", description: "Current viewport dimensions." },
          { name: "orientation", type: "Orientation", description: "Portrait or landscape." },
          { name: "isTouch", type: "boolean", description: "Touch capability detection." },
          { name: "breakpoint", type: "ViewportBreakpoint", description: "One of smartphone, sm, md, lg, xl, or 2xl." },
          { name: "isSmartphone, isMobile, isTablet, isDesktop", type: "boolean", description: "Device ranges." },
          { name: "isSm, isMd, isLg, isXl, is2xl", type: "boolean", description: "Tailwind breakpoint flags. They stay true above the breakpoint." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Use the hooks version for custom media strings",
        body: "The UI hook only returns the viewport object. If you need a boolean for `(prefers-reduced-motion: reduce)` or a custom query, use `useMediaQuery` from `@gd3v/hooks`.",
      },
    ],
    related: ["/hooks/use-media-query", "/ui/tableau"],
  }),
];

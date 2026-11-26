import { defineDoc, linksSection } from "./helpers";
import type { DocPage } from "../types/docs";

export const HOOKS_PAGES: DocPage[] = [
  defineDoc({
    slug: "hooks",
    title: "@gd3v/hooks",
    packageId: "hooks",
    group: "Overview",
    summary:
      "Headless React 18+ hooks for React and Next.js apps, covering overlays, records, tables, search, file selection, storage, gestures, shortcuts, and responsive state. No runtime dependencies.",
    environment: "Client and SSR",
    keywords: ["hooks", "react", "next.js", "app router", "client components", "headless", "popup", "record", "storage", "gestures"],
    exports: ["usePopup", "useRecord", "useTableau", "useSearch", "useFilePicker", "useLocalStorage"],
    what: [
      "`@gd3v/hooks` covers the behavior behind common product screens without shipping markup or styles.",
      "The package is independent from `@gd3v/ui` and `@gd3v/utils`. It includes the small helpers its own hooks need, so you can install it alone.",
      "Most hooks are SSR safe. Browser-only hooks such as `useFilePicker` and `useSwipe` degrade safely until the DOM is available.",
      "In Next.js App Router, hooks run in client components. Mark the file with `\"use client\"` and keep server data fetching in the server component that renders it.",
    ],
    when: [
      "You want behavior without a specific visual system.",
      "You are building a custom component library or design system.",
      "You need the same logic across React and Next.js apps.",
      "You need a client component in Next.js App Router for popups, forms, search, storage, or gestures.",
    ],
    usage: [
      {
        title: "Install",
        language: "bash",
        code: `npm i -g @gd3v/cli
gd3v add hooks

# Or without installing
npx @gd3v/cli add hooks`,
      },
      {
        title: "Use a hook",
        language: "tsx",
        code: `import { useDebouncedValue } from "@gd3v/hooks";

const [query, setQuery] = useState("");
const debouncedQuery = useDebouncedValue(query, 300);`,
      },
    ],
    extraSections: [
      linksSection("explore", "Browse the hook docs", [
        { label: "Overlays", to: "/hooks/use-popup", description: "One headless popup manager for modals, drawers, and banners." },
        { label: "Forms and data", to: "/hooks/use-record", description: "Records, validation, tables, search, and file selection." },
        { label: "State and performance", to: "/hooks/use-storage", description: "Storage, query params, debounce, and zero-rerender state." },
        { label: "Interaction and navigation", to: "/hooks/use-keyboard-shortcut", description: "Shortcuts, long press, swipe, list navigation, and media queries." },
        { label: "Exported helpers", to: "/hooks/helpers", description: "String, path, id, deep equality, and sorting helpers." },
      ]),
    ],
    notes: [
      {
        tone: "note",
        title: "Peer dependencies",
        body: "React and React DOM 18 or newer are peer dependencies. The package does not include a React copy.",
      },
      {
        tone: "note",
        title: "Next.js client components",
        body: "Hooks use state and browser APIs, so they belong in client components. Put `\"use client\"` at the top of the file that calls the hook. Server components can pass serializable initial data into that client component.",
      },
    ],
    related: ["/guides/nextjs-and-server", "/install", "/ui", "/guides/data-explorer"],
  }),
  defineDoc({
    slug: "hooks/use-popup",
    title: "usePopup",
    packageId: "hooks",
    group: "Overlays",
    summary:
      "A global single-popup manager built on useSyncExternalStore. Use it for modals, drawers, banners, and self-positioned overlays.",
    environment: "Client and SSR",
    keywords: ["popup", "modal", "drawer", "overlay", "portal", "backdrop"],
    exports: ["usePopup", "PopupHost", "PopupProvider", "popup", "PopupConfig", "PopupHostProps", "PopupPlacement"],
    what: [
      "Mount one `<PopupHost />` or wrap the app in `<PopupProvider>`. Then call `usePopup()` inside components or `popup.open()` from anywhere.",
      "The manager supports nine flex placements plus `placement: \"none\"` for overlays that position themselves.",
      "It handles Escape, backdrop clicks, scroll lock, ARIA roles, lifecycle callbacks, and replacing the active popup.",
    ],
    when: [
      "You need one app-wide modal or drawer manager.",
      "You need to open a dialog from an event handler or a non-React module.",
      "You need mobile bottom sheets through the `oc-*` classes.",
    ],
    usage: [
      {
        title: "Mount once",
        language: "tsx",
        code: `import { PopupProvider } from "@gd3v/hooks";

<PopupProvider defaultPlacement="center" defaultLockScroll>
  <App />
</PopupProvider>`,
      },
      {
        title: "Open a modal",
        language: "tsx",
        code: `import { usePopup } from "@gd3v/hooks";

const { open } = usePopup();

open({
  placement: "center",
  className: "po-container bg-surface",
  content: ({ close }) => (
    <div className="po-head">
      <h2 className="text-card-title">Deploy release</h2>
      <button type="button" onClick={close}>Close</button>
    </div>
  ),
});`,
      },
      {
        title: "Imperative API",
        language: "tsx",
        code: `import { popup } from "@gd3v/hooks";

const id = popup.open(<Notice />);
popup.update({ placement: "bottom" }, id);
popup.close(id);`,
      },
    ],
    demos: [{ key: "hooks-popup", title: "Placement tester" }],
    api: [
      {
        title: "PopupHostProps and PopupProviderProps",
        rows: [
          { name: "zIndex", type: "number", defaultValue: "1000", description: "Default z-index for the popup root." },
          { name: "defaultPlacement", type: "PopupPlacement", defaultValue: '"center"', description: "Fallback placement." },
          { name: "containerClassName, containerStyle", type: "string / CSSProperties", defaultValue: "None", description: "Defaults for the popup root." },
          { name: "backdropClassName, backdropStyle", type: "string / CSSProperties", defaultValue: "None", description: "Defaults for the backdrop." },
          { name: "defaultCloseOnBackdropClick", type: "boolean", defaultValue: "true", description: "Default backdrop behavior." },
          { name: "defaultCloseOnEscape", type: "boolean", defaultValue: "true", description: "Default Escape behavior." },
          { name: "defaultLockScroll", type: "boolean", defaultValue: "true", description: "Locks body scroll while open." },
          { name: "portalContainer", type: "HTMLElement | null | (() => HTMLElement | null)", defaultValue: "document.body", description: "Portal target." },
        ],
      },
      {
        title: "PopupConfig",
        rows: [
          { name: "id", type: "string", defaultValue: "Generated", description: "Popup id used for targeted close and update." },
          { name: "content, children", type: "ReactNode | (({ close, id }) => ReactNode)", defaultValue: "None", description: "Popup body. `content` wins when both are passed." },
          { name: "placement", type: "PopupPlacement", defaultValue: "Host default", description: "Flex placement or `none` for self-positioned content." },
          { name: "className, style", type: "string / CSSProperties", defaultValue: "None", description: "Classes and styles for the content wrapper." },
          { name: "backdropClassName, backdropStyle", type: "string / CSSProperties", defaultValue: "None", description: "Backdrop overrides." },
          { name: "closeOnBackdropClick, closeOnEscape, lockScroll", type: "boolean", defaultValue: "Host defaults", description: "Interaction guards." },
          { name: "stopPropagation", type: "boolean", defaultValue: "true", description: "Stops click propagation on the backdrop and root." },
          { name: "role, ariaLabel, ariaLabelledBy", type: "string", defaultValue: '"dialog"', description: "Dialog semantics." },
          { name: "onOpen, onClose, onBackdropClick", type: "() => void", defaultValue: "None", description: "Lifecycle callbacks." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "Mount one host",
        body: "Multiple hosts emit a development warning and can render duplicate overlays. Keep one `<PopupHost />` or `<PopupProvider>` in the root.",
      },
      {
        tone: "note",
        title: "placement none and click passthrough",
        body: "With `placement: \"none\"`, the content wrapper is a normal block. Put position and layout classes on the popup config itself so the wrapper does not span the full width and catch backdrop clicks.",
      },
    ],
    related: ["/guides/overlays", "/ui/tooltip", "/ui/dropdown"],
  }),
  defineDoc({
    slug: "hooks/use-record",
    title: "useRecord",
    packageId: "hooks",
    group: "Forms and data",
    summary:
      "Immutable React state with dot-path updates, dirty tracking, field rules, and cross-field validation.",
    environment: "Client and SSR",
    keywords: ["form", "record", "validation", "dirty", "nested", "schema"],
    exports: ["useRecord", "UseRecordOptions", "UseRecordMethods", "ValidationRules", "CrossRule"],
    what: [
      "`useRecord` keeps a deep clone of your initial data and gives you setters for top-level and dot-path updates.",
      "It re-runs field rules and cross rules when data changes, and exposes `errors`, `isValid`, and `isDirty`.",
      "Use it for forms with nested objects, password confirmation, date ranges, or any state that needs a dirty diff.",
    ],
    when: [
      "You need a form state hook without a form library.",
      "You need nested settings or profile data.",
      "You need to know exactly which fields changed before saving.",
    ],
    usage: [
      {
        title: "Signup form",
        language: "tsx",
        code: `import { useRecord } from "@gd3v/hooks";

const [form, record] = useRecord(
  { email: "", password: "", confirm: "" },
  {
    rules: {
      email: { required: true, email: true },
      password: { required: true, minLength: 8 },
    },
    crossRules: [
      {
        fields: ["password", "confirm"],
        validate: (data) =>
          data.password !== data.confirm
            ? { confirm: "Passwords do not match" }
            : null,
      },
    ],
  }
);`,
      },
      {
        title: "Nested update and submit",
        language: "tsx",
        code: `record.setNested("profile.email", "ada@example.com");

function submit(event: React.FormEvent) {
  event.preventDefault();
  if (record.validate()) save(form);
}`,
      },
    ],
    demos: [{ key: "hooks-record", title: "Validation and dirty diff" }],
    api: [
      {
        title: "Options",
        rows: [
          { name: "initialData", type: "T extends AnyObject", required: true, description: "Initial object. It is deep cloned with `structuredClone`." },
          { name: "rules", type: "RulesMap<T>", defaultValue: "{}", description: "Field and dot-path validation rules." },
          { name: "crossRules", type: "CrossRule<T>[]", defaultValue: "[]", description: "Validators that read more than one field." },
        ],
      },
      {
        title: "Methods",
        rows: [
          { name: "set, setNested, setMany, setManyNested, merge", type: "updaters", description: "Immutable state updates for top-level and nested data." },
          { name: "remove, removeMany, removeNested, removeManyNested", type: "deleters", description: "Immutable property deletion." },
          { name: "get, has", type: "(path) => unknown / boolean", description: "Read a dot-path value or check existence." },
          { name: "reset, clear, isEmpty", type: "() => void / boolean", description: "Restore initial data, clear to an empty object, or check emptiness." },
          { name: "isDirty, hasChanged, getChangedKeys, getChangedValues", type: "boolean / methods", description: "Compare against the initial data." },
          { name: "errors, isValid", type: "ErrorsMap / boolean", description: "Live validation state." },
          { name: "validate, validateKey, validateKeys", type: "validation methods", description: "Run validation explicitly." },
          { name: "clearErrors, clearError", type: "clear methods", description: "Clear captured manual errors." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Live and manual errors are separate",
        body: "`errors` includes active rule results for the current state. Manual errors captured with `validate` live in the same return value but are tracked separately from live rules.",
      },
      {
        tone: "tip",
        title: "Structured clone requires serializable data",
        body: "Functions and symbols are not cloneable. Keep the initial record to plain objects, arrays, dates, and primitives.",
      },
    ],
    related: ["/utils/record", "/utils/validation", "/ui/input", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "hooks/use-tableau",
    title: "useTableau",
    packageId: "hooks",
    group: "Forms and data",
    summary:
      "Headless table state for filters, sorting, pagination, selection, and local row removal.",
    environment: "Client and SSR",
    keywords: ["table", "filter", "sort", "pagination", "selection", "headless"],
    exports: ["useTableau", "useTaleau", "UseTableauConfig", "UseTableauReturn", "SortConfig"],
    what: [
      "`useTableau` returns processed and paginated data, plus the setters for filters, sort, page, page size, and selection.",
      "The default sort uses the shared `sortObject` helper. Pass `sortFn` for custom ordering.",
      "The hook pairs with `Tableau` from `@gd3v/ui`, or with any custom table markup.",
    ],
    when: [
      "You need client-side filtering, sorting, and pagination.",
      "You need row selection and local removal.",
      "You want table logic without a UI dependency.",
    ],
    usage: [
      {
        title: "Basic table state",
        language: "tsx",
        code: `import { useTableau } from "@gd3v/hooks";

const users = [
  { id: 1, name: "Ada", role: "Admin" },
  { id: 2, name: "Bob", role: "User" },
];

const table = useTableau(users, {
  rowKey: "id",
  initialPageSize: 10,
  initialSort: { key: "name", direction: "asc" },
});`,
      },
    ],
    demos: [{ key: "hooks-tableau", title: "Filter, sort, and paginate" }],
    api: [
      {
        title: "Config",
        rows: [
          { name: "initialPageSize", type: "number", defaultValue: "12", description: "Rows per page." },
          { name: "initialSort", type: "SortConfig", defaultValue: '{ key: null, direction: "asc" }', description: "Initial sort key and direction." },
          { name: "initialFilters", type: "Partial<Record<K, string>>", defaultValue: "{}", description: "Initial per-column filters." },
          { name: "rowKey", type: "keyof R | string", defaultValue: "None", description: "Key used for selection and removal." },
          { name: "filterFn", type: "(row: R) => boolean", defaultValue: "None", description: "Extra predicate applied after column filters." },
          { name: "sortFn", type: "(a: R, b: R) => number", defaultValue: "None", description: "Custom comparator." },
        ],
      },
      {
        title: "Return",
        rows: [
          { name: "processedData, paginatedData", type: "R[]", description: "Filtered and sorted rows, and the current page slice." },
          { name: "filters, setFilters", type: "object / setter", description: "Case-insensitive column filters." },
          { name: "sort, sortConfig", type: "function / object", description: "Toggle sort direction or set a new key." },
          { name: "currentPage, setCurrentPage, pageSize, setPageSize, totalPages", type: "numbers and setters", description: "Pagination state. The page clamps to the valid range." },
          { name: "selectedRows, selectRow, selectAll", type: "array and handlers", description: "Selection state. `selectAll` can scope to the current view." },
          { name: "removeRow", type: "(keyOrRow) => void", description: "Hides a row by key or object reference." },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Select all respects the view",
        body: "Pass the current view to `selectAll(checked, view)` when you want header selection scoped to filtered rows.",
      },
    ],
    related: ["/ui/tableau", "/hooks/use-search", "/guides/data-explorer"],
  }),
  defineDoc({
    slug: "hooks/use-search",
    title: "useSearch",
    packageId: "hooks",
    group: "Forms and data",
    summary:
      "Weighted client-side search across nested keys and arrays, with controlled or uncontrolled queries and optional input binding.",
    environment: "Client and SSR",
    keywords: ["search", "filter", "weighted", "nested", "relevance", "accessor"],
    exports: ["useSearch", "UseSearchOptions", "UseSearchReturn", "SearchAccessor", "SearchOrder"],
    what: [
      "Pass a dataset and a list of accessors. Accessors can be dot paths such as `user.name` or objects with a priority.",
      "The hook ranks results by match relevance and sorts them by score.",
      "Bind an `inputRef` when you want the hook to listen to native input events and keep the field value in sync with `setQuery` and `clear`.",
    ],
    when: [
      "You need fast client-side search over a known dataset.",
      "You need to weight a title above a description.",
      "You need search over nested objects or arrays of tags.",
    ],
    usage: [
      {
        title: "Weighted search",
        language: "tsx",
        code: `import { useSearch } from "@gd3v/hooks";

const { results, query, setQuery, clear } = useSearch(products, {
  accessors: [
    { accessor: "title", priority: 3 },
    "category",
    "tags.name",
  ],
  limit: 20,
});`,
      },
    ],
    demos: [{ key: "hooks-search", title: "Weighted results" }],
    api: [
      {
        title: "Options",
        rows: [
          { name: "accessors", type: "SearchAccessor<T>[]", required: true, description: "Dot paths or `{ accessor, priority }` objects." },
          { name: "query", type: "string", defaultValue: "None", description: "Controlled query." },
          { name: "initialQuery", type: "string", defaultValue: '""', description: "Initial query when uncontrolled." },
          { name: "inputRef", type: "RefObject<HTMLInputElement | null>", defaultValue: "None", description: "Optional native input binding." },
          { name: "order", type: '"desc" | "asc"', defaultValue: '"desc"', description: "Sort order by similarity score." },
          { name: "limit", type: "number", defaultValue: "Infinity", description: "Maximum results." },
          { name: "ignoreWhitespace", type: "boolean", defaultValue: "true", description: "Strips whitespace before matching." },
        ],
      },
      {
        title: "Return",
        rows: [
          { name: "results", type: "T[]", description: "Ranked results." },
          { name: "query, setQuery, clear", type: "string and setters", description: "Current query and controls." },
          { name: "setDataset, setResults, isReady", type: "methods and boolean", description: "Replace the dataset or results and check readiness." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Debounce expensive inputs",
        body: "The hook runs on each query update. Debounce the query with `useDebouncedValue` when the dataset or accessor list is large.",
      },
    ],
    related: ["/hooks/use-debounced-value", "/hooks/use-tableau", "/ui/search-bar", "/guides/data-explorer"],
  }),
  defineDoc({
    slug: "hooks/use-file-picker",
    title: "useFilePicker",
    packageId: "hooks",
    group: "Forms and data",
    summary:
      "A headless file picker with type, size, and count validation, preview URLs, and automatic URL cleanup.",
    environment: "Browser only",
    keywords: ["file", "upload", "picker", "preview", "mime", "validation"],
    exports: ["useFilePicker", "createObjectUrl", "PickedFile", "UseFilePickerOptions", "FilePickerError"],
    what: [
      "`useFilePicker` creates an invisible file input and returns a `pick` function. You control the visible trigger.",
      "It validates MIME types and extensions, file size in megabytes, and total file count.",
      "Every picked file gets a `previewUrl` and boolean flags. URLs are revoked when a file is removed or the component unmounts.",
    ],
    when: [
      "You need a custom upload button or drop-in avatar picker.",
      "You need previews before the user submits.",
      "You need client-side type and size checks.",
    ],
    usage: [
      {
        title: "Image upload",
        language: "tsx",
        code: `import { useFilePicker } from "@gd3v/hooks";

const { files, error, pick, removeFile } = useFilePicker({
  accept: "image/*",
  maxSize: 2,
  maxFiles: 3,
});

<div>
  <button type="button" onClick={pick}>Upload images</button>
  {error ? <p className="text-rose-600">{error.message}</p> : null}
  {files.map((file) => (
    <div key={file.id}>
      <img src={file.previewUrl} alt={file.name} width={64} height={64} />
      <button type="button" onClick={() => removeFile(file.id)}>Remove</button>
    </div>
  ))}
</div>`,
      },
    ],
    demos: [{ key: "hooks-file-picker", title: "Type, size, and count rules" }],
    api: [
      {
        title: "Options",
        rows: [
          { name: "accept", type: "FilePickerAccept", defaultValue: "None", description: "Extensions, wildcard MIME types, or exact MIME types." },
          { name: "maxSize", type: "number", defaultValue: "5", description: "Maximum file size in megabytes." },
          { name: "maxFiles", type: "number", defaultValue: "1", description: "Maximum total files. Values above 1 enable multi-select." },
          { name: "onSelect", type: "(files: PickedFile[]) => void", defaultValue: "None", description: "Fires with newly accepted files." },
          { name: "onChange", type: "(files: PickedFile[]) => void", defaultValue: "None", description: "Fires with the full updated list." },
          { name: "onError", type: "(error) => void", defaultValue: "None", description: "Fires on unsupported type, size, or count errors." },
        ],
      },
      {
        title: "Return and PickedFile",
        rows: [
          { name: "files, error, pick, removeFile, clear, getFiles", type: "state and methods", description: "Picker state and controls." },
          { name: "id, file, name, size, type", type: "file metadata", description: "Identity and native file information." },
          { name: "previewUrl", type: "string", description: "Object URL that is revoked on removal or unmount." },
          { name: "isImage, isVideo, isAudio, isPdf", type: "boolean", description: "Convenience flags for previews." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "Client checks are not security",
        body: "Always validate file type and size on the server. The picker only improves the user experience before upload.",
      },
    ],
    related: ["/utils/files", "/guides/file-uploads", "/ui/input"],
  }),
  defineDoc({
    slug: "hooks/use-storage",
    title: "useLocalStorage and useSessionStorage",
    packageId: "hooks",
    group: "State and performance",
    summary:
      "Persistent React state with cross-tab sync, custom serializers, SSR fallback, and reset support.",
    environment: "Client and SSR",
    keywords: ["local storage", "session storage", "persist", "cross tab", "state"],
    exports: ["useLocalStorage", "useLocalState", "useSessionStorage", "useSessionState", "StorageOptions"],
    what: [
      "The hooks read storage synchronously on the client's first render and fall back to the initial value during SSR.",
      "`useLocalStorage` listens to the window `storage` event, so another tab updates the state in this tab.",
      "Set the value to `undefined` or call `reset()` to remove the key.",
    ],
    when: [
      "You need to persist a theme, draft, or table preference.",
      "You need a value shared across tabs.",
      "You need a custom serializer for dates or maps.",
    ],
    usage: [
      {
        title: "Persisted theme",
        language: "tsx",
        code: `import { useLocalStorage } from "@gd3v/hooks";

const [theme, setTheme, resetTheme] = useLocalStorage("theme", "light", {
  prefix: "gd3v",
});`,
      },
    ],
    demos: [{ key: "hooks-storage", title: "Persisted input and reset" }],
    api: [
      {
        title: "StorageOptions",
        rows: [
          { name: "prefix", type: "string", defaultValue: "None", description: "Prefix for the storage key." },
          { name: "serializer", type: "(value: T) => string", defaultValue: "JSON.stringify", description: "Custom writer." },
          { name: "deserializer", type: "(raw: string) => T", defaultValue: "JSON.parse", description: "Custom reader." },
          { name: "sync", type: "boolean", defaultValue: "true", description: "Cross-tab sync for localStorage." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "SSR markup can differ",
        body: "The server renders the initial value. If the stored value changes the first client render, guard the UI or use a mounted check to avoid hydration mismatches.",
      },
    ],
    related: ["/hooks/use-query-params", "/theming"],
  }),
  defineDoc({
    slug: "hooks/use-query-params",
    title: "useQueryParams",
    packageId: "hooks",
    group: "State and performance",
    summary:
      "Reads the current URL query into a typed dictionary and reacts to popstate navigation. SSR safe.",
    environment: "Client and SSR",
    keywords: ["query params", "url", "search params", "router", "popstate"],
    exports: ["useQueryParams", "UseQueryParamsOptions", "QueryParams"],
    what: [
      "`useQueryParams` parses `window.location.search` or an explicit search string.",
      "It listens to `popstate`, which covers browser back and forward navigation.",
      "Pass an explicit search string when your router owns the URL and you do not want the hook to read the window.",
    ],
    when: [
      "You need to read a tab or page number from the URL.",
      "You need to react to back and forward navigation.",
      "You need the same parsing in Next.js or React Router.",
    ],
    usage: [
      {
        title: "Typed query",
        language: "tsx",
        code: `import { useQueryParams } from "@gd3v/hooks";

const { tab = "overview", page } = useQueryParams<{
  tab: string;
  page: string;
}>();`,
      },
    ],
    demos: [{ key: "hooks-query-params", title: "Read the current query" }],
    api: [
      {
        title: "Signature",
        rows: [
          { name: "optionsOrSearch", type: "string | { search?: string }", defaultValue: "window.location.search", description: "Explicit query string or options." },
          { name: "return", type: "Partial<T>", description: "Typed dictionary of query values." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "SSR returns an empty object",
        body: "On the server the hook returns `{}` unless you pass an explicit search string. Guard code that assumes a query value exists.",
      },
    ],
    related: ["/guides/data-explorer", "/hooks/use-storage"],
  }),
  defineDoc({
    slug: "hooks/use-debounced-value",
    title: "useDebouncedValue",
    packageId: "hooks",
    group: "State and performance",
    summary:
      "Delays fast-changing values until a quiet period passes, with an optional leading edge update.",
    environment: "Client and SSR",
    keywords: ["debounce", "delay", "search", "input", "performance"],
    exports: ["useDebouncedValue", "UseDebouncedValueOptions"],
    what: [
      "The hook returns the previous value until the delay has passed without another change.",
      "The default delay is 400ms. Set `leading` to emit the first change immediately after a settled period.",
      "Use it for search fields, resize-driven calculations, and autosave.",
    ],
    when: [
      "You need to slow down a search request.",
      "You need to wait for typing to stop before validating.",
      "You need to reduce expensive renders.",
    ],
    usage: [
      {
        title: "Debounced search",
        language: "tsx",
        code: `import { useDebouncedValue } from "@gd3v/hooks";

const [search, setSearch] = useState("");
const debouncedSearch = useDebouncedValue(search, 300);`,
      },
    ],
    demos: [{ key: "hooks-debounce", title: "Typing delay" }],
    api: [
      {
        title: "Signature",
        rows: [
          { name: "value", type: "T", required: true, description: "The value to delay." },
          { name: "delay", type: "number", defaultValue: "400", description: "Quiet period in milliseconds." },
          { name: "options.leading", type: "boolean", defaultValue: "false", description: "Emit the first change immediately after a settled period." },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Debounce derived work, not the input value",
        body: "Keep the controlled input on the immediate value so typing stays responsive. Use the debounced value for the expensive query or render.",
      },
    ],
    related: ["/hooks/use-search", "/ui/search-bar"],
  }),
  defineDoc({
    slug: "hooks/use-stateless",
    title: "useStateless",
    packageId: "hooks",
    group: "State and performance",
    summary:
      "A mutable ref plus functional setter for values that must change without triggering a render.",
    environment: "Client and SSR",
    keywords: ["ref", "mutable", "no rerender", "performance", "state"],
    exports: ["useStateless", "useStateLess", "UseStatelessReturn", "SetStatelessAction"],
    what: [
      "`useStateless` returns a ref and a setter that accepts a value or a function of the previous value.",
      "Changing the ref does not re-render the component. Use it for timers, counters, and values read in event handlers.",
      "The value is still available to effects and callbacks through `ref.current`.",
    ],
    when: [
      "You need to store a timer or interval without re-rendering.",
      "You need a render count or event counter.",
      "You need a mutable value that is read on demand.",
    ],
    usage: [
      {
        title: "Silent counter",
        language: "tsx",
        code: `import { useStateless } from "@gd3v/hooks";

const [countRef, setCount] = useStateless(0);

setCount((previous) => previous + 1);
console.log(countRef.current);`,
      },
    ],
    demos: [{ key: "hooks-stateless", title: "Increment without a render" }],
    api: [
      {
        title: "Signature",
        rows: [
          { name: "initialValue", type: "T", required: true, description: "Initial ref value." },
          { name: "return", type: "[MutableRefObject<T>, SetStatelessAction<T>]", description: "The ref and functional setter." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "This does not update the UI",
        body: "If a value should appear on screen, use `useState`. Use `useStateless` only for values that are read by events or effects.",
      },
    ],
    related: ["/hooks/use-debounced-value", "/hooks/use-storage"],
  }),
  defineDoc({
    slug: "hooks/use-media-query",
    title: "useMediaQuery (hooks)",
    packageId: "hooks",
    group: "Interaction and navigation",
    summary:
      "A dual-mode media query hook: full viewport object with no arguments, or a boolean for a preset breakpoint or CSS query.",
    environment: "Client and SSR",
    keywords: ["media query", "viewport", "breakpoint", "responsive", "reduced motion"],
    exports: ["useMediaQuery", "Viewport", "ViewportBreakpoint", "MediaQueryKey", "Orientation"],
    what: [
      "Call it with no arguments to get the viewport object: dimensions, orientation, touch, breakpoint, and flags.",
      "Call it with a preset key such as `mobile` or `desktop`, or a full CSS media query string, to get a boolean.",
      "The hook is SSR safe and updates after mount.",
    ],
    when: [
      "You need a boolean for a specific breakpoint.",
      "You need to detect reduced motion or dark color scheme.",
      "You need viewport details in a custom layout.",
    ],
    usage: [
      {
        title: "Preset and custom queries",
        language: "tsx",
        code: `import { useMediaQuery } from "@gd3v/hooks";

const isMobile = useMediaQuery("mobile");
const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
const { width, breakpoint, isTouch } = useMediaQuery();`,
      },
    ],
    demos: [{ key: "hooks-media-query", title: "Preset queries" }],
    api: [
      {
        title: "Overloads",
        rows: [
          { name: "useMediaQuery()", type: "Viewport", description: "Returns width, height, orientation, isTouch, breakpoint, and device flags." },
          { name: "useMediaQuery(query)", type: "boolean", description: "Accepts smartphone, mobile, tablet, desktop, sm, md, lg, xl, 2xl, or any CSS media query." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Preset widths match Tailwind",
        body: "sm is 640px, md is 768px, lg is 1024px, xl is 1280px, and 2xl is 1536px. Tablet is 640 to 1023px.",
      },
    ],
    related: ["/ui/use-media-query", "/hooks/use-swipe"],
  }),
  defineDoc({
    slug: "hooks/use-keyboard-shortcut",
    title: "useKeyboardShortcut",
    packageId: "hooks",
    group: "Interaction and navigation",
    summary:
      "Register keyboard combinations with cross-platform mod mapping, preventDefault and stopPropagation controls, and an enabled flag.",
    environment: "Client and SSR",
    keywords: ["keyboard", "shortcut", "hotkey", "mod", "command", "ctrl"],
    exports: ["useKeyboardShortcut", "KeyCombo", "UseKeyboardShortcutOptions"],
    what: [
      "Pass the keys as an array or a string such as `mod+k` or `shift+escape`.",
      "`mod` maps to Command on macOS and iOS, and Control everywhere else.",
      "The hook sets `preventDefault` by default. Disable it when the browser default should run.",
    ],
    when: [
      "You need a command palette shortcut.",
      "You need to close a panel with Escape.",
      "You need consistent shortcuts on Windows and macOS.",
    ],
    usage: [
      {
        title: "Command palette and close",
        language: "tsx",
        code: `import { useKeyboardShortcut } from "@gd3v/hooks";

useKeyboardShortcut("mod+k", () => openCommandPalette());
useKeyboardShortcut(["shift", "escape"], closeAll, { preventDefault: false });`,
      },
    ],
    demos: [{ key: "hooks-keyboard-shortcut", title: "Try a shortcut" }],
    api: [
      {
        title: "Options",
        rows: [
          { name: "preventDefault", type: "boolean", defaultValue: "true", description: "Prevents the browser default when matched." },
          { name: "stopPropagation", type: "boolean", defaultValue: "false", description: "Stops the event from bubbling." },
          { name: "enabled", type: "boolean", defaultValue: "true", description: "Pauses the listener." },
          { name: "target", type: "EventTarget | null", defaultValue: "document", description: "Element that receives the keydown listener." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "Do not capture typing",
        body: "Shortcuts without modifiers, such as a single slash, can fire while the user types in a field. Check the active element inside the callback or pause the shortcut when an input is focused.",
      },
    ],
    related: ["/hooks/use-long-press", "/hooks/use-swipe"],
  }),
  defineDoc({
    slug: "hooks/use-long-press",
    title: "useLongPress",
    packageId: "hooks",
    group: "Interaction and navigation",
    summary:
      "Pointer long-press detection with movement cancellation, haptics, click suppression, and interactive descendant exclusion.",
    environment: "Client and SSR",
    keywords: ["long press", "touch", "pointer", "hold", "context menu", "haptic"],
    exports: ["useLongPress", "UseLongPressOptions", "LongPressHandlers"],
    what: [
      "Spread the returned handlers on an element. The hook fires once the press passes the delay without moving too far.",
      "It ignores interactive descendants such as links, buttons, inputs, and elements marked with `data-longpress-ignore`.",
      "Haptics use `navigator.vibrate` when available.",
    ],
    when: [
      "You need a long-press context action on touch.",
      "You need a hold to reveal or confirm action.",
      "You need to support mouse presses during development.",
    ],
    usage: [
      {
        title: "Hold to open a menu",
        language: "tsx",
        code: `import { useLongPress } from "@gd3v/hooks";

const longPress = useLongPress({
  onLongPress: () => openContextMenu(),
  allowMouse: true,
});

<div {...longPress}>Hold me</div>`,
      },
    ],
    demos: [{ key: "hooks-long-press", title: "Hold with a mouse or touch" }],
    api: [
      {
        title: "Options",
        rows: [
          { name: "onLongPress", type: "() => void", required: true, description: "Fires after the hold duration." },
          { name: "delay", type: "number", defaultValue: "450", description: "Hold duration in milliseconds." },
          { name: "moveThreshold", type: "number", defaultValue: "10", description: "Maximum movement before the press cancels." },
          { name: "vibrate", type: "boolean | number", defaultValue: "10", description: "Haptic duration. True means 10ms, false disables it." },
          { name: "allowMouse", type: "boolean", defaultValue: "false", description: "Also trigger on the primary mouse button." },
          { name: "onStart, onCancel", type: "callbacks", defaultValue: "None", description: "Press lifecycle callbacks." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Always provide a visible alternative",
        body: "Long press is not discoverable. Provide a visible menu button or a context menu for users who do not know the gesture.",
      },
    ],
    related: ["/hooks/use-swipe", "/ui/square"],
  }),
  defineDoc({
    slug: "hooks/use-swipe",
    title: "useSwipe",
    packageId: "hooks",
    group: "Interaction and navigation",
    summary:
      "Horizontal touch swipe detection with axis locking, velocity thresholds, and live delta state.",
    environment: "Client and SSR",
    keywords: ["swipe", "touch", "gesture", "carousel", "horizontal"],
    exports: ["useSwipe", "UseSwipeOptions", "UseSwipeReturn", "SwipeInfo", "SwipeDirection"],
    what: [
      "The hook locks to horizontal movement after a small threshold, so vertical page scrolling stays smooth.",
      "It reports a swipe when the distance passes the threshold, or when a fast flick passes the velocity and axis lock.",
      "`isSwiping` and `deltaX` are available for live transforms during the gesture.",
    ],
    when: [
      "You need a swipeable carousel or card deck.",
      "You need swipe-to-dismiss on touch.",
      "You need a horizontal gesture without blocking vertical scroll.",
    ],
    usage: [
      {
        title: "Swipe cards",
        language: "tsx",
        code: `import { useSwipe } from "@gd3v/hooks";

const { handlers, deltaX, isSwiping } = useSwipe({
  onSwipeLeft: nextSlide,
  onSwipeRight: previousSlide,
});

<div
  {...handlers}
  style={{ transform: isSwiping ? \`translateX(\${deltaX}px)\` : undefined }}
>
  Swipe card
</div>`,
      },
    ],
    demos: [{ key: "hooks-swipe", title: "Swipe area" }],
    api: [
      {
        title: "Options",
        rows: [
          { name: "enabled", type: "boolean", defaultValue: "true", description: "Turns tracking on or off." },
          { name: "threshold", type: "number", defaultValue: "50", description: "Minimum horizontal distance for a swipe." },
          { name: "minVelocity", type: "number", defaultValue: "0.3", description: "Minimum pixels per millisecond for a flick." },
          { name: "axisLock", type: "number", defaultValue: "8", description: "Movement before locking to horizontal or yielding to scroll." },
          { name: "onSwipeLeft, onSwipeRight", type: "(info) => void", defaultValue: "None", description: "Directional completion callbacks." },
          { name: "onSwipeStart, onSwipeMove, onSwipeEnd", type: "callbacks", defaultValue: "None", description: "Live gesture callbacks." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Touch only",
        body: "This hook uses touch events. For pointer or mouse drag interactions, use a pointer events library or a custom hook.",
      },
    ],
    related: ["/hooks/use-long-press", "/hooks/use-list-navigator"],
  }),
  defineDoc({
    slug: "hooks/use-list-navigator",
    title: "useListNavigator",
    packageId: "hooks",
    group: "Interaction and navigation",
    summary:
      "Stateful single or multi-select list navigation with next, previous, toggle, select all, and rendered item wrappers.",
    environment: "Client and SSR",
    keywords: ["list", "navigator", "stepper", "selection", "wizard", "multi select"],
    exports: ["useListNavigator", "UseListNavigatorOptions", "UseListNavigatorReturn", "RenderItemConfig"],
    what: [
      "Pass a list and a render function. The hook wraps each item with the active, inactive, disabled, and alternating classes.",
      "It provides `next`, `prev`, `toggleElement`, `selectAll`, and `clearSelection`.",
      "Use it for wizards, steppers, segmented lists, or any list with a keyboard and selection model.",
    ],
    when: [
      "You need a multi-step form or stepper.",
      "You need a list where one or more items are active.",
      "You need next and previous controls without writing index logic.",
    ],
    usage: [
      {
        title: "Step list",
        language: "tsx",
        code: `import { useListNavigator } from "@gd3v/hooks";

const steps = [
  { id: "account", title: "Account" },
  { id: "billing", title: "Billing" },
  { id: "confirm", title: "Confirm" },
];

const nav = useListNavigator({
  elements: steps,
  renderItem: (step, { isActive }) => (
    <span>{isActive ? "Active" : "Inactive"}: {step.title}</span>
  ),
});`,
      },
    ],
    demos: [{ key: "hooks-list-navigator", title: "Step navigation" }],
    api: [
      {
        title: "Options",
        rows: [
          { name: "renderItem", type: "(element, config) => ReactNode", required: true, description: "Renders each item." },
          { name: "elements", type: "T[]", defaultValue: "[]", description: "Item objects." },
          { name: "accessor", type: "keyof T | string", defaultValue: '"id"', description: "Unique key property." },
          { name: "currentActive", type: "T[A] | T[A][] | null", defaultValue: "First item", description: "Initial or synced active key." },
          { name: "multiSelect", type: "boolean", defaultValue: "false", description: "Allows multiple active items." },
          { name: "isDisabled", type: "(element, config) => boolean", defaultValue: "None", description: "Marks items disabled." },
          { name: "activeClass, inactiveClass, disabledClass", type: "string", defaultValue: '"active" / "inactive" / "disabled"', description: "Wrapper classes." },
          { name: "onClick, onSelect, onUnselect, onSelectionChange", type: "callbacks", defaultValue: "None", description: "Selection callbacks." },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Use it for wizards",
        body: "The active item and the next and previous methods map directly to a step wizard. Keep the form state in `useRecord` and the step state in `useListNavigator`.",
      },
    ],
    related: ["/hooks/use-record", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "hooks/helpers",
    title: "Exported helpers",
    packageId: "hooks",
    group: "Helpers",
    summary:
      "String, path, id, deep equality, and sorting helpers bundled with the hooks package so it works alone.",
    environment: "Universal (Node and browser)",
    keywords: ["helpers", "strip html", "char count", "deep equal", "sort", "create id"],
    exports: ["stripHtml", "stripAllWhitespace", "charCount", "wordCount", "hasContent", "createId", "deepEqual", "getByPath", "setByPath", "removeByPath", "sortObject"],
    what: [
      "These helpers are used by the hooks internally and exported for convenience.",
      "They cover HTML-aware text measurement, safe dot-path access, immutable path updates, deep comparison, ids, and sorting.",
      "If you need the full utility set, install `@gd3v/utils`. The hooks package includes only what its own hooks need.",
    ],
    when: [
      "You installed only `@gd3v/hooks` and need a small helper it already ships.",
      "You need text counts that strip HTML.",
      "You need a stable id or a deep equality check.",
    ],
    usage: [
      {
        title: "Text and path helpers",
        language: "tsx",
        code: `import {
  stripHtml,
  charCount,
  getByPath,
  setByPath,
  createId,
  sortObject,
} from "@gd3v/hooks";

const clean = stripHtml("<p>Hello <strong>GD3V</strong></p>");
const count = charCount(clean);
const email = getByPath(user, "profile.email");
const next = setByPath(user, "profile.email", "ada@example.com");
const sorted = sortObject(rows, "score", "desc");`,
      },
    ],
    api: [
      {
        title: "Helpers",
        rows: [
          { name: "stripHtml(html)", type: "string", description: "Removes script, style, and tags." },
          { name: "stripAllWhitespace(text), charCount(text), wordCount(text), hasContent(text)", type: "string or number or boolean", description: "HTML-aware text measurement." },
          { name: "createId()", type: "string", description: "UUID when available, with a timestamp fallback." },
          { name: "deepEqual(a, b)", type: "boolean", description: "Deep comparison for plain data." },
          { name: "getByPath(obj, path), setByPath(obj, path, value), removeByPath(obj, path)", type: "path helpers", description: "Safe dot-path reads and immutable updates." },
          { name: "sortObject(data, accessor, order, options)", type: "T[]", description: "Immutable sort with null and case options." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Full utils package",
        body: "These helpers are a subset. The `@gd3v/utils` package adds dates, money, files, colors, crypto, browser helpers, and validation.",
      },
    ],
    related: ["/utils", "/utils/strings", "/utils/objects"],
  }),
];

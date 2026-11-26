import { bulletsSection, defineDoc, linksSection } from "./helpers";
import type { DocPage } from "../types/docs";

export const UTILS_PAGES: DocPage[] = [
  defineDoc({
    slug: "utils",
    title: "@gd3v/utils",
    packageId: "utils",
    group: "Overview",
    summary:
      "Universal TypeScript utilities for Node.js, Next.js server code, workers, and the browser. Validation, records, strings, objects, dates, money, files, colors, and ids.",
    environment: "Universal (Node and browser)",
    keywords: ["utils", "helpers", "node", "server", "backend", "next.js", "route handler", "server action", "validation", "dates", "money", "files", "crypto"],
    exports: ["Record", "runValidation", "formatMoney", "formatFileSize", "createId", "copyToClipboard"],
    what: [
      "The package is pure ESM with `sideEffects: false` and zero runtime dependencies. It runs in Node.js and in the browser.",
      "Use it in Next.js server components, route handlers, server actions, Node scripts, background jobs, Web Workers, and client components.",
      "It includes environment guards so browser helpers do not throw during SSR, Edge rendering, or Web Worker execution.",
      "You can install it without React, Tailwind, or a frontend framework. A pure Node service can use it on its own.",
    ],
    when: [
      "You need shared validation, formatting, or data helpers in server and client code.",
      "You need to validate a request body in a Next.js route handler or server action.",
      "You need dates, money, file sizes, colors, or ids without adding several small packages.",
      "You need the same result from a Node script and from the browser.",
    ],
    usage: [
      {
        title: "Install",
        language: "bash",
        code: `npm i -g @gd3v/cli
gd3v add utils

# Or without installing
npx @gd3v/cli add utils`,
      },
      {
        title: "Use in any runtime",
        language: "ts",
        code: `import { formatMoney, runValidation, isBrowser } from "@gd3v/utils";

const price = formatMoney(24500, { currency: "USD", abbreviate: true });
const error = runValidation("ada@example.com", { required: true, email: true });

if (isBrowser()) {
  console.log(window.innerWidth);
}`,
      },
      {
        title: "Next.js route handler",
        language: "ts",
        code: `import { runValidation, sortObject } from "@gd3v/utils";

export async function POST(request: Request) {
  const payload = await request.json();
  const emailError = runValidation(payload.email, { required: true, email: true });

  if (emailError) {
    return Response.json({ error: emailError }, { status: 422 });
  }

  return Response.json({
    members: sortObject(payload.members, "name", "asc"),
  });
}`,
      },
      {
        title: "Node script",
        language: "ts",
        code: `import { addToDate, createId, formatMoney } from "@gd3v/utils";

const invoiceId = createId();
const dueDate = addToDate(new Date(), 14, "d");
const total = formatMoney(129900, { currency: "USD" });

console.log({ invoiceId, dueDate, total });`,
      },
    ],
    extraSections: [
      bulletsSection("runs-on", "Where it runs", [
        "Next.js server components and route handlers.",
        "Next.js server actions and API routes.",
        "Node scripts, cron jobs, and background workers.",
        "Web Workers, browsers, and React client components.",
        "Any TypeScript project with Node 20 or newer and no React dependency.",
      ]),
      linksSection("explore", "Browse the utility docs", [
        { label: "Runtime guards", to: "/utils/runtime-guards", description: "Safe environment checks for browser, Node, SSR, and workers." },
        { label: "Record", to: "/utils/record", description: "Immutable record state with dirty tracking and validation." },
        { label: "Validation", to: "/utils/validation", description: "Field rules, cross rules, and default messages." },
        { label: "Strings", to: "/utils/strings", description: "HTML-aware stripping and text measurement." },
        { label: "Objects and collections", to: "/utils/objects", description: "Dot paths, deep merge, filtering, sorting, and deduplication." },
        { label: "Dates, numbers, and money", to: "/utils/dates", description: "Date math, relative labels, counts, durations, and currency." },
        { label: "Files, colors, crypto, and browser", to: "/utils/files", description: "File sizes, palette colors, ids, clipboard, and URL helpers." },
      ]),
    ],
    notes: [
      {
        tone: "note",
        title: "Structured clone in Record",
        body: "The `Record` class uses `structuredClone`, which requires Node 17 or newer or a modern browser. Do not store functions or symbols in the initial data.",
      },
      {
        tone: "note",
        title: "Node and browser differences",
        body: "`stripHtml` uses DOMParser in the browser and regex stripping in Node. `copyToClipboard` and `openUrl` return safe values when there is no browser. Web Crypto is available in Node 19 and modern browsers.",
      },
      {
        tone: "warning",
        title: "Edge runtimes are not Node",
        body: "Edge runtimes provide Web APIs but not the full Node runtime. Avoid Node-only APIs in shared code and use the guarded helpers when a value may come from a different environment.",
      },
    ],
    related: ["/guides/nextjs-and-server", "/install", "/hooks", "/utils/record"],
  }),
  defineDoc({
    slug: "utils/runtime-guards",
    title: "Runtime guards",
    packageId: "utils",
    group: "Core",
    summary:
      "Environment checks that work during SSR, in Edge runtimes, in Web Workers, in the browser, and in Node.js.",
    environment: "Universal (Node and browser)",
    keywords: ["isBrowser", "isNode", "ssr", "environment", "guard"],
    exports: ["isBrowser", "isNode"],
    what: [
      "`isBrowser` returns true only when both `window` and `document` are defined.",
      "`isNode` checks `globalThis.process?.versions?.node` without assuming `process` exists.",
      "Use them to guard storage, clipboard, window, and document access.",
    ],
    when: [
      "You run the same module on the server and in the browser.",
      "You need to guard a browser API in an SSR app.",
      "You need a safe environment check in a Web Worker or Edge runtime.",
    ],
    usage: [
      {
        title: "Guard browser APIs",
        language: "ts",
        code: `import { isBrowser, isNode } from "@gd3v/utils";

if (isBrowser()) {
  console.log(window.innerWidth);
}

if (isNode()) {
  console.log("Running on Node.js");
}`,
      },
    ],
    demos: [{ key: "utils-runtime", title: "Current environment" }],
    api: [
      {
        title: "Functions",
        rows: [
          { name: "isBrowser()", type: "() => boolean", description: "True when window and document exist." },
          { name: "isNode()", type: "() => boolean", description: "True when a Node version is present on globalThis.process." },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Preferred over typeof window",
        body: "The guards keep the checks in one place. They also handle environments where `process` is not defined.",
      },
    ],
    related: ["/utils/browser"],
  }),
  defineDoc({
    slug: "utils/record",
    title: "Record",
    packageId: "utils",
    group: "Core",
    summary:
      "A framework-agnostic data container with immutable clones, dot-path updates, dirty tracking, schema rules, and cross-field validation.",
    environment: "Universal (Node and browser)",
    keywords: ["record", "state", "validation", "dirty", "nested", "schema"],
    exports: ["Record", "RecordOptions", "RecordSnapshot", "RulesMap", "ErrorsMap", "CrossRule"],
    what: [
      "`new Record(initialData, options)` clones the initial data and returns a mutable API over immutable snapshots.",
      "Mutations such as `set`, `setNested`, and `remove` return the instance, so you can chain calls.",
      "`isDirty` and the change helpers compare the current data against the initial clone.",
    ],
    when: [
      "You need form state outside React.",
      "You need a data object with validation and change tracking in a service or test.",
      "You need nested updates represented by dot paths.",
    ],
    usage: [
      {
        title: "Record with rules",
        language: "ts",
        code: `import { Record } from "@gd3v/utils";

const user = new Record(
  { name: "", profile: { email: "" } },
  {
    rules: {
      name: { required: true, minLength: 2 },
      "profile.email": { required: true, email: true },
    },
  }
);

user.set("name", "Ada").setNested("profile.email", "ada@example.com");

console.log(user.isValid, user.isDirty, user.toJSON());`,
      },
    ],
    demos: [{ key: "utils-record", title: "Record validation" }],
    api: [
      {
        title: "Options",
        rows: [
          { name: "rules", type: "RulesMap<T>", defaultValue: "{}", description: "Field and nested path rules." },
          { name: "crossRules", type: "CrossRule<T>[]", defaultValue: "[]", description: "Rules that read multiple fields." },
          { name: "validateOnChange", type: "boolean", defaultValue: "true", description: "Validates on construction, mutation, reset, and clear." },
        ],
      },
      {
        title: "Methods and getters",
        rows: [
          { name: "data, errors, isValid, isDirty", type: "getters", description: "Current snapshot and validation state." },
          { name: "set, setNested, setMany, setManyNested, merge", type: "chainable mutators", description: "Update top-level or nested values." },
          { name: "remove, removeMany, removeNested, removeManyNested", type: "chainable mutators", description: "Delete top-level or nested values." },
          { name: "reset, clear", type: "chainable mutators", description: "Restore the initial clone or set an empty object." },
          { name: "get, has, isEmpty, hasChanged, getChangedKeys, getChangedValues", type: "inspection", description: "Read paths and compare against the initial data." },
          { name: "validate, validateKey, validateKeys, clearErrors, clearError", type: "validation", description: "Run rules and manage captured errors." },
          { name: "toJSON, toString", type: "string or snapshot", description: "Serialize the current record." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Use plain serializable data",
        body: "Functions and symbols cannot be cloned. Keep dates, arrays, objects, and primitives in the record.",
      },
    ],
    related: ["/hooks/use-record", "/utils/validation", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "utils/validation",
    title: "Validation",
    packageId: "utils",
    group: "Core",
    summary:
      "Standalone field and cross-field validators with presence, type, string, number, array, date, and custom rules.",
    environment: "Universal (Node and browser)",
    keywords: ["validation", "rules", "email", "required", "cross field", "errors"],
    exports: ["runValidation", "runAllRules", "runCrossRules", "ValidationRules", "ValidationType", "CrossRule"],
    what: [
      "`runValidation(value, rules)` returns the first failing message or `null`.",
      "`runAllRules` evaluates a rules map against an object. `runCrossRules` evaluates rules that depend on multiple fields.",
      "Every rule can have a custom message through `rules.messages`.",
    ],
    when: [
      "You need validation outside a form state hook.",
      "You need to share validation between `useRecord` and server code.",
      "You need custom messages for built-in rules.",
    ],
    usage: [
      {
        title: "Single value and full object",
        language: "ts",
        code: `import { runValidation, runAllRules } from "@gd3v/utils";

const emailError = runValidation("bad-email", { required: true, email: true });

const errors = runAllRules(
  { name: "A", email: "ada@example.com" },
  {
    name: { required: true, minLength: 2 },
    email: { required: true, email: true },
  }
);`,
      },
    ],
    demos: [{ key: "utils-validation", title: "Live rule checks" }],
    api: [
      {
        title: "Rule groups",
        rows: [
          { name: "Presence", type: "required, notNull, notUndefined, notEmpty", description: "Checks that a value exists or has content." },
          { name: "Type", type: "type, string, number, decimal, boolean, integer, email, url", description: "Checks the value type or format." },
          { name: "Strings", type: "minLength, maxLength, pattern", description: "Length and pattern checks. Length uses HTML-stripped `charCount`." },
          { name: "Numbers", type: "min, max, range, positive, negative", description: "Numeric bounds and sign checks." },
          { name: "Arrays", type: "notEmptyArray, minItems, maxItems", description: "Array presence and length." },
          { name: "Dates", type: "before, after, dateRange", description: "Date comparisons against Date values." },
          { name: "Custom", type: "custom, messages", description: "A custom function returning true or a message, and per-rule messages." },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Type errors return built-in messages",
        body: "When `type: \"date\"` or `type: \"array\"` fails, the function returns the built-in message even if you supplied custom messages.",
      },
    ],
    related: ["/utils/record", "/hooks/use-record", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "utils/strings",
    title: "Strings",
    packageId: "utils",
    group: "Data manipulation",
    summary:
      "HTML-aware text stripping, compact whitespace removal, character and word counts, empty checks, and capitalization.",
    environment: "Universal (Node and browser)",
    keywords: ["string", "strip html", "char count", "word count", "trim", "capitalize"],
    exports: ["stripHtml", "stripAllWhitespace", "trim", "charCount", "wordCount", "hasContent", "isInvalidString", "capitalize"],
    what: [
      "`stripHtml` removes script, style, and tags. It uses DOMParser in the browser and regex stripping in Node and SSR.",
      "`trim` removes all whitespace, not just the ends. Use `hasContent` or native `String.trim()` when inner spaces should stay.",
      "The count functions strip HTML first, so they work on rich text values.",
    ],
    when: [
      "You need a plain text preview of saved HTML.",
      "You need word or character counts that ignore markup.",
      "You need to test whether a string has visible content.",
    ],
    usage: [
      {
        title: "Text measurement",
        language: "ts",
        code: `import { stripHtml, charCount, wordCount, capitalize } from "@gd3v/utils";

const html = "<p>Hello <strong>GD3V</strong>!</p>";

stripHtml(html);   // "Hello GD3V!"
charCount(html);   // 10 without spaces
wordCount(html);   // 2
capitalize("utils"); // "Utils"`,
      },
    ],
    demos: [{ key: "utils-strings", title: "Strip HTML and count words" }],
    api: [
      {
        title: "Functions",
        rows: [
          { name: "stripHtml(html)", type: "(html: string) => string", description: "Removes script, style, and tags." },
          { name: "stripAllWhitespace(text)", type: "(text: string | null | undefined) => string", description: "Strips HTML and every whitespace character." },
          { name: "trim(text)", type: "(text: unknown) => string", description: "Removes all whitespace from the string form of a value." },
          { name: "charCount(text, countSpaces?)", type: "(text, countSpaces = false) => number", description: "Counts HTML-stripped characters. Spaces are excluded by default." },
          { name: "wordCount(text)", type: "(text) => number", description: "Counts HTML-stripped words." },
          { name: "hasContent(text)", type: "(text) => boolean", description: "True when a string has non-space content." },
          { name: "isInvalidString(str, minLength?)", type: "(str, minLength = 1) => boolean", description: "True when the string is missing or shorter than the minimum." },
          { name: "capitalize(str)", type: "(str: string) => string", description: "Uppercases the first character." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "trim removes inner spaces",
        body: "This `trim` is not the native `String.prototype.trim`. It removes every whitespace character. Use `hasContent` when you only need to know whether text is present.",
      },
    ],
    related: ["/utils/objects", "/hooks/helpers"],
  }),
  defineDoc({
    slug: "utils/objects",
    title: "Objects",
    packageId: "utils",
    group: "Data manipulation",
    summary:
      "Deep equality, deep merge, safe dot-path reads, immutable path updates, path removal, and nested object builders.",
    environment: "Universal (Node and browser)",
    keywords: ["objects", "deep equal", "deep merge", "get by path", "set by path", "nested"],
    exports: ["deepEqual", "deepMerge", "getByPath", "setByPath", "removeByPath", "buildNestedObject"],
    what: [
      "The path helpers read and update nested objects without throwing on missing segments.",
      "`setByPath` and `removeByPath` return a structured clone, so the original object stays unchanged.",
      "`deepMerge` recursively merges plain objects. Arrays and class instances are replaced.",
    ],
    when: [
      "You need immutable nested updates in reducers or services.",
      "You need to compare two records for changes.",
      "You need to merge configuration objects.",
    ],
    usage: [
      {
        title: "Path reads and updates",
        language: "ts",
        code: `import { getByPath, setByPath, removeByPath, deepMerge } from "@gd3v/utils";

const user = { profile: { email: "ada@example.com" } };

const email = getByPath(user, "profile.email");
const updated = setByPath(user, "profile.name", "Ada");
const cleared = removeByPath(updated, "profile.email");

const merged = deepMerge(
  { theme: { color: "blue", radius: 8 } },
  { theme: { radius: 10 } }
);`,
      },
    ],
    demos: [{ key: "utils-objects", title: "Safe nested reads" }],
    api: [
      {
        title: "Functions",
        rows: [
          { name: "deepEqual(a, b)", type: "(a: unknown, b: unknown) => boolean", description: "Compares primitives, Date timestamps, arrays, and own enumerable keys." },
          { name: "deepMerge(target, source)", type: "(target, source) => T & S", description: "Clones and merges plain objects recursively." },
          { name: "getByPath(obj, path)", type: "(obj, path) => unknown", description: "Reads a dot path and returns undefined for missing segments." },
          { name: "setByPath(obj, path, value)", type: "(obj, path, value) => T", description: "Returns a cloned object with the path set." },
          { name: "removeByPath(obj, path)", type: "(obj, path) => T", description: "Returns a cloned object with the path removed." },
          { name: "buildNestedObject(keys, value)", type: "(keys: string[], value: unknown) => AnyObject", description: "Builds a nested object from right to left." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Acyclic data",
        body: "`deepEqual` and `deepMerge` assume plain acyclic data. Cycles will recurse indefinitely.",
      },
    ],
    related: ["/utils/collections", "/hooks/helpers"],
  }),
  defineDoc({
    slug: "utils/collections",
    title: "Collections and sorting",
    packageId: "utils",
    group: "Data manipulation",
    summary:
      "Immutable helpers for inserting, deduplicating, filtering, and sorting arrays of objects.",
    environment: "Universal (Node and browser)",
    keywords: ["array of objects", "sort", "filter", "distinct", "insert", "dataset"],
    exports: ["insertObject", "getDistinctObjects", "filterDataset", "sortObject", "SortObjectOptions"],
    what: [
      "`sortObject` supports flat keys, dot paths, and row cell arrays. It handles null and empty values with a clear policy.",
      "`filterDataset` supports exact, contains, starts with, and ends with matching.",
      "`getDistinctObjects` keeps the first or last item for each key.",
    ],
    when: [
      "You need to sort a dataset by a nested property.",
      "You need to filter a list without mutating the source.",
      "You need to deduplicate rows by id.",
    ],
    usage: [
      {
        title: "Filter and sort",
        language: "ts",
        code: `import { filterDataset, sortObject, getDistinctObjects } from "@gd3v/utils";

const rows = [
  { id: 1, user: { name: "Bob" }, score: 10 },
  { id: 2, user: { name: "Ada" }, score: 25 },
  { id: 2, user: { name: "Ada Lovelace" }, score: 30 },
];

const unique = getDistinctObjects({ array: rows, key: "id", occurrence: "last" });
const filtered = filterDataset(unique, "user.name", "ada", { match: "start" });
const sorted = sortObject(filtered, "score", "desc");`,
      },
    ],
    demos: [{ key: "utils-collections", title: "Filter and sort a dataset" }],
    api: [
      {
        title: "Functions",
        rows: [
          { name: "insertObject(array, key, object, overrideIfExists?)", type: "(array, key, object, boolean) => T[]", description: "Appends when no item matches the key. Replaces only when override is true." },
          { name: "getDistinctObjects({ array, key, occurrence })", type: "(options) => T[]", description: "Keeps the first or last item per key. Throws on an unknown occurrence." },
          { name: "filterDataset(data, accessor, value, options?)", type: "(data, accessor, value, { limit, strict, match }) => T[]", description: "Case-insensitive exact, contain, start, or end filtering." },
          { name: "sortObject(data, accessor, order, options?)", type: "(data, accessor, order, { nulls, caseSensitive }) => T[]", description: "Immutable sort with null placement and locale-aware string comparison." },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Null policy",
        body: "`nulls: \"last\"` is the default and always puts null, undefined, and empty strings at the end. Use `first` to place them first in ascending order.",
      },
    ],
    related: ["/utils/objects", "/hooks/use-tableau", "/guides/data-explorer"],
  }),
  defineDoc({
    slug: "utils/dates",
    title: "Dates",
    packageId: "utils",
    group: "Formatting and time",
    summary:
      "Date comparison guards, arithmetic, ISO helpers, relative labels, and short date formatting that work in Node and the browser.",
    environment: "Universal (Node and browser)",
    keywords: ["date", "time", "add days", "difference", "relative", "ISO"],
    exports: ["isDate", "isFutureDate", "addToDate", "dateDifference", "timeDelta", "easyFormatDate", "formatShortDate"],
    what: [
      "Comparison helpers accept strings, numbers, and Date objects, and return false for invalid dates.",
      "`addToDate` supports milliseconds, seconds, minutes, hours, days, weeks, months, and years.",
      "`easyFormatDate` returns parts plus friendly labels such as Today, Tomorrow, and Yesterday.",
    ],
    when: [
      "You need to add or subtract time from an ISO date.",
      "You need a friendly relative date in a list.",
      "You need safe comparison helpers that do not throw on bad input.",
    ],
    usage: [
      {
        title: "Add time and format",
        language: "ts",
        code: `import { addToDate, timeDelta, easyFormatDate } from "@gd3v/utils";

const nextWeek = addToDate("2026-01-01T00:00:00Z", 7, "d");
const delta = timeDelta(nextWeek, "2026-01-01T00:00:00Z");
const friendly = easyFormatDate(nextWeek);`,
      },
    ],
    demos: [{ key: "utils-dates", title: "Relative labels" }],
    api: [
      {
        title: "Comparisons",
        rows: [
          { name: "isDate(value)", type: "(value: unknown) => boolean", description: "Accepts valid Date objects and ISO-like strings." },
          { name: "isFutureDate(date)", type: "(date) => boolean", description: "True when the parsed date is after now." },
          { name: "isDateAfter(reference, compare)", type: "(reference, compare) => boolean", description: "True when reference is later." },
          { name: "isFuture(higher, lower?)", type: "(higher, lower?) => boolean", description: "Compares with an optional lower date or now." },
          { name: "isYesterdayOrEarlier(start)", type: "(start) => boolean", description: "Compares local midnights." },
          { name: "isDateBetween(upper, lower, check?)", type: "(upper, lower, check?) => boolean", description: "Exclusive range check against now by default." },
        ],
      },
      {
        title: "Math and formatting",
        rows: [
          { name: "addToDate(iso?, amount, unit)", type: "string", description: "Returns a UTC ISO string. Units are ms, s, m, h, d, w, mo, and y." },
          { name: "dateDifference(higher, lower?)", type: "object or null", description: "Floored breakdown of seconds, minutes, hours, days, weeks, months, and years." },
          { name: "timeDelta(higher, lower?, labels?)", type: "object or null", description: "Largest non-zero unit and a customizable label." },
          { name: "getCurrentDate(format?)", type: "string", description: "Local YYYY-MM-DD or MM/DD/YYYY." },
          { name: "getCurrentIsoDate(date?), getCurrentIsoDateOnly(date?), getCurrentIsoTime(date?)", type: "string", description: "UTC ISO helpers." },
          { name: "easyFormatDate(input, options?)", type: "object or null", description: "Friendly parts and labels with locale and hour cycle options." },
          { name: "formatShortDate(input, options?)", type: "string", description: "Month name, day, and year." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "Some helpers throw",
        body: "`addToDate` throws on an invalid date, a NaN amount, or an unknown unit. The ISO helpers throw a RangeError for invalid dates. Check input when the value comes from a user.",
      },
    ],
    related: ["/ui/date-picker", "/utils/numbers", "/ui/calendar"],
  }),
  defineDoc({
    slug: "utils/numbers",
    title: "Numbers, durations, and money",
    packageId: "utils",
    group: "Formatting and time",
    summary:
      "Compact count labels, duration formatting, clock-style normalization, and Intl currency formatting.",
    environment: "Universal (Node and browser)",
    keywords: ["number", "money", "currency", "duration", "count", "format"],
    exports: ["formatCount", "formatTime", "formatDuration", "durationNormalizer", "formatMoney"],
    what: [
      "`formatCount` abbreviates large counts with k, M, and B.",
      "`formatTime` converts milliseconds, seconds, minutes, hours, or days into `dd:hh:mm:ss` or labeled parts.",
      "`formatMoney` uses `Intl.NumberFormat` and can abbreviate values above a threshold.",
    ],
    when: [
      "You need compact dashboard numbers.",
      "You need a readable duration in a table.",
      "You need consistent currency formatting across locales.",
    ],
    usage: [
      {
        title: "Format a dashboard",
        language: "ts",
        code: `import { formatCount, formatTime, formatMoney } from "@gd3v/utils";

formatCount(12540); // "12.5k"
formatTime(3725, { unit: "s", useLabel: true }); // "01h 02m 05s"
formatMoney(15000, { currency: "EUR", abbreviate: true }); // "€15k"`,
      },
    ],
    demos: [{ key: "utils-numbers", title: "Money and duration formatting" }],
    api: [
      {
        title: "Functions",
        rows: [
          { name: "formatCount(count)", type: "string | number", description: "Abbreviates from 1e3 with k, M, and B." },
          { name: "formatTime(value, config?)", type: "string", description: "Formats ms, s, m, h, or d as dd:hh:mm:ss or labeled parts." },
          { name: "formatDuration(value, config?)", type: "string", description: "Alias of `formatTime`." },
          { name: "durationNormalizer(seconds)", type: "string", description: "Formats seconds as h:mm:ss or m:ss." },
          { name: "formatMoney(amount, options?)", type: "string", description: "Uses Intl.NumberFormat with currency, locale, fraction digits, abbreviation, and zero trimming." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "formatMoney throws on NaN",
        body: "The amount must be a number or a numeric string. Convert form values before formatting and handle empty input.",
      },
    ],
    related: ["/utils/dates", "/ui/tableau"],
  }),
  defineDoc({
    slug: "utils/arrays",
    title: "Arrays",
    packageId: "utils",
    group: "Data manipulation",
    summary:
      "Fisher-Yates shuffle, shuffle and chunk, and a compatibility alias for randomized batches.",
    environment: "Universal (Node and browser)",
    keywords: ["array", "shuffle", "chunk", "random", "Fisher-Yates"],
    exports: ["shuffleArray", "shuffleAndChunk", "RandGen"],
    what: [
      "`shuffleArray` returns a new shuffled shallow copy and leaves the original untouched.",
      "`shuffleAndChunk` shuffles a copy and splits it into chunks of a fixed size.",
      "`RandGen` is a backwards-compatible alias of `shuffleAndChunk`.",
    ],
    when: [
      "You need a randomized sample or playlist.",
      "You need to split a shuffled list into rounds or groups.",
      "You need a stable helper for test data.",
    ],
    usage: [
      {
        title: "Shuffle and chunk",
        language: "ts",
        code: `import { shuffleArray, shuffleAndChunk } from "@gd3v/utils";

const shuffled = shuffleArray([1, 2, 3, 4, 5]);
const rounds = shuffleAndChunk(["a", "b", "c", "d"], 2);`,
      },
    ],
    demos: [{ key: "utils-arrays", title: "Shuffle and chunk" }],
    api: [
      {
        title: "Functions",
        rows: [
          { name: "shuffleArray(array)", type: "<T>(array: T[]) => T[]", description: "Returns a shuffled shallow copy." },
          { name: "shuffleAndChunk(list, chunkSize)", type: "<T>(list: T[], size: number) => T[][]", description: "Shuffles and splits into chunks. Throws on a non-array or a size of zero or less." },
          { name: "RandGen(list, chunkSize)", type: "alias", description: "Alias of `shuffleAndChunk`." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Not a cryptographic random source",
        body: "Use Web Crypto directly for tokens, codes, or anything security sensitive. These helpers are for display and test data.",
      },
    ],
    related: ["/utils/crypto", "/utils/collections"],
  }),
  defineDoc({
    slug: "utils/files",
    title: "Files",
    packageId: "utils",
    group: "System",
    summary:
      "Binary file size formatting, extension extraction, human file labels, and video detection.",
    environment: "Universal (Node and browser)",
    keywords: ["file", "size", "extension", "MIME", "video", "PDF"],
    exports: ["formatFileSize", "fileSizeNormalizer", "generateFileExt", "getFileTypeLabel", "isVideoFile", "KNOWN_FILE_EXTS", "FILE_TYPE_LABELS"],
    what: [
      "`formatFileSize` converts binary sizes up to petabytes with configurable decimals.",
      "`getFileTypeLabel` maps 33 known extensions and common MIME types to readable labels.",
      "`isVideoFile` reuses the label mapping to detect video files from a name or a File-like object.",
    ],
    when: [
      "You need to show a file size next to an upload.",
      "You need a readable file type label.",
      "You need to decide whether to show a video preview.",
    ],
    usage: [
      {
        title: "Upload row",
        language: "ts",
        code: `import { formatFileSize, getFileTypeLabel, isVideoFile } from "@gd3v/utils";

formatFileSize(1536, { unit: "KB" }); // "1.50 MB"
getFileTypeLabel("report.pdf?v=2");   // "PDF"
isVideoFile({ name: "clip.mp4", type: "video/mp4" }); // true`,
      },
    ],
    demos: [{ key: "utils-files", title: "File size and type labels" }],
    api: [
      {
        title: "Functions",
        rows: [
          { name: "formatFileSize(value, options?)", type: "string", description: "Binary formatting with unit and decimals. Returns `0 B` for invalid or zero values." },
          { name: "fileSizeNormalizer(bytes)", type: "string", description: "Always formats with two decimal places from B to TB." },
          { name: "generateFileExt(source?)", type: "string", description: "Extracts a normalized extension from a filename, URL, or MIME type." },
          { name: "getFileTypeLabel(name?, mime?)", type: "string", description: "Returns a readable label, an uppercase extension, or `File`." },
          { name: "isVideoFile(nameOrFile?, type?)", type: "boolean", description: "True when the label resolves to Video." },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Server validation still matters",
        body: "Use these helpers for display and client hints. Validate the actual MIME type and size on the server before storing the file.",
      },
    ],
    related: ["/hooks/use-file-picker", "/guides/file-uploads"],
  }),
  defineDoc({
    slug: "utils/colors",
    title: "Colors",
    packageId: "utils",
    group: "System",
    summary:
      "A 15-color Tailwind-friendly palette and a deterministic color generator for names, ids, and seeds.",
    environment: "Universal (Node and browser)",
    keywords: ["color", "palette", "seed", "avatar", "deterministic"],
    exports: ["COLOR_PALETTE", "generateColor"],
    what: [
      "`COLOR_PALETTE` is a readonly tuple of 15 hex colors.",
      "`generateColor(seed)` returns the same palette color for the same seed, or a random palette color when the seed is missing.",
      "The profile avatar uses this style of deterministic color so a person keeps the same color across sessions.",
    ],
    when: [
      "You need a stable color for a user or project.",
      "You need a small palette for labels or charts.",
      "You need a random accent color for demo data.",
    ],
    usage: [
      {
        title: "Stable color",
        language: "ts",
        code: `import { generateColor } from "@gd3v/utils";

const color = generateColor("workspace-42");
const randomColor = generateColor();`,
      },
    ],
    demos: [{ key: "utils-colors", title: "Seed a color" }],
    api: [
      {
        title: "Exports",
        rows: [
          { name: "COLOR_PALETTE", type: "readonly string[]", description: "15 Tailwind-friendly hex colors." },
          { name: "generateColor(seed?)", type: "(seed?: string | null) => string", description: "Deterministic palette color for a seed, or a random color." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Contrast is not guaranteed",
        body: "These colors are for identity and accents. Check contrast before using them for text or small labels.",
      },
    ],
    related: ["/ui/profile", "/utils/crypto"],
  }),
  defineDoc({
    slug: "utils/crypto",
    title: "Crypto and IDs",
    packageId: "utils",
    group: "System",
    summary:
      "UUIDs, uppercase tokens, and random numeric codes built on Web Crypto with safe fallbacks for ids.",
    environment: "Universal (Node and browser)",
    keywords: ["id", "uuid", "token", "random", "code", "crypto"],
    exports: ["createId", "uniqueChar", "randomNumbers"],
    what: [
      "`createId` uses `crypto.randomUUID` when available and falls back to a timestamp plus random suffix without throwing.",
      "`uniqueChar` returns an uppercase A to Z and 0 to 9 token of a given length.",
      "`randomNumbers` returns a random integer with the requested number of digits.",
    ],
    when: [
      "You need a client-side id for a list or draft.",
      "You need a short human-readable token.",
      "You need a numeric verification code for a demo or internal tool.",
    ],
    usage: [
      {
        title: "Generate values",
        language: "ts",
        code: `import { createId, uniqueChar, randomNumbers } from "@gd3v/utils";

const id = createId();
const token = uniqueChar(8);
const code = randomNumbers(6);`,
      },
    ],
    demos: [{ key: "utils-crypto", title: "Generate ids and tokens" }],
    api: [
      {
        title: "Functions",
        rows: [
          { name: "createId()", type: "string", description: "UUID when available, otherwise a timestamp and base-36 suffix." },
          { name: "uniqueChar(length?)", type: "(length = 5) => string", description: "Uppercase alphanumeric token. Throws when `getRandomValues` is missing." },
          { name: "randomNumbers(length?)", type: "(length = 5) => number", description: "Random integer. Throws on invalid length or missing `getRandomValues`." },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "IDs are not secrets",
        body: "Use these helpers for identifiers and display codes. Use a server-side secret generator for API keys, password resets, or session tokens.",
      },
    ],
    related: ["/utils/arrays", "/utils/colors"],
  }),
  defineDoc({
    slug: "utils/browser",
    title: "Browser helpers",
    packageId: "utils",
    group: "System",
    summary:
      "SSR-safe clipboard copy, page load callbacks, and URL opening with protocol checks.",
    environment: "Universal (Node and browser)",
    keywords: ["clipboard", "copy", "open url", "page load", "SSR safe"],
    exports: ["copyToClipboard", "onPageFullyLoaded", "openUrl", "CopyToClipboardOptions", "OpenUrlOptions"],
    what: [
      "Every helper checks `isBrowser()` first and returns a safe value in Node or SSR.",
      "`copyToClipboard` uses the Clipboard API with a hidden textarea fallback.",
      "`openUrl` validates the URL and protocol before opening a new window.",
    ],
    when: [
      "You need a copy button that works during SSR builds.",
      "You need to run code after the page fully loads.",
      "You need to open an external link with safe window features.",
    ],
    usage: [
      {
        title: "Copy and open",
        language: "ts",
        code: `import { copyToClipboard, openUrl, onPageFullyLoaded } from "@gd3v/utils";

const copied = await copyToClipboard("npm i -g @gd3v/cli");
openUrl("https://example.com", { target: "_blank" });
const unsubscribe = onPageFullyLoaded(() => console.log("Ready"));`,
      },
    ],
    demos: [{ key: "utils-browser", title: "Copy to clipboard" }],
    api: [
      {
        title: "Functions",
        rows: [
          { name: "copyToClipboard(text, options?)", type: "(text, options?) => Promise<boolean>", description: "Returns false in Node. In the browser it tries the Clipboard API, then a textarea fallback." },
          { name: "onPageFullyLoaded(callback)", type: "(callback) => () => void", description: "Runs after load or immediately when the document is complete. Returns an unsubscribe function." },
          { name: "openUrl(url, options?)", type: "(url?, options?) => Window | null", description: "Validates the URL and protocol, applies noopener and noreferrer, and opens the window." },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Clipboard permissions",
        body: "The Clipboard API can fail without user permission or a secure context. The fallback path handles many cases, but always check the boolean result.",
      },
    ],
    related: ["/utils/runtime-guards", "/install"],
  }),
];

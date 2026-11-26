import { defineDoc } from "../helpers";
import type { DocPage } from "../../types/docs";

export const UI_FORM_PAGES: DocPage[] = [
  defineDoc({
    slug: "ui/switch",
    title: "Switch",
    packageId: "ui",
    group: "Form controls",
    summary:
      "An accessible toggle with sizes, semantic colors, labels, descriptions, and optional thumb icons.",
    environment: "Client and SSR",
    keywords: ["switch", "toggle", "checkbox", "setting", "boolean"],
    exports: ["Switch", "SwitchProps", "SwitchSize", "SwitchColor", "SwitchIcon"],
    what: [
      "`Switch` renders a real checkbox input with `role=\"switch\"` and a styled track and thumb.",
      "Use the controlled `checked` and `onChange` props for settings that need validation or a server update.",
      "The label and description are clickable, so the whole row is an easy target.",
    ],
    when: [
      "You need an immediate on or off setting.",
      "You need a compact boolean row with a helper description.",
      "You need a colored state such as success for enabled or danger for destructive features.",
    ],
    usage: [
      {
        title: "Controlled setting",
        language: "tsx",
        code: `import { Switch } from "@gd3v/ui";

const [enabled, setEnabled] = useState(true);

<Switch
  checked={enabled}
  onChange={setEnabled}
  size="md"
  color="success"
  label="Email notifications"
  description="Receive a weekly digest"
/>`,
      },
    ],
    demos: [{ key: "ui-switch", title: "Sizes, colors, and descriptions" }],
    api: [
      {
        title: "SwitchProps",
        rows: [
          {
            name: "checked",
            type: "boolean",
            defaultValue: "None",
            description: "Controlled state.",
          },
          {
            name: "defaultChecked",
            type: "boolean",
            defaultValue: "false",
            description: "Initial state when uncontrolled.",
          },
          {
            name: "onChange",
            type: "(checked: boolean) => void",
            defaultValue: "None",
            description: "Receives the next state.",
          },
          {
            name: "disabled",
            type: "boolean",
            defaultValue: "false",
            description: "Disables the control and dims it.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            defaultValue: '"sm"',
            description: "Track and thumb size.",
          },
          {
            name: "color",
            type: '"primary" | "success" | "danger" | "warning"',
            defaultValue: '"primary"',
            description: "Active track color.",
          },
          {
            name: "label",
            type: "ReactNode",
            defaultValue: "None",
            description: "Clickable label next to the track.",
          },
          {
            name: "description",
            type: "ReactNode",
            defaultValue: "None",
            description: "Helper text below the label.",
          },
          {
            name: "labelPosition",
            type: '"left" | "right"',
            defaultValue: '"right"',
            description: "Side where the label appears.",
          },
          {
            name: "checkedIcon, uncheckedIcon",
            type: "LucideIcon | ReactNode",
            defaultValue: "Check / X",
            description: "Icons inside the thumb.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Save on change carefully",
        body: "For server-backed settings, debounce or show a pending state. A switch that saves instantly should give feedback when the request fails.",
      },
    ],
    related: ["/ui/input", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "ui/input",
    title: "Input",
    packageId: "ui",
    group: "Form controls",
    summary:
      "A single-line input with labels, descriptions, icons, counters, errors, and native input types.",
    environment: "Client and SSR",
    keywords: ["input", "form", "text field", "email", "password", "counter"],
    exports: ["Input", "InputProps", "InputType"],
    what: [
      "`Input` wraps the native input with a label, description, error message, optional icons, and word or character counters.",
      "`onChange` receives the string value by default. Pass `parseEntireEventOnChange` when you need the full event.",
      "The `type` prop maps `phone` to the native `tel` type and supports text, password, email, number, radio, checkbox, file, and date inputs.",
    ],
    when: [
      "You need a labeled text field with inline validation.",
      "You need a search or filter field with a leading icon.",
      "You need live character counts for a short field.",
    ],
    usage: [
      {
        title: "Email field",
        language: "tsx",
        code: `import { Input } from "@gd3v/ui";
import { Mail } from "lucide-react";

<Input
  id="email"
  type="email"
  label="Work email"
  placeholder="you@company.com"
  leadingIcon={<Mail size={16} strokeWidth={1.8} aria-hidden="true" />}
  required
/>`,
      },
      {
        title: "Controlled with validation",
        language: "tsx",
        code: `const [email, setEmail] = useState("");
const error = email && !email.includes("@") ? "Enter a valid email" : "";

<Input
  label="Email"
  value={email}
  error={error}
  onChange={(value) => setEmail(String(value))}
/>`,
      },
    ],
    demos: [{ key: "ui-input", title: "Icons, counters, and errors" }],
    api: [
      {
        title: "InputProps",
        rows: [
          {
            name: "type",
            type: '"text" | "password" | "email" | "number" | "radio" | "checkbox" | "file" | "date" | "time" | "datetime-local" | "month" | "week" | "url" | "phone" | "tel"',
            defaultValue: '"text"',
            description: "Native input type. `phone` maps to `tel`.",
          },
          {
            name: "label",
            type: "string",
            defaultValue: "None",
            description: "Field label. Pass `id` to link the label and input.",
          },
          {
            name: "description",
            type: "string",
            defaultValue: "None",
            description: "Helper text under the label.",
          },
          {
            name: "value, defaultValue",
            type: "string | number | null",
            defaultValue: "null",
            description: "Controlled value or uncontrolled initial value.",
          },
          {
            name: "onChange",
            type: "(value: string | ChangeEvent) => void",
            defaultValue: "None",
            description: "Receives the string value, or the full event for radio, checkbox, or when `parseEntireEventOnChange` is set.",
          },
          {
            name: "parseEntireEventOnChange",
            type: "boolean",
            defaultValue: "false",
            description: "Forces the full ChangeEvent callback.",
          },
          {
            name: "leadingIcon, trailingIcon",
            type: "ReactNode",
            defaultValue: "None",
            description: "Icons before or after the input. Clicking either calls `onIconClick`.",
          },
          {
            name: "error",
            type: "string",
            defaultValue: '""',
            description: "Validation message shown below the field.",
          },
          {
            name: "reserveErrorSpace",
            type: "boolean",
            defaultValue: "false",
            description: "Keeps error space even when there is no error.",
          },
          {
            name: "showWordCount, showCharCount",
            type: "boolean",
            defaultValue: "false",
            description: "Shows live counters below the field.",
          },
          {
            name: "wordMin, wordMax, charMin, charMax",
            type: "number",
            defaultValue: "None",
            description: "Targets displayed with the counters.",
          },
          {
            name: "trailingLabel",
            type: "ReactNode",
            defaultValue: "None",
            description: "Secondary label aligned to the top right.",
          },
          {
            name: "useBorder",
            type: "boolean",
            defaultValue: "true",
            description: "Draws the field border.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Use one id per field",
        body: "A stable `id` connects the label, description, error, and input. The component generates one only when needed.",
      },
    ],
    related: ["/ui/text-area", "/ui/select", "/hooks/use-record", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "ui/text-area",
    title: "TextArea",
    packageId: "ui",
    group: "Form controls",
    summary:
      "A multi-line field with generated accessible ids, error alerts, counters, and optional auto-resize.",
    environment: "Client and SSR",
    keywords: ["textarea", "multiline", "autoresize", "description", "counter"],
    exports: ["TextArea", "TextAreaProps", "TextAreaResize"],
    what: [
      "`TextArea` links its label, description, and error message with `aria-describedby` automatically.",
      "Set `autoResize` to grow with the content between `minLines` and `maxLines`.",
      "Word and character counters use the same HTML-stripping helpers as the rich text editor.",
    ],
    when: [
      "You need a description, notes, or release summary field.",
      "You need a large field that grows with the user's text.",
      "You need a live character limit with an error state.",
    ],
    usage: [
      {
        title: "Auto-resizing field",
        language: "tsx",
        code: `import { TextArea } from "@gd3v/ui";

<TextArea
  label="Release summary"
  placeholder="What changed in this release?"
  autoResize
  minLines={3}
  maxLines={8}
  showCharCount
  charMax={300}
/>`,
      },
    ],
    demos: [{ key: "ui-text-area", title: "Auto-resize and live counter" }],
    api: [
      {
        title: "TextAreaProps",
        rows: [
          {
            name: "label",
            type: "ReactNode",
            defaultValue: "None",
            description: "Field label. An id is generated when omitted.",
          },
          {
            name: "description",
            type: "ReactNode",
            defaultValue: "None",
            description: "Helper text linked with `aria-describedby`.",
          },
          {
            name: "value, defaultValue",
            type: "string | null",
            defaultValue: "null",
            description: "Controlled or uncontrolled value.",
          },
          {
            name: "onChange",
            type: "(value: string | ChangeEvent) => void",
            defaultValue: "None",
            description: "Receives the string value by default.",
          },
          {
            name: "autoResize",
            type: "boolean",
            defaultValue: "false",
            description: "Grows with content between `minLines` and `maxLines`.",
          },
          {
            name: "minLines, maxLines",
            type: "number",
            defaultValue: "3 / None",
            description: "Visible line bounds when auto-resize is on.",
          },
          {
            name: "resize",
            type: '"none" | "vertical" | "horizontal" | "both"',
            defaultValue: '"none" with auto-resize, otherwise "vertical"',
            description: "Native resize handle.",
          },
          {
            name: "error",
            type: "string",
            defaultValue: '""',
            description: "Validation message. Sets `aria-invalid` and uses `role=\"alert\"`.",
          },
          {
            name: "showWordCount, showCharCount",
            type: "boolean",
            defaultValue: "false",
            description: "Shows counters below the field.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Auto-resize needs a line height",
        body: "The component measures the computed line height. If you override the line height, keep it consistent so `minLines` and `maxLines` stay accurate.",
      },
    ],
    related: ["/ui/input", "/ui/rich-text-editor", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "ui/otp-input",
    title: "OTPInput",
    packageId: "ui",
    group: "Form controls",
    summary:
      "A one-time code field with paste support, SMS autofill, keyboard navigation, masking, and async completion.",
    environment: "Client and SSR",
    keywords: ["otp", "one time password", "verification", "2fa", "code"],
    exports: ["OTPInput", "OTPInputProps", "OTPInputHandle"],
    what: [
      "`OTPInput` renders a grid of cells with `autoComplete=\"one-time-code\"` on the first cell for SMS autofill.",
      "Paste fills all cells at once. Arrow keys, Home, End, and Backspace move and edit the code.",
      "Returning a Promise from `onComplete` disables the cells until it resolves or rejects.",
    ],
    when: [
      "You need a six-digit email or SMS verification code.",
      "You need a masked recovery code field.",
      "You need a code field with a loading state while it verifies.",
    ],
    usage: [
      {
        title: "Six-digit code",
        language: "tsx",
        code: `import { OTPInput } from "@gd3v/ui";

<OTPInput
  label="Verification code"
  length={6}
  onComplete={async (code) => {
    await verifyCode(code);
  }}
/>`,
      },
      {
        title: "Imperative control",
        language: "tsx",
        code: `const ref = useRef<OTPInputHandle>(null);

ref.current?.fill("123456");
ref.current?.clear();
ref.current?.focus();
const value = ref.current?.getValue();`,
      },
    ],
    demos: [{ key: "ui-otp", title: "Six cells, paste, and completion" }],
    api: [
      {
        title: "OTPInputProps",
        rows: [
          {
            name: "length",
            type: "number",
            defaultValue: "6",
            description: "Number of cells.",
          },
          {
            name: "value, defaultValue, onChange",
            type: "string / string / (otp: string) => void",
            defaultValue: '""',
            description: "Controlled or uncontrolled code value.",
          },
          {
            name: "onComplete",
            type: "(otp: string) => void | Promise<unknown>",
            defaultValue: "None",
            description: "Fires when every cell is filled. A Promise locks the cells until settled.",
          },
          {
            name: "numericOnly",
            type: "boolean",
            defaultValue: "true",
            description: "Filters input to digits.",
          },
          {
            name: "mask",
            type: "boolean",
            defaultValue: "false",
            description: "Masks entered characters.",
          },
          {
            name: "autoFocus",
            type: "boolean",
            defaultValue: "true",
            description: "Focuses the first cell on mount.",
          },
          {
            name: "clearOnError",
            type: "boolean",
            defaultValue: "false",
            description: "Clears the cells when `error` becomes truthy.",
          },
          {
            name: "loading, disabled",
            type: "boolean",
            defaultValue: "false",
            description: "Disables every cell.",
          },
          {
            name: "error, label, description, required",
            type: "string / string / string / boolean",
            defaultValue: "None",
            description: "Field chrome and validation.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Use a short onComplete promise",
        body: "Keep the promise scoped to verification. If the request can take long, show a separate progress message after it resolves.",
      },
    ],
    related: ["/ui/input", "/guides/notifications"],
  }),
  defineDoc({
    slug: "ui/search-bar",
    title: "SearchBar",
    packageId: "ui",
    group: "Form controls",
    summary:
      "An accessible search input with a search icon, Enter to submit, and an optional trailing action.",
    environment: "Client and SSR",
    keywords: ["search", "filter", "query", "input", "command"],
    exports: ["SearchBar", "SearchBarProps", "SearchBarIcon"],
    what: [
      "`SearchBar` uses `role=\"search\"` and calls `onChange` as the user types.",
      "`onSearch` fires on Enter, which is useful for submit-only search.",
      "Pass a button or shortcut hint through `action` for a clear or filter control.",
    ],
    when: [
      "You need a page-level search field.",
      "You need a live filter with an Enter action.",
      "You need a compact search field in a toolbar.",
    ],
    usage: [
      {
        title: "Live filter",
        language: "tsx",
        code: `import { SearchBar } from "@gd3v/ui";

<SearchBar
  placeholder="Search components"
  onChange={(value) => setFilter(value)}
  onSearch={(value) => submitSearch(value)}
/>`,
      },
    ],
    demos: [{ key: "ui-search-bar", title: "Live filtering and Enter submit" }],
    api: [
      {
        title: "SearchBarProps",
        rows: [
          {
            name: "value, defaultValue",
            type: "string | null",
            defaultValue: "null",
            description: "Controlled or uncontrolled search text.",
          },
          {
            name: "onChange",
            type: "(value: string) => void",
            defaultValue: "None",
            description: "Fires as the text changes.",
          },
          {
            name: "onSearch",
            type: "(value: string) => void",
            defaultValue: "None",
            description: "Fires on Enter.",
          },
          {
            name: "icon",
            type: "ReactNode | LucideIcon",
            defaultValue: "Search icon",
            description: "Leading or trailing icon. Pass null to hide it.",
          },
          {
            name: "iconPosition",
            type: '"start" | "end"',
            defaultValue: '"start"',
            description: "Icon side.",
          },
          {
            name: "action",
            type: "ReactNode",
            defaultValue: "None",
            description: "Trailing element such as a clear button or shortcut hint.",
          },
          {
            name: "placeholder",
            type: "string",
            defaultValue: '"Search..."',
            description: "Placeholder text.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Announce result counts",
        body: "When results update live, place a polite live region near the list so screen reader users know the count changed.",
      },
    ],
    related: ["/hooks/use-search", "/hooks/use-debounced-value", "/guides/data-explorer"],
  }),
  defineDoc({
    slug: "ui/select",
    title: "Select",
    packageId: "ui",
    group: "Form controls",
    summary:
      "A custom ARIA listbox with keyboard navigation, typeahead, a hidden form input, and custom trigger or option rendering.",
    environment: "Client and SSR",
    keywords: ["select", "listbox", "dropdown", "form", "option"],
    exports: ["Select", "SelectProps", "SelectOption"],
    what: [
      "`Select` is a controlled listbox. Pass `value`, `options`, and `onChange`.",
      "Arrow keys, Home, End, Enter, Space, Escape, and typeahead all work. The trigger exposes the selected label.",
      "Pass `name` to render a hidden input for native form submission.",
    ],
    when: [
      "You need a styled select with rich option rows.",
      "You need a form select that still submits with native forms.",
      "You need to control the trigger layout for avatars or status marks.",
    ],
    usage: [
      {
        title: "Role picker",
        language: "tsx",
        code: `import { Select } from "@gd3v/ui";

const [role, setRole] = useState("editor");

<Select
  label="Role"
  value={role}
  onChange={(option) => setRole(option.value)}
  options={[
    { value: "admin", label: "Administrator" },
    { value: "editor", label: "Editor" },
    { value: "viewer", label: "Viewer", disabled: true },
  ]}
/>`,
      },
    ],
    demos: [{ key: "ui-select", title: "Keyboard selection and disabled options" }],
    api: [
      {
        title: "SelectProps",
        rows: [
          {
            name: "value",
            type: "string | null | undefined",
            required: true,
            description: "Selected option value.",
          },
          {
            name: "onChange",
            type: "(option: SelectOption) => void",
            required: true,
            description: "Receives the full selected option.",
          },
          {
            name: "options",
            type: "SelectOption[]",
            required: true,
            description: "Items with `value`, `label`, optional `disabled`, and optional `meta`.",
          },
          {
            name: "placeholder",
            type: "string",
            defaultValue: '"Select..."',
            description: "Text when no option matches.",
          },
          {
            name: "disabled",
            type: "boolean",
            defaultValue: "false",
            description: "Disables open and keyboard navigation.",
          },
          {
            name: "name, required",
            type: "string / boolean",
            defaultValue: "None / false",
            description: "Hidden form input name and required flag.",
          },
          {
            name: "label, description, error, trailingLabel",
            type: "string / ReactNode",
            defaultValue: "None",
            description: "Field chrome.",
          },
          {
            name: "renderTrigger, renderOption",
            type: "render functions",
            defaultValue: "Default UI",
            description: "Customize the trigger or option rows.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Keep option labels short",
        body: "The trigger has limited width. Put extra detail in `meta` and render it only in the option row if needed.",
      },
    ],
    related: ["/ui/dropdown", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "ui/dropdown",
    title: "Dropdown",
    packageId: "ui",
    group: "Form controls",
    summary:
      "A portal menu with collision handling, click rules, nested menu awareness, and automatic mobile bottom sheets.",
    environment: "Browser only",
    keywords: ["dropdown", "menu", "popover", "actions", "portal", "sheet"],
    exports: ["Dropdown", "DropdownProps", "DropdownHandle", "DropdownDirection", "DropdownCloseOn"],
    what: [
      "`Dropdown` anchors a portal menu to a trigger. The trigger can be a node or a render function with the open state.",
      "The menu flips when it would leave the viewport. Clicking any child with the `.close` class closes it.",
      "On screens below 768px, a direct child with the `.sheet` class becomes a bottom sheet with scroll lock.",
    ],
    when: [
      "You need a compact action menu.",
      "You need a rich filter panel or form inside a popover.",
      "You need a menu that becomes a mobile bottom sheet.",
    ],
    usage: [
      {
        title: "Action menu",
        language: "tsx",
        code: `import { Button, Dropdown, Pressable } from "@gd3v/ui";

<Dropdown
  direction="bottom-end"
  actioner={({ isOpen }) => (
    <Button variant="outline">{isOpen ? "Close" : "Actions"}</Button>
  )}
  menuClass="min-w-44 rounded-lg border border-border bg-surface p-1"
>
  <Pressable className="px-3 py-2 text-sm" onClick={editProject}>
    Edit project
  </Pressable>
  <Pressable className="close px-3 py-2 text-sm text-rose-600">
    Delete project
  </Pressable>
</Dropdown>`,
      },
      {
        title: "Imperative handle",
        language: "tsx",
        code: `const ref = useRef<DropdownHandle>(null);

ref.current?.open();
ref.current?.close();
ref.current?.toggle();`,
      },
    ],
    demos: [{ key: "ui-dropdown", title: "Menu placement and mobile sheet behavior" }],
    api: [
      {
        title: "DropdownProps",
        rows: [
          {
            name: "actioner",
            type: "ReactNode | ((state: { isOpen: boolean }) => ReactNode)",
            required: true,
            description: "Trigger node or render function.",
          },
          {
            name: "children",
            type: "ReactNode",
            defaultValue: "None",
            description: "Menu content. `.close` children close the menu. A `.sheet` child becomes a bottom sheet on mobile.",
          },
          {
            name: "direction",
            type: "DropdownDirection",
            defaultValue: '"bottom"',
            description: "Preferred placement with collision flipping.",
          },
          {
            name: "closeOn",
            type: '"both" | "outside" | "inside" | "none"',
            defaultValue: '"both"',
            description: "Click behavior for inside and outside clicks.",
          },
          {
            name: "disabled",
            type: "boolean",
            defaultValue: "false",
            description: "Prevents opening.",
          },
          {
            name: "onShown, onHide",
            type: "() => void",
            defaultValue: "None",
            description: "Open and close callbacks.",
          },
          {
            name: "keepOpenRef",
            type: "RefObject<HTMLElement | null>",
            defaultValue: "None",
            description: "Clicks inside this element do not count as outside clicks.",
          },
          {
            name: "wrapperClass, actionerClass, menuClass",
            type: "string",
            defaultValue: '""',
            description: "Styling hooks for the wrapper, trigger, and portal menu.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Use Pressable for menu rows",
        body: "Pressable gives each row a full-width hit area and a pending state, which keeps menus consistent.",
      },
      {
        tone: "note",
        title: "Mobile sheets need a direct child",
        body: "The `.sheet` class is read from a direct child of `children`. Wrap the sheet content in one direct container.",
      },
      {
        tone: "note",
        title: "Next.js client component",
        body: "Dropdown uses a portal and outside-click listeners. In Next.js App Router, render it from a `\"use client\"` file and keep the menu content serializable only if it crosses the server boundary.",
      },
    ],
    related: ["/ui/pressable", "/ui/select", "/guides/overlays", "/guides/nextjs-and-server"],
  }),
];

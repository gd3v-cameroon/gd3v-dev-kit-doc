import { defineDoc } from "../helpers";
import type { DocPage } from "../../types/docs";

export const UI_ACTION_PAGES: DocPage[] = [
  defineDoc({
    slug: "ui/button",
    title: "Button",
    packageId: "ui",
    group: "Actions and controls",
    summary:
      "A button with seven variants, three sizes, loading state, icons, and optional magnetic pointer tracking.",
    environment: "Client and SSR",
    keywords: ["button", "variant", "loading", "magnetic", "action"],
    exports: ["Button", "ButtonProps", "ButtonVariant", "ButtonSize"],
    what: [
      "Use `Button` for primary actions, form submits, destructive actions, and compact toolbars.",
      "Magnetic tracking is enabled by default on mouse pointers. It turns off for touch, when the button is disabled or loading, and when the user asks for reduced motion.",
      "The `label` prop takes precedence over `children`, so you can use the same component for icon-only and text buttons.",
    ],
    when: [
      "You need a solid primary action or a quiet secondary action.",
      "You need a built-in spinner and disabled state while a request runs.",
      "You need icons before or after the label.",
    ],
    usage: [
      {
        title: "Common variants",
        language: "tsx",
        code: `import { Button } from "@gd3v/ui";
import { ArrowRight, Plus } from "lucide-react";

export function ReleaseActions() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button icon={<Plus size={16} />}>Create project</Button>
      <Button variant="outline" trailingIcon={<ArrowRight size={14} />}>
        Continue
      </Button>
      <Button variant="danger" loading>
        Deleting
      </Button>
      <Button roundedFull magnetic={false} label="Static pill" />
    </div>
  );
}`,
      },
      {
        title: "Form submit with loading state",
        language: "tsx",
        code: `const [saving, setSaving] = useState(false);

async function onSubmit() {
  setSaving(true);
  await saveProject();
  setSaving(false);
}

<Button type="submit" loading={saving}>
  Save changes
</Button>`,
      },
    ],
    demos: [{ key: "ui-button", title: "Variants, sizes, and loading state" }],
    api: [
      {
        title: "ButtonProps",
        subtitle: "Extends ButtonHTMLAttributes<HTMLButtonElement>.",
        rows: [
          {
            name: "variant",
            type: '"primary" | "secondary" | "outline" | "ghost" | "danger" | "inverse" | "inverseOutline"',
            defaultValue: '"primary"',
            description: "Visual style.",
          },
          {
            name: "size",
            type: '"sm" | "md" | "lg"',
            defaultValue: '"md"',
            description: "Height and padding scale. Small is 32px, medium is 40px, large is 48px.",
          },
          {
            name: "loading",
            type: "boolean",
            defaultValue: "false",
            description: "Disables the button, sets `aria-busy`, shows a loader, and hides the trailing icon.",
          },
          {
            name: "icon",
            type: "ReactNode",
            defaultValue: "None",
            description: "Leading icon rendered before the label.",
          },
          {
            name: "trailingIcon",
            type: "ReactNode",
            defaultValue: "None",
            description: "Trailing icon rendered after the label. It moves slightly on hover.",
          },
          {
            name: "label",
            type: "string | null",
            defaultValue: "None",
            description: "Text label. Takes precedence over `children`.",
          },
          {
            name: "roundedFull",
            type: "boolean",
            defaultValue: "false",
            description: "Uses full pill rounding instead of the component radius.",
          },
          {
            name: "magnetic",
            type: "boolean",
            defaultValue: "true",
            description: "Enables subtle pointer tracking on desktop mouse hover.",
          },
          {
            name: "magneticStrength",
            type: "number",
            defaultValue: "Depends on variant",
            description: "Maximum pixel offset. Primary and danger use 10, outline uses 2.5, ghost uses 1.5.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Use `type=\"button\"` inside forms",
        body: "Native buttons submit forms by default. Set `type=\"button\"` on toolbar or dialog buttons that are not meant to submit.",
      },
      {
        tone: "note",
        title: "Ref and reduced motion",
        body: "The component forwards its ref to the native button. Magnetic movement is skipped when the user prefers reduced motion.",
      },
    ],
    related: ["/ui/pressable", "/ui/square", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "ui/loader",
    title: "Loader",
    packageId: "ui",
    group: "Actions and controls",
    summary:
      "A small conic-gradient ring spinner with semantic colors, size and ring width controls, and an optional glow.",
    environment: "Client and SSR",
    keywords: ["spinner", "loading", "progress", "indicator"],
    exports: ["Loader", "LoaderProps", "LoaderColor"],
    what: [
      "Use `Loader` when content is loading but you do not have a progress value.",
      "The spinner exposes `role=\"status\"` and a screen reader label of `Loading...`.",
      "Size and ring width are CSS strings, so you can match the spinner to a button, table, or full page.",
    ],
    when: [
      "A request is in flight and the layout can stay in place.",
      "A button needs a small inline spinner.",
      "A route or panel needs a centered loading state.",
    ],
    usage: [
      {
        title: "Inline and centered",
        language: "tsx",
        code: `import { Loader } from "@gd3v/ui";

<div className="flex items-center gap-3">
  <Loader size="1.75rem" />
  <span className="text-body text-text-secondary">Loading projects</span>
</div>

<Loader color="success" size="2.5rem" ringWidth="4px" />`,
      },
    ],
    demos: [{ key: "ui-loader", title: "Colors, sizes, and ring width" }],
    api: [
      {
        title: "LoaderProps",
        rows: [
          {
            name: "color",
            type: '"primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark"',
            defaultValue: '"primary"',
            description: "Spinner accent color.",
          },
          {
            name: "size",
            type: "string",
            defaultValue: '"2rem"',
            description: "Width and height of the spinner ring.",
          },
          {
            name: "ringWidth",
            type: "string",
            defaultValue: '"3px"',
            description: "Thickness of the spinner ring.",
          },
          {
            name: "glow",
            type: "boolean",
            defaultValue: "false",
            description: "Adds a soft pulsing halo behind the spinner.",
          },
          {
            name: "effect",
            type: "string",
            defaultValue: '""',
            description: "Extra classes applied to the spinning element.",
          },
          {
            name: "className, style, spinnerStyle",
            type: "string / CSSProperties",
            defaultValue: "None",
            description: "Styling for the outer container and inner spinner.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Reserve the space",
        body: "Render a loader inside a fixed-height container or replace content with the same dimensions to avoid layout shift when loading ends.",
      },
    ],
    related: ["/ui/button", "/ui/tableau"],
  }),
  defineDoc({
    slug: "ui/pressable",
    title: "Pressable",
    packageId: "ui",
    group: "Actions and controls",
    summary:
      "A full-width accessible row button for menus, list actions, and drawer rows, with a trailing loading spinner.",
    environment: "Client and SSR",
    keywords: ["menu item", "row action", "pressable", "list", "button"],
    exports: ["Pressable", "PressableProps"],
    what: [
      "`Pressable` renders a native `<button>` with a full-width flex row. It is built for menus, settings rows, and drawer actions.",
      "Pass layout classes through `className` for the inner row and `wrapperClassName` for the button element.",
      "When `loading` is true, the row is disabled and a one-rem loader appears on the right.",
    ],
    when: [
      "You need a list of menu actions with icons and labels.",
      "You need an action row with a pending state.",
      "You need a full-width clickable row inside a card or drawer.",
    ],
    usage: [
      {
        title: "Menu row",
        language: "tsx",
        code: `import { Pressable } from "@gd3v/ui";
import { Settings } from "lucide-react";

<Pressable className="gap-3 px-3 py-2" onClick={() => openSettings()}>
  <Settings size={16} strokeWidth={1.8} aria-hidden="true" />
  <span>Workspace settings</span>
</Pressable>`,
      },
      {
        title: "Pending row",
        language: "tsx",
        code: `<Pressable loading className="justify-between px-3 py-2">
  <span>Syncing workspace</span>
</Pressable>`,
      },
    ],
    demos: [{ key: "ui-pressable", title: "Rows and pending state" }],
    api: [
      {
        title: "PressableProps",
        subtitle: "Extends button attributes except className.",
        rows: [
          {
            name: "children",
            type: "ReactNode",
            defaultValue: "None",
            description: "Row content inside the inner flex container.",
          },
          {
            name: "className",
            type: "string",
            defaultValue: "None",
            description: "Classes for the inner flex row.",
          },
          {
            name: "wrapperClassName",
            type: "string",
            defaultValue: "None",
            description: "Classes for the root button element.",
          },
          {
            name: "loading",
            type: "boolean",
            defaultValue: "false",
            description: "Disables the row, sets `aria-busy`, and shows a trailing loader.",
          },
          {
            name: "type",
            type: '"button" | "submit" | "reset"',
            defaultValue: '"button"',
            description: "Native button type.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Use Square for icon-only actions",
        body: "Pressable is a full row. For compact icon buttons inside rows, use `Square` so nested clicks do not trigger the row action.",
      },
    ],
    related: ["/ui/square", "/ui/dropdown", "/guides/overlays"],
  }),
  defineDoc({
    slug: "ui/square",
    title: "Square",
    packageId: "ui",
    group: "Actions and controls",
    summary:
      "A fixed-size icon button or static icon container. By default it isolates clicks from a parent card or row.",
    environment: "Client and SSR",
    keywords: ["icon button", "square", "action", "row menu"],
    exports: ["Square", "SquareProps"],
    what: [
      "`Square` renders a button with equal width and height. Set `pressable={false}` to render a div instead.",
      "It stops propagation by default before calling `onPress`, which keeps a nested action from opening the surrounding card or row.",
      "Use it for row actions, close buttons, toolbar icons, and compact status tiles.",
    ],
    when: [
      "You need an icon-only action with a predictable square hit area.",
      "You need a nested action inside a clickable card or table row.",
      "You need a static square icon container.",
    ],
    usage: [
      {
        title: "Row action",
        language: "tsx",
        code: `import { Square } from "@gd3v/ui";
import { MoreHorizontal } from "lucide-react";

<Square aria-label="Row actions" onPress={() => openRowMenu()}>
  <MoreHorizontal size={16} strokeWidth={1.8} aria-hidden="true" />
</Square>`,
      },
    ],
    demos: [{ key: "ui-square", title: "Nested action inside a clickable row" }],
    api: [
      {
        title: "SquareProps",
        subtitle: "Extends button attributes except className.",
        rows: [
          {
            name: "size",
            type: "number | string",
            defaultValue: '"2.1rem"',
            description: "Equal width and height. Numbers are treated as pixels.",
          },
          {
            name: "pressable",
            type: "boolean",
            defaultValue: "true",
            description: "Renders a button when true, or a div when false.",
          },
          {
            name: "hoverEffect",
            type: "boolean",
            defaultValue: "true",
            description: "Adds a subtle hover background when pressable.",
          },
          {
            name: "propagateClick",
            type: "boolean",
            defaultValue: "false",
            description: "Allows clicks to bubble. By default the component prevents default and stops propagation.",
          },
          {
            name: "onPress",
            type: "(event: MouseEvent<HTMLElement>) => void",
            defaultValue: "None",
            description: "Press callback.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Accessible name required",
        body: "An icon-only button needs a name. Pass `aria-label` or an `sr-only` label with meaningful text.",
      },
    ],
    related: ["/ui/pressable", "/ui/badge", "/ui/dropdown"],
  }),
];

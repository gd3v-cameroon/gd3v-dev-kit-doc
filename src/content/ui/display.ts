import { defineDoc } from "../helpers";
import type { DocPage } from "../../types/docs";

export const UI_DISPLAY_PAGES: DocPage[] = [
  defineDoc({
    slug: "ui/badge",
    title: "Badge",
    packageId: "ui",
    group: "Display and identity",
    summary:
      "A count pill or status dot anchored to the top-right corner of an icon, avatar, or other child.",
    environment: "Client and SSR",
    keywords: ["badge", "notification", "count", "dot", "unread"],
    exports: ["Badge", "BadgeProps"],
    what: [
      "Wrap any inline element in `Badge` to show unread counts or a presence dot.",
      "Counts above `max` become `99+` by default. A count of zero is hidden unless you set `showZero`.",
      "Pass `visuallyHidden` to give screen readers a full sentence such as `5 unread notifications`.",
    ],
    when: [
      "You need an unread count on a bell or inbox icon.",
      "You need a compact status dot on an avatar.",
      "You need an overflow label such as `99+`.",
    ],
    usage: [
      {
        title: "Count on an icon",
        language: "tsx",
        code: `import { Badge, Square } from "@gd3v/ui";
import { Bell } from "lucide-react";

<Badge count={128} max={99} visuallyHidden="128 unread alerts">
  <Square aria-label="Notifications">
    <Bell size={18} strokeWidth={1.8} aria-hidden="true" />
  </Square>
</Badge>`,
      },
      {
        title: "Status dot",
        language: "tsx",
        code: `<Badge dot>
  <Profile name="Ada Lovelace" />
</Badge>`,
      },
    ],
    demos: [{ key: "ui-badge", title: "Counts, max overflow, and dot" }],
    api: [
      {
        title: "BadgeProps",
        rows: [
          {
            name: "children",
            type: "ReactNode",
            defaultValue: "None",
            description: "Element the badge anchors to.",
          },
          {
            name: "count",
            type: "number",
            defaultValue: "0",
            description: "Numeric count. Hidden when it is zero unless `showZero` or `dot` is set.",
          },
          {
            name: "max",
            type: "number",
            defaultValue: "99",
            description: "Maximum count before the label becomes `${max}+`.",
          },
          {
            name: "dot",
            type: "boolean",
            defaultValue: "false",
            description: "Renders a compact dot instead of a number. The dot is `aria-hidden`.",
          },
          {
            name: "showZero",
            type: "boolean",
            defaultValue: "false",
            description: "Shows `0` when the count is zero.",
          },
          {
            name: "visuallyHidden",
            type: "ReactNode",
            defaultValue: "None",
            description: "Screen reader text. The visible count becomes `aria-hidden` when this is set.",
          },
          {
            name: "badgeClassName",
            type: "string",
            defaultValue: "None",
            description: "Custom classes for the pill or dot.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Write the accessible label as a sentence",
        body: "`visuallyHidden` should explain the number, for example `5 unread alerts`, not just repeat the digit.",
      },
    ],
    related: ["/ui/profile", "/ui/square", "/guides/notifications"],
  }),
  defineDoc({
    slug: "ui/profile",
    title: "Profile",
    packageId: "ui",
    group: "Display and identity",
    summary:
      "A circular or custom-radius avatar with an image fallback, deterministic initials color, and an optional online dot.",
    environment: "Client and SSR",
    keywords: ["avatar", "profile", "initials", "online", "user"],
    exports: ["Profile", "ProfileProps"],
    what: [
      "When `src` is missing or empty, `Profile` renders initials from `name` and a color derived from a seed.",
      "The initials color is deterministic, so the same person keeps the same background between renders.",
      "The online dot includes screen reader text through `onlineLabel`.",
    ],
    when: [
      "You need a user avatar with a safe fallback.",
      "You need a compact presence indicator.",
      "You need a square or rounded avatar for teams, bots, or projects.",
    ],
    usage: [
      {
        title: "Image and initials",
        language: "tsx",
        code: `import { Profile } from "@gd3v/ui";

<div className="flex items-center gap-3">
  <Profile src="/avatars/grace.jpg" name="Grace Hopper" size={44} online />
  <Profile name="Ada Lovelace" size={44} radius={10} />
</div>`,
      },
    ],
    demos: [{ key: "ui-profile", title: "Initials, image fallback, radius, and presence" }],
    api: [
      {
        title: "ProfileProps",
        rows: [
          {
            name: "src",
            type: "string | null",
            defaultValue: "None",
            description: "Image URL. Falls back to initials when empty.",
          },
          {
            name: "name",
            type: "string",
            defaultValue: '""',
            description: "Name used for the alt text, accessible label, and initials.",
          },
          {
            name: "size",
            type: "number | string",
            defaultValue: '"40px"',
            description: "Width and height. Numbers are treated as pixels.",
          },
          {
            name: "radius",
            type: "number | string",
            defaultValue: '"9999px"',
            description: "Border radius. Numbers are treated as pixels.",
          },
          {
            name: "color",
            type: "string",
            defaultValue: "Generated from colorSeed",
            description: "Explicit background color for initials.",
          },
          {
            name: "colorSeed",
            type: "string",
            defaultValue: "src or name or profile",
            description: "Seed used to pick a deterministic palette color.",
          },
          {
            name: "textColor",
            type: "string",
            defaultValue: "Automatic contrast",
            description: "Initials text color. The component chooses black or white based on luminance.",
          },
          {
            name: "noBackground",
            type: "boolean",
            defaultValue: "false",
            description: "Removes the colored initials background.",
          },
          {
            name: "online",
            type: "boolean",
            defaultValue: "false",
            description: "Shows a green presence dot.",
          },
          {
            name: "onlineLabel",
            type: "string",
            defaultValue: '"Online"',
            description: "Screen reader text for the presence dot.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Use a real name for initials",
        body: "The component takes up to two characters from `name`. Provide the full name so the alt text and tooltip remain useful.",
      },
    ],
    related: ["/ui/avatar-stack", "/ui/badge", "/ui/tableau"],
  }),
  defineDoc({
    slug: "ui/avatar-stack",
    title: "AvatarStack",
    packageId: "ui",
    group: "Display and identity",
    summary:
      "An overlapping row of profiles with hover tooltips and a plus-N overflow pill for larger groups.",
    environment: "Client and SSR",
    keywords: ["avatar group", "team", "members", "stack", "overflow"],
    exports: ["AvatarStack", "AvatarStackProps", "AvatarItem"],
    what: [
      "Pass an array of avatar items and a `maxCount`. Extra avatars collapse into a `+N` pill.",
      "Each avatar is wrapped in a `Tooltip` by default. Turn this off with `showTooltips={false}` when the stack is decorative.",
      "`onMoreClick` turns the overflow pill into a button and receives the full avatar list.",
    ],
    when: [
      "You need to show workspace members in a table or card header.",
      "You need an assignee list with an overflow count.",
      "You need a compact team preview with names on hover.",
    ],
    usage: [
      {
        title: "Team preview",
        language: "tsx",
        code: `import { AvatarStack } from "@gd3v/ui";

<AvatarStack
  maxCount={3}
  avatars={[
    { name: "Ada Lovelace" },
    { name: "Grace Hopper" },
    { name: "Alan Turing" },
    { name: "Margaret Hamilton" },
  ]}
  onMoreClick={(all) => openMemberList(all)}
/>`,
      },
    ],
    demos: [{ key: "ui-avatar-stack", title: "Tooltips and overflow count" }],
    api: [
      {
        title: "AvatarStackProps",
        rows: [
          {
            name: "avatars",
            type: "AvatarItem[]",
            defaultValue: "[]",
            description: "Items with `name`, `src`, `alt`, and `color`.",
          },
          {
            name: "size",
            type: "number | string",
            defaultValue: '"40px"',
            description: "Size passed to each profile and the overflow pill.",
          },
          {
            name: "maxCount",
            type: "number",
            defaultValue: "Show all",
            description: "Maximum visible avatars before the overflow pill.",
          },
          {
            name: "overlap",
            type: "number | string",
            defaultValue: '"0.5rem"',
            description: "Horizontal overlap between avatars.",
          },
          {
            name: "onMoreClick",
            type: "(avatars: AvatarItem[]) => void",
            defaultValue: "None",
            description: "Makes the overflow pill interactive.",
          },
          {
            name: "showTooltips",
            type: "boolean",
            defaultValue: "true",
            description: "Wraps each avatar in a tooltip with its name.",
          },
          {
            name: "tooltipPlacement",
            type: "TooltipPlacement",
            defaultValue: '"bottom"',
            description: "Placement for each name tooltip.",
          },
          {
            name: "emptyContent",
            type: "ReactNode",
            defaultValue: "0",
            description: "Content shown when the avatar list is empty.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "tip",
        title: "Keep tooltips for names",
        body: "Initials alone are hard to identify. Keep tooltips on for small teams, or provide a visible member list.",
      },
    ],
    related: ["/ui/profile", "/ui/tooltip", "/ui/tableau"],
  }),
  defineDoc({
    slug: "ui/accordion",
    title: "Accordion",
    packageId: "ui",
    group: "Layout and disclosure",
    summary:
      "An accessible disclosure panel with controlled or uncontrolled state, a height transition, and plain or card styling.",
    environment: "Client and SSR",
    keywords: ["accordion", "disclosure", "collapse", "faq", "details"],
    exports: ["Accordion", "AccordionProps", "AccordionVariant", "AccordionIcon"],
    what: [
      "Use `Accordion` to hide secondary content behind a clear header.",
      "The collapsed panel is inert, so interactive controls inside it cannot be tabbed when closed.",
      "Use `open` for controlled state or `defaultOpen` for a simple uncontrolled panel.",
    ],
    when: [
      "You need progressive disclosure in a settings page or FAQ.",
      "You need a compact filter or advanced options panel.",
      "You need a card-like disclosure with a border and surface.",
    ],
    usage: [
      {
        title: "Uncontrolled card",
        language: "tsx",
        code: `import { Accordion } from "@gd3v/ui";

<Accordion header="Billing and invoices" variant="card" defaultOpen>
  <p className="text-body text-text-secondary">
    Manage payment methods and download monthly PDF invoices.
  </p>
</Accordion>`,
      },
      {
        title: "Controlled",
        language: "tsx",
        code: `const [open, setOpen] = useState(false);

<Accordion header="Advanced options" open={open} onOpenChange={setOpen}>
  <AdvancedSettings />
</Accordion>`,
      },
    ],
    demos: [{ key: "ui-accordion", title: "Plain and card variants" }],
    api: [
      {
        title: "AccordionProps",
        rows: [
          {
            name: "header",
            type: "ReactNode",
            required: true,
            description: "Content inside the toggle button.",
          },
          {
            name: "open",
            type: "boolean",
            defaultValue: "None",
            description: "Controlled open state.",
          },
          {
            name: "defaultOpen",
            type: "boolean",
            defaultValue: "false",
            description: "Initial open state when uncontrolled.",
          },
          {
            name: "onOpenChange",
            type: "(open: boolean) => void",
            defaultValue: "None",
            description: "Called with the next state when the header is toggled.",
          },
          {
            name: "disabled",
            type: "boolean",
            defaultValue: "false",
            description: "Disables the header.",
          },
          {
            name: "icon",
            type: "ReactNode | LucideIcon | null",
            defaultValue: "ChevronDown",
            description: "Toggle icon. Pass `null` to omit it.",
          },
          {
            name: "iconPosition",
            type: '"start" | "end"',
            defaultValue: '"end"',
            description: "Icon side.",
          },
          {
            name: "iconRotation",
            type: "number",
            defaultValue: "180",
            description: "Degrees the icon rotates when open.",
          },
          {
            name: "variant",
            type: '"plain" | "card"',
            defaultValue: '"plain"',
            description: "Borderless disclosure or a bordered surface.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Collapsed content is inert",
        body: "Do not rely on collapsed form fields being submitted. Keep required inputs outside the panel or mount them when the panel opens.",
      },
    ],
    related: ["/ui/stack", "/ui/input", "/guides/settings-form"],
  }),
  defineDoc({
    slug: "ui/stack",
    title: "Stack",
    packageId: "ui",
    group: "Layout and disclosure",
    summary:
      "A flexible flex and grid container with stacked card decks, item limits, and floating badges.",
    environment: "Client and SSR",
    keywords: ["layout", "flex", "stack", "overlap", "card deck", "badge"],
    exports: ["Stack", "StackItem", "StackProps", "StackItemProps", "StackOverlapConfig"],
    what: [
      "`Stack` covers the common flex layouts, so you do not need a new wrapper for every row or column.",
      "Set `overlap` to layer items as a card deck. The `stack` mode uses a 1 by 1 grid with transforms. The `flow` mode uses negative flex margins.",
      "`maxVisible` caps rendered children. `badge` places one or more floating labels on the stack.",
    ],
    when: [
      "You need a simple flex row or column with gap, alignment, and wrapping.",
      "You need an overlapping deck for stacked cards or previews.",
      "You need a floating badge on a container.",
    ],
    usage: [
      {
        title: "Flex row",
        language: "tsx",
        code: `import { Stack } from "@gd3v/ui";

<Stack direction="row" gap={12} align="center">
  <Stack.Item grow={1}>Left content</Stack.Item>
  <Stack.Item shrink={0}>Right action</Stack.Item>
</Stack>`,
      },
      {
        title: "Overlapping deck",
        language: "tsx",
        code: `<Stack
  gap={8}
  overlap={{
    enabled: true,
    mode: "stack",
    axis: "y",
    offset: 12,
    scaleStep: 0.04,
    fitContent: true,
  }}
>
  <ReleaseCard title="Production" />
  <ReleaseCard title="Staging" />
  <ReleaseCard title="Canary" />
</Stack>`,
      },
    ],
    demos: [{ key: "ui-stack", title: "Flex layout and overlapping cards" }],
    api: [
      {
        title: "StackProps",
        rows: [
          {
            name: "direction",
            type: '"row" | "column" | "row-reverse" | "column-reverse"',
            defaultValue: '"column"',
            description: "Flex direction when overlap is off.",
          },
          {
            name: "gap",
            type: "string | number",
            defaultValue: '"0px"',
            description: "Gap between children.",
          },
          {
            name: "align",
            type: '"start" | "center" | "end" | "stretch" | "baseline"',
            defaultValue: '"stretch"',
            description: "Maps to `align-items`.",
          },
          {
            name: "justify",
            type: '"start" | "center" | "end" | "between" | "around" | "evenly"',
            defaultValue: '"start"',
            description: "Maps to `justify-content`.",
          },
          {
            name: "wrap",
            type: '"nowrap" | "wrap" | "wrap-reverse"',
            defaultValue: '"nowrap"',
            description: "Maps to `flex-wrap`.",
          },
          {
            name: "overlap",
            type: "StackOverlapConfig",
            defaultValue: "None",
            description: "Enables card-deck stacking.",
          },
          {
            name: "maxVisible",
            type: "number",
            defaultValue: "None",
            description: "Limits rendered direct children.",
          },
          {
            name: "badge",
            type: "StackBadgeInput | StackBadgeInput[]",
            defaultValue: "None",
            description: "Floating badge content or config objects.",
          },
          {
            name: "badgePosition",
            type: "StackBadgePosition",
            defaultValue: '"bottom-right"',
            description: "Default anchor for badges without their own position.",
          },
          {
            name: "scrollable",
            type: "boolean",
            defaultValue: "false",
            description: "Sets overflow to auto when no other overflow is set.",
          },
          {
            name: "as",
            type: "ElementType",
            defaultValue: '"div"',
            description: "Custom element or component. Adds keyboard activation when `onClick` is set.",
          },
        ],
      },
      {
        title: "StackOverlapConfig",
        rows: [
          {
            name: "enabled",
            type: "boolean",
            defaultValue: "false",
            description: "Turns on overlap.",
          },
          {
            name: "mode",
            type: '"stack" | "flow"',
            defaultValue: '"stack"',
            description: "Grid transforms or negative flex margins.",
          },
          {
            name: "axis",
            type: '"x" | "y"',
            defaultValue: '"y"',
            description: "Offset direction.",
          },
          {
            name: "offset",
            type: "number",
            defaultValue: "10 for stack, -20 for flow",
            description: "Pixels of offset per step.",
          },
          {
            name: "scaleStep, rotateStep, opacityStep",
            type: "number",
            defaultValue: "0",
            description: "Per-step transform and opacity changes.",
          },
          {
            name: "fitContent",
            type: "boolean",
            defaultValue: "false",
            description: "Uses a ResizeObserver to fit transformed children.",
          },
          {
            name: "order",
            type: '"front-to-back" | "back-to-front"',
            defaultValue: '"front-to-back"',
            description: "Z-index order.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "note",
        title: "Overlap needs enough space",
        body: "The stacked mode uses transforms, so the container may need `fitContent` or explicit dimensions to avoid clipping.",
      },
    ],
    related: ["/ui/accordion", "/guides/overlays"],
  }),
  defineDoc({
    slug: "ui/tooltip",
    title: "Tooltip",
    packageId: "ui",
    group: "Feedback and overlays",
    summary:
      "A portal tooltip with viewport collision handling, hover, focus, and click triggers, and keyboard dismissal.",
    environment: "Client and SSR",
    keywords: ["tooltip", "portal", "hint", "hover", "aria-describedby"],
    exports: ["Tooltip", "TooltipProps", "TooltipPlacement", "TooltipSide", "TooltipTrigger"],
    what: [
      "The tooltip renders in a portal and flips its placement when it would leave the viewport.",
      "It opens on hover and focus by default, which keeps the hint available to keyboard users.",
      "Set `interactive` when the tooltip contains a link or button that the pointer needs to reach.",
    ],
    when: [
      "You need a short hint for an icon button.",
      "You need a label for a truncated table cell.",
      "You need a small interactive popover with focus support.",
    ],
    usage: [
      {
        title: "Icon hint",
        language: "tsx",
        code: `import { Button, Tooltip } from "@gd3v/ui";

<Tooltip content="Deletes this workspace permanently" placement="bottom">
  <Button variant="danger" size="sm">
    Delete workspace
  </Button>
</Tooltip>`,
      },
      {
        title: "Interactive content",
        language: "tsx",
        code: `<Tooltip
  placement="top"
  triggers={["hover", "focus", "click"]}
  interactive
  content={<a href="/docs/permissions">Review permissions</a>}
>
  <button type="button">Access details</button>
</Tooltip>`,
      },
    ],
    demos: [{ key: "ui-tooltip", title: "Placement and collision handling" }],
    api: [
      {
        title: "TooltipProps",
        rows: [
          {
            name: "content",
            type: "ReactNode | (state) => ReactNode",
            required: true,
            description: "Tooltip body or a render function with the current open state and placement.",
          },
          {
            name: "children",
            type: "ReactNode",
            required: true,
            description: "Trigger element. A single valid child receives `aria-describedby`.",
          },
          {
            name: "placement",
            type: "TooltipPlacement",
            defaultValue: '"top"',
            description: "Preferred side and alignment. The component flips when needed.",
          },
          {
            name: "triggers",
            type: '("hover" | "focus" | "click")[]',
            defaultValue: '["hover", "focus"]',
            description: "Events that open and close the tooltip.",
          },
          {
            name: "open, defaultOpen, onOpenChange",
            type: "boolean / boolean / (open) => void",
            defaultValue: "Uncontrolled",
            description: "Controlled or uncontrolled state.",
          },
          {
            name: "delay, closeDelay",
            type: "number",
            defaultValue: "150 / 100",
            description: "Open and close delays in milliseconds.",
          },
          {
            name: "sideOffset, alignOffset, collisionPadding",
            type: "number",
            defaultValue: "6 / 0 / 8",
            description: "Spacing and viewport padding.",
          },
          {
            name: "interactive",
            type: "boolean",
            defaultValue: "false",
            description: "Keeps the tooltip open while hovering its content.",
          },
          {
            name: "showArrow, arrowSize",
            type: "boolean / number",
            defaultValue: "true / 8",
            description: "Arrow visibility and size.",
          },
          {
            name: "portal, portalContainer, zIndex",
            type: "boolean / HTMLElement / number",
            defaultValue: "true / body / 99999",
            description: "Portal behavior and stacking.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "Do not hide essential instructions",
        body: "A tooltip is supplemental. Important errors, permissions, or destructive confirmations should be visible in the page or in a dialog.",
      },
    ],
    related: ["/ui/avatar-stack", "/ui/dropdown", "/guides/overlays"],
  }),
  defineDoc({
    slug: "ui/toast",
    title: "Toast and Toaster",
    packageId: "ui",
    group: "Feedback and overlays",
    summary:
      "A global notification system with stacked toasts, actions, loading updates, swipe dismissal, and an imperative API.",
    environment: "Client and SSR",
    keywords: ["toast", "notification", "alert", "snackbar", "feedback"],
    exports: ["Toast", "Toaster", "toast", "useToast", "dismissToast", "updateToast", "clearToasts"],
    what: [
      "Mount `<Toaster />` once at the app root. Trigger toasts from anywhere with the `toast` object.",
      "Toasts support neutral, success, error, warning, info, and loading variants. The error variant uses `role=\"alert\"`.",
      "Use `toast.loading` and `toast.update` to move a long task through a pending and success state without stacking duplicates.",
    ],
    when: [
      "You need non-blocking feedback after a save, upload, or background task.",
      "You need an action inside a notification, such as Retry or Undo.",
      "You need a persistent error until the user dismisses it.",
    ],
    usage: [
      {
        title: "Mount the viewport once",
        language: "tsx",
        code: `import { Toaster } from "@gd3v/ui";

export function Root({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster position="auto" maxVisible={3} />
    </>
  );
}`,
      },
      {
        title: "Trigger toasts",
        language: "tsx",
        code: `import { toast } from "@gd3v/ui";

toast("Draft saved");
toast.success({ title: "Published", description: "Your changes are live." });

const id = toast.loading("Exporting CSV");
toast.update(id, { variant: "success", title: "Export ready", duration: 4000 });

toast.error({
  title: "Upload failed",
  duration: 0,
  actions: [{ label: "Retry", variant: "primary", onClick: retryUpload }],
});`,
      },
    ],
    demos: [{ key: "ui-toast", title: "Variants, actions, and loading updates" }],
    api: [
      {
        title: "ToasterProps",
        rows: [
          {
            name: "position",
            type: '"auto" | "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"',
            defaultValue: '"auto"',
            description: "Screen anchor. Auto uses top-center on mobile and top-right on desktop.",
          },
          {
            name: "maxVisible",
            type: "number",
            defaultValue: "3",
            description: "Maximum stacked toasts shown cleanly. Values are clamped from 1 to 5.",
          },
          {
            name: "duration",
            type: "number",
            defaultValue: "5000",
            description: "Default auto-dismiss time. Use 0 or Infinity to keep toasts open.",
          },
          {
            name: "expandOnHover",
            type: "boolean",
            defaultValue: "true",
            description: "Expands the stack on hover or focus.",
          },
          {
            name: "swipeToDismiss",
            type: "boolean",
            defaultValue: "true",
            description: "Allows horizontal swipe dismissal on touch.",
          },
          {
            name: "closeOnEscape",
            type: "boolean",
            defaultValue: "true",
            description: "Dismisses the newest toast on Escape.",
          },
          {
            name: "portal, portalContainer, zIndex",
            type: "boolean / HTMLElement / number",
            defaultValue: "true / body / 99999",
            description: "Portal behavior and stacking.",
          },
        ],
      },
      {
        title: "Toast options",
        rows: [
          {
            name: "variant",
            type: '"neutral" | "success" | "error" | "warning" | "info" | "loading"',
            defaultValue: '"neutral"',
            description: "Semantic style and default icon.",
          },
          {
            name: "title, description",
            type: "ReactNode",
            defaultValue: "None",
            description: "Primary heading and supporting text.",
          },
          {
            name: "actions",
            type: "ToastAction[]",
            defaultValue: "[]",
            description: "Action buttons. Async `onClick` handlers show a loading state.",
          },
          {
            name: "duration",
            type: "number",
            defaultValue: "5000",
            description: "Per-toast timeout. Use 0 or Infinity for persistent.",
          },
          {
            name: "dismissible",
            type: "boolean",
            defaultValue: "true",
            description: "Shows a close button.",
          },
          {
            name: "onDismiss",
            type: "(reason) => void",
            defaultValue: "None",
            description: "Called with close, timeout, action, swipe, clear, overflow, or escape.",
          },
        ],
      },
    ],
    notes: [
      {
        tone: "warning",
        title: "Mount one Toaster",
        body: "A second viewport will duplicate notifications. Keep one `<Toaster />` in your root layout.",
      },
      {
        tone: "tip",
        title: "Use persistent toasts for failures",
        body: "Set `duration: 0` on errors that need a decision. Include a clear action or a link to the failing item.",
      },
    ],
    related: ["/guides/notifications", "/ui/tooltip", "/ui/badge"],
  }),
];

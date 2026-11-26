import type { NavGroup } from "../types/docs";

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "start",
    label: "Start here",
    defaultOpen: true,
    items: [
      { label: "Overview", to: "/" },
      { label: "Install", to: "/install" },
      { label: "Theming and dark mode", to: "/theming" },
      { label: "Architecture", to: "/architecture" },
    ],
  },
  {
    id: "guides",
    label: "Guides",
    defaultOpen: true,
    items: [
      { label: "Settings form", to: "/guides/settings-form" },
      { label: "Data explorer", to: "/guides/data-explorer" },
      { label: "File uploads", to: "/guides/file-uploads" },
      { label: "Modals and drawers", to: "/guides/overlays" },
      { label: "Notifications", to: "/guides/notifications" },
      { label: "Next.js and server code", to: "/guides/nextjs-and-server" },
      { label: "Theme overrides", to: "/guides/theme-overrides" },
    ],
  },
  {
    id: "cli",
    label: "@gd3v/cli",
    defaultOpen: true,
    items: [
      { label: "CLI reference", to: "/cli" },
      { label: "Targets", to: "/cli/targets" },
      { label: "Theme and CSS setup", to: "/cli/theme" },
    ],
  },
  {
    id: "ui",
    label: "@gd3v/ui",
    items: [
      { label: "Package overview", to: "/ui" },
      { label: "Theme and CSS utilities", to: "/ui/theme" },
      { label: "Button", to: "/ui/button" },
      { label: "Loader", to: "/ui/loader" },
      { label: "Pressable", to: "/ui/pressable" },
      { label: "Square", to: "/ui/square" },
      { label: "Badge", to: "/ui/badge" },
      { label: "Profile", to: "/ui/profile" },
      { label: "AvatarStack", to: "/ui/avatar-stack" },
      { label: "Accordion", to: "/ui/accordion" },
      { label: "Stack", to: "/ui/stack" },
      { label: "Tooltip", to: "/ui/tooltip" },
      { label: "Toast and Toaster", to: "/ui/toast" },
      { label: "Switch", to: "/ui/switch" },
      { label: "Input", to: "/ui/input" },
      { label: "TextArea", to: "/ui/text-area" },
      { label: "OTPInput", to: "/ui/otp-input" },
      { label: "SearchBar", to: "/ui/search-bar" },
      { label: "Select", to: "/ui/select" },
      { label: "Dropdown", to: "/ui/dropdown" },
      { label: "Tableau", to: "/ui/tableau" },
      { label: "RichTextEditor", to: "/ui/rich-text-editor" },
      { label: "ChronoProvider", to: "/ui/chrono-provider" },
      { label: "DatePicker", to: "/ui/date-picker" },
      { label: "TimePicker", to: "/ui/time-picker" },
      { label: "DateTimePicker", to: "/ui/date-time-picker" },
      { label: "Calendar", to: "/ui/calendar" },
      { label: "useMediaQuery", to: "/ui/use-media-query" },
    ],
  },
  {
    id: "hooks",
    label: "@gd3v/hooks",
    items: [
      { label: "Package overview", to: "/hooks" },
      { label: "usePopup", to: "/hooks/use-popup" },
      { label: "useRecord", to: "/hooks/use-record" },
      { label: "useTableau", to: "/hooks/use-tableau" },
      { label: "useSearch", to: "/hooks/use-search" },
      { label: "useFilePicker", to: "/hooks/use-file-picker" },
      { label: "useLocalStorage and useSessionStorage", to: "/hooks/use-storage" },
      { label: "useQueryParams", to: "/hooks/use-query-params" },
      { label: "useDebouncedValue", to: "/hooks/use-debounced-value" },
      { label: "useStateless", to: "/hooks/use-stateless" },
      { label: "useMediaQuery", to: "/hooks/use-media-query" },
      { label: "useKeyboardShortcut", to: "/hooks/use-keyboard-shortcut" },
      { label: "useLongPress", to: "/hooks/use-long-press" },
      { label: "useSwipe", to: "/hooks/use-swipe" },
      { label: "useListNavigator", to: "/hooks/use-list-navigator" },
      { label: "Exported helpers", to: "/hooks/helpers" },
    ],
  },
  {
    id: "utils",
    label: "@gd3v/utils",
    items: [
      { label: "Package overview", to: "/utils" },
      { label: "Runtime guards", to: "/utils/runtime-guards" },
      { label: "Record", to: "/utils/record" },
      { label: "Validation", to: "/utils/validation" },
      { label: "Strings", to: "/utils/strings" },
      { label: "Objects", to: "/utils/objects" },
      { label: "Collections and sorting", to: "/utils/collections" },
      { label: "Dates", to: "/utils/dates" },
      { label: "Numbers, durations, and money", to: "/utils/numbers" },
      { label: "Arrays", to: "/utils/arrays" },
      { label: "Files", to: "/utils/files" },
      { label: "Colors", to: "/utils/colors" },
      { label: "Crypto and IDs", to: "/utils/crypto" },
      { label: "Browser helpers", to: "/utils/browser" },
    ],
  },
];

export const PACKAGE_LABELS: Record<string, string> = {
  start: "Start here",
  guides: "Guides",
  cli: "@gd3v/cli",
  ui: "@gd3v/ui",
  hooks: "@gd3v/hooks",
  utils: "@gd3v/utils",
};

export function findNavItem(pathname: string) {
  for (const group of NAV_GROUPS) {
    const item = group.items.find((entry) => entry.to === pathname);
    if (item) return { group, item };
  }
  return null;
}

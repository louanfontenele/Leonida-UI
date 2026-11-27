export const groups = [
  {
    title: "Foundations",
    items: ["direction", "kbd", "separator", "typography"],
  },
  {
    title: "Actions",
    items: ["button", "button-group", "toggle", "toggle-group"],
  },
  {
    title: "Forms",
    items: [
      "calendar",
      "checkbox",
      "combobox",
      "date-picker",
      "field",
      "form",
      "input",
      "input-group",
      "input-otp",
      "label",
      "native-select",
      "radio-group",
      "select",
      "slider",
      "switch",
      "textarea",
    ],
  },
  {
    title: "Navigation",
    items: [
      "breadcrumb",
      "command",
      "context-menu",
      "dropdown-menu",
      "menubar",
      "navigation-menu",
      "pagination",
      "sidebar",
      "tabs",
    ],
  },
  {
    title: "Overlays",
    items: [
      "alert-dialog",
      "dialog",
      "drawer",
      "hover-card",
      "popover",
      "sheet",
      "tooltip",
    ],
  },
  {
    title: "Data and layout",
    items: [
      "accordion",
      "aspect-ratio",
      "avatar",
      "badge",
      "card",
      "carousel",
      "chart",
      "collapsible",
      "data-table",
      "item",
      "resizable",
      "scroll-area",
      "table",
    ],
  },
  {
    title: "Feedback",
    items: [
      "alert",
      "empty",
      "progress",
      "skeleton",
      "sonner",
      "spinner",
      "toast",
    ],
  },
  {
    title: "Conversations",
    items: [
      "attachment",
      "bubble",
      "code-block",
      "marker",
      "message",
      "message-scroller",
      "questionnaire",
      "trace",
    ],
  },
] as const

export type ComponentId = (typeof groups)[number]["items"][number]

const descriptions: Record<ComponentId, string> = {
  accordion: "Expand and collapse related sections of content.",
  alert: "Display information and warnings in the context of a page.",
  "alert-dialog": "Ask for confirmation before carrying out an action.",
  "aspect-ratio": "Keep content at a consistent ratio across widths.",
  attachment: "Display attached files, images, and their status.",
  avatar: "Represent a person or team with an image or initials.",
  badge: "Label categories and states with compact text.",
  breadcrumb: "Show the current page in a navigation hierarchy.",
  bubble: "Display the contents of a conversation message.",
  button: "Trigger actions with different styles, sizes, and states.",
  "button-group": "Group related actions in a single control.",
  calendar: "Navigate months and select dates or ranges.",
  card: "Group related content and actions in a single surface.",
  carousel: "Browse a sequence of items horizontally or vertically.",
  chart: "Visualize series and distributions with charts.",
  checkbox: "Select one or more independent options.",
  "code-block": "Display formatted code with line numbers and a copy action.",
  collapsible: "Show additional content on demand.",
  combobox: "Search and select values from a list.",
  command: "Search and run commands with the keyboard.",
  "context-menu": "Show contextual actions on right-click.",
  "data-table": "Sort, filter, and page through tabular records.",
  "date-picker": "Select a date from a calendar that opens on demand.",
  dialog: "Open a modal window for content and actions.",
  direction: "Set left-to-right or right-to-left reading order.",
  drawer: "Open a sliding panel with gesture support.",
  "dropdown-menu": "Group options and actions in a compact menu.",
  empty: "Guide users when there is no content to display.",
  field: "Associate labels, descriptions, and errors with form controls.",
  form: "Connect form controls, validation, and submission with React Hook Form.",
  "hover-card": "Preview content on hover or focus.",
  input: "Collect a single line of text.",
  "input-group": "Combine fields with prefixes, suffixes, and actions.",
  "input-otp": "Collect verification codes in individual slots.",
  item: "Arrange content, media, and actions in a row.",
  kbd: "Display a keyboard key or shortcut.",
  label: "Identify a form control.",
  marker: "Mark events and divisions within a conversation.",
  menubar: "Group commands into desktop-style menus.",
  message: "Structure a message and its actions.",
  "message-scroller":
    "Scroll through a conversation and jump to the latest message.",
  "native-select": "Choose an option with the browser's native control.",
  "navigation-menu": "Organize destinations and submenus.",
  pagination: "Navigate between pages in a collection.",
  popover: "Open contextual content anchored to a control.",
  progress: "Show the progress of an operation.",
  questionnaire: "Collect answers across multiple steps in a conversation.",
  "radio-group": "Select one option from a set.",
  resizable: "Allocate space between adjustable panels.",
  "scroll-area": "Present content within a fixed scrolling region.",
  select: "Choose one or more values from a list.",
  separator: "Divide content horizontally or vertically.",
  sheet: "Present content in a panel from the edge of the screen.",
  sidebar: "Build expandable, responsive side navigation.",
  skeleton: "Reserve space for content while it loads.",
  slider: "Adjust a value or range along a scale.",
  sonner: "Show temporary notifications with Sonner.",
  spinner: "Indicate that an operation is in progress.",
  switch: "Turn a setting on or off.",
  table: "Display data in rows and columns.",
  tabs: "Switch between related content panels.",
  textarea: "Collect text that spans multiple lines.",
  toast: "Show temporary notifications with Base UI.",
  toggle: "Turn an action on or off with a pressed state.",
  "toggle-group": "Select values in a group of toggle buttons.",
  tooltip: "Show a short description on hover or focus.",
  trace: "Display steps, tool calls, and execution events.",
  typography: "Preview shadcn headings, paragraphs, and other text styles.",
}

const names: Partial<Record<ComponentId, string>> = {
  "input-otp": "Input OTP",
  kbd: "Kbd",
}
const recipes = new Set<ComponentId>([
  "data-table",
  "date-picker",
  "form",
  "typography",
])

const docsOverrides: Partial<Record<ComponentId, string>> = {
  form: "https://ui.shadcn.com/docs/forms/react-hook-form",
  sonner: "https://ui.shadcn.com/docs/components/radix/sonner",
}

export const components = Object.fromEntries(
  groups.flatMap((group) =>
    group.items.map((id) => [
      id,
      {
        id,
        title:
          names[id] ??
          id
            .split("-")
            .map((part) => part[0].toUpperCase() + part.slice(1))
            .join(" "),
        description: descriptions[id],
        group: group.title,
        docs:
          docsOverrides[id] ?? `https://ui.shadcn.com/docs/components/${id}`,
        importPath: recipes.has(id) ? null : `@/components/ui/${id}`,
      },
    ])
  )
) as Record<
  ComponentId,
  {
    id: ComponentId
    title: string
    description: string
    group: string
    docs: string
    importPath: string | null
  }
>

export const componentIds = groups.flatMap((group) => [...group.items])

export function isComponentId(value: string): value is ComponentId {
  return Object.hasOwn(components, value)
}

export const guides = {
  installation: "Installation",
  theming: "Theming",
  "settings-pattern": "Settings pattern",
  "hud-patterns": "HUD patterns",
} as const
export type GuideId = keyof typeof guides

export function isGuideId(value: string): value is GuideId {
  return Object.hasOwn(guides, value)
}

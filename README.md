# Leonida UI

Leonida UI is a React component kit and interactive catalog built with [shadcn/ui](https://ui.shadcn.com/docs/components) and the [buFywKm preset](https://ui.shadcn.com/create?preset=buFywKm). It uses Base UI, the Lyra style, Inter, Lucide icons, and Tailwind CSS. The GTA VI–inspired palette replaces the Neutral color tokens with Leonida Midnight (default) and Vice City Sunset.

The catalog has 68 entries across eight categories. It covers all 66 entries in the official Components index and includes Form and Sonner as additional entries. Each page includes live examples, copyable source, installation guidance, and local usage notes. The MDX files live in [docs](./docs). Open the component search with **Ctrl+K** or **⌘K**.

## Navigation and contextual panels

- Use `TabsList variant="line"` for peer sections. Set `--tabs-line-accent` to a theme color when the active section needs emphasis.
- Use `TabsList variant="panel"` for a compact switch between modes. Keep labels readable, preserve the visible focus state, and show selection with a filled surface. On web, each tab has a 44 CSS pixel minimum height and the list can scroll horizontally.
- Use `Card variant="context"` for details tied to a selected item. Use a distinct top edge, a dark translucent surface, and a short title and description. Keep the information in the same reading order as the controls that update it.

The implementation uses React DOM and Base UI. For native views, carry over the visual states and use the platform's tab semantics, focus behavior, and touch target sizes.

## Run locally

Use pnpm 11.22.0 with Node.js 22.13 or later on the 22.x line, or Node.js 24 or later.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm typecheck`, `pnpm lint`, and `pnpm build` to verify the project.

## Project layout

| Location | Contents |
| --- | --- |
| `src/components/ui/` | Reusable shadcn/ui components |
| `src/index.css` | Generated shadcn styles with custom color token values |
| `src/catalog/catalog.ts` | Component index, categories, and documentation links |
| `src/catalog/examples/` | Interactive component examples |
| `src/catalog/recipes.tsx` | Composed examples such as Data Table, Date Picker, and Form |

The component sources and adapted registry examples are distributed under the [shadcn/ui MIT license](./LICENSE.md).

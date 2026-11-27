import { lazy } from "react"
import type { ComponentType } from "react"
import { componentIds } from "@/catalog/catalog"
import type { ComponentId } from "@/catalog/catalog"

type DemoModule = { default: ComponentType }

const upstream = import.meta.glob<DemoModule>("./examples/*-example.tsx")
const recipes: Partial<Record<ComponentId, () => Promise<DemoModule>>> = {
  direction: () =>
    import("./recipes").then((module) => ({ default: module.DirectionDemo })),
  "date-picker": () =>
    import("./recipes").then((module) => ({ default: module.DatePickerDemo })),
  "data-table": () =>
    import("./recipes").then((module) => ({ default: module.DataTableDemo })),
  form: () =>
    import("./recipes").then((module) => ({ default: module.FormDemo })),
  typography: () =>
    import("./recipes").then((module) => ({ default: module.TypographyDemo })),
}

export const demos = Object.fromEntries(
  componentIds.map((id) => {
    const load = recipes[id] ?? upstream[`./examples/${id}-example.tsx`]
    if (!load) throw new Error(`Missing catalog demo for ${id}`)
    return [id, lazy(load)]
  })
) as Record<ComponentId, ReturnType<typeof lazy<ComponentType>>>

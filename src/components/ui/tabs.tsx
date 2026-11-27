"use client"

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { useCallback } from "react"

import "./tabs.css"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className
      )}
      {...props}
    />
  )
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-none p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
        panel: "max-w-full",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  onFocus,
  ref,
  ...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
  const attachList = useCallback(
    (list: HTMLDivElement | null) => {
      const releaseRef = typeof ref === "function" ? ref(list) : undefined
      if (ref && typeof ref !== "function") ref.current = list
      if (!list) return

      const stopObserving =
        variant === "panel" ? observePanelOverflow(list) : undefined
      return () => {
        stopObserving?.()
        if (typeof releaseRef === "function") releaseRef()
        else if (typeof ref === "function") ref(null)
        else if (ref) ref.current = null
      }
    },
    [ref, variant]
  )

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      ref={attachList}
      onFocus={(event) => {
        onFocus?.(event)
        const list = event.currentTarget
        const tab = event.target
        if (
          event.defaultPrevented ||
          variant !== "panel" ||
          tab.parentElement !== list ||
          tab.dataset.slot !== "tabs-trigger" ||
          list.scrollWidth <= list.clientWidth
        ) {
          return
        }

        const tabBounds = tab.getBoundingClientRect()
        const listBounds = list.getBoundingClientRect()
        const gutter =
          parseFloat(getComputedStyle(list).scrollPaddingInlineStart) || 0
        const left = tabBounds.left - listBounds.left - gutter
        const right = tabBounds.right - listBounds.right + gutter
        if (left < 0 || right > 0) {
          list.scrollBy({ left: left < 0 ? left : right, behavior: "instant" })
        }
      }}
      {...props}
    />
  )
}

function observePanelOverflow(list: HTMLDivElement) {
  function update() {
    const distanceFromStart = Math.abs(list.scrollLeft)
    const scrollRange = list.scrollWidth - list.clientWidth
    list.toggleAttribute("data-clip-start", distanceFromStart > 1)
    list.toggleAttribute("data-clip-end", distanceFromStart < scrollRange - 1)
  }

  const resize = new ResizeObserver(update)
  function observeItems() {
    resize.disconnect()
    resize.observe(list)
    for (const tab of list.children) resize.observe(tab)
    update()
  }

  const mutations = new MutationObserver(observeItems)
  mutations.observe(list, { childList: true })
  list.addEventListener("scroll", update, { passive: true })
  observeItems()
  return () => {
    list.removeEventListener("scroll", update)
    mutations.disconnect()
    resize.disconnect()
    list.removeAttribute("data-clip-start")
    list.removeAttribute("data-clip-end")
  }
}

function TabsTrigger({
  className,
  iconOnly,
  ...props
}: TabsPrimitive.Tab.Props & { iconOnly?: boolean }) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      data-icon-only={iconOnly || undefined}
      className={cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-none border border-transparent px-1.5 py-0.5 text-xs font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start group-data-vertical/tabs:py-[calc(--spacing(1.25))] hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-disabled:pointer-events-none aria-disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
        "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 text-xs/relaxed outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }

import { Suspense, useEffect, useState, useSyncExternalStore } from "react"
import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  ChevronRight,
  CircleHelp,
  Compass,
  LayoutGrid,
  Moon,
  Search,
  Sun,
} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { Toaster as BaseToaster } from "@/components/ui/toast"

import {
  componentIds,
  components,
  groups,
  guides,
  isGuideId,
  isComponentId,
} from "@/catalog/catalog"
import type { ComponentId, GuideId } from "@/catalog/catalog"
import { demos } from "@/catalog/demos"
import {
  ComponentSource,
  ComponentUsage,
  DocCode,
  ExampleSource,
  GuidePage,
} from "@/catalog/docs"
import { HudPreview } from "@/catalog/hud"

const presetUrl = "https://ui.shadcn.com/create?preset=buFywKm"
const featuredIds = [
  "button",
  "badge",
  "input",
  "select",
  "dialog",
  "chart",
] as const

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback)
  return () => window.removeEventListener("hashchange", callback)
}

function currentHash() {
  return window.location.hash.slice(1)
}

function CatalogSidebar({
  selected,
  hud,
  guide,
}: {
  selected: ComponentId | null
  hud: boolean
  guide: GuideId | null
}) {
  const { setOpenMobile } = useSidebar()
  const closeMobile = () => setOpenMobile(false)

  return (
    <Sidebar aria-label="UI kit navigation">
      <SidebarHeader className="px-4 py-5">
        <a
          href="#overview"
          onClick={closeMobile}
          className="flex items-center gap-3"
        >
          <span
            className="brand-mark grid size-9 place-items-center bg-primary text-primary-foreground"
            aria-hidden="true"
          >
            <Boxes className="size-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-sm font-semibold">Leonida</span>
            <span className="text-[11px] text-muted-foreground">UI Kit</span>
          </span>
        </a>
      </SidebarHeader>
      <SidebarContent className="gap-1 px-2">
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={!selected && !hud && !guide}
                aria-current={!selected && !hud && !guide ? "page" : undefined}
                render={<a href="#overview" />}
                onClick={closeMobile}
              >
                <LayoutGrid /> Overview
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                isActive={hud}
                aria-current={hud ? "page" : undefined}
                render={<a href="#hud" />}
                onClick={closeMobile}
              >
                <Compass /> Harbor HUD
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Guides</SidebarGroupLabel>
          <SidebarMenu>
            {(Object.keys(guides) as GuideId[]).map((id) => (
              <SidebarMenuItem key={id}>
                <SidebarMenuButton
                  isActive={guide === id}
                  aria-current={guide === id ? "page" : undefined}
                  render={<a href={`#${id}`} />}
                  onClick={closeMobile}
                >
                  {guides[id]}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        {groups.map((group) => (
          <SidebarGroup key={group.title} className="py-0">
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items.map((id) => (
                  <SidebarMenuItem key={id}>
                    <SidebarMenuButton
                      size="sm"
                      isActive={selected === id}
                      aria-current={selected === id ? "page" : undefined}
                      render={<a href={`#${id}`} />}
                      onClick={closeMobile}
                    >
                      {components[id].title}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="gap-3 px-4 pb-4">
        <Separator />
        <a
          href={presetUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-2 text-xs text-muted-foreground hover:text-foreground"
        >
          shadcn/ui preset <ArrowUpRight className="size-3.5" />
        </a>
      </SidebarFooter>
    </Sidebar>
  )
}

function CatalogSearch({
  open,
  setOpen,
}: {
  open: boolean
  setOpen: (open: boolean) => void
}) {
  const { setOpenMobile } = useSidebar()

  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      title="Search components"
      description="Enter a component name or category."
    >
      <Command>
        <CommandInput placeholder="Search components…" />
        <CommandList>
          <CommandEmpty>No components found.</CommandEmpty>
          {groups.map((group) => (
            <CommandGroup heading={group.title} key={group.title}>
              {group.items.map((id) => (
                <CommandItem
                  key={id}
                  value={id}
                  keywords={[
                    components[id].title,
                    group.title,
                    components[id].description,
                  ]}
                  onSelect={() => {
                    window.location.hash = id
                    setOpen(false)
                    setOpenMobile(false)
                  }}
                >
                  <span className="min-w-0 flex-1 truncate">
                    {components[id].title}
                  </span>
                  <CommandShortcut>
                    <ArrowRight aria-hidden="true" />
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  )
}

function CatalogHeader({
  hud,
  guide,
  selected,
  onSearch,
}: {
  selected: ComponentId | null
  hud: boolean
  guide: GuideId | null
  onSearch: () => void
}) {
  const { theme, setTheme } = useTheme()
  const component = selected ? components[selected] : undefined

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b bg-background/95 px-4 backdrop-blur-sm sm:gap-3 sm:px-7">
      <SidebarTrigger aria-label="Toggle sidebar" />
      <Separator orientation="vertical" className="mr-1 h-4! self-center!" />
      <nav
        aria-label="Breadcrumb"
        className="flex min-w-0 items-center gap-2 text-xs"
      >
        <a
          href="#overview"
          className="shrink-0 text-muted-foreground hover:text-foreground"
        >
          UI Kit
        </a>
        <ChevronRight
          className="size-3 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
        <span className="truncate font-medium">
          {component?.title ??
            (guide ? guides[guide] : hud ? "Harbor HUD" : "Overview")}
        </span>
      </nav>
      <div className="ml-auto flex shrink-0 items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onSearch}
          aria-label="Search components"
          className="sm:w-52 sm:justify-start"
        >
          <Search data-icon="inline-start" />
          <span className="hidden sm:inline">Search components</span>
          <KbdGroup className="ml-auto hidden sm:flex">
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Button>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label="Toggle light or dark theme"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Sun /> : <Moon />}
        </Button>
      </div>
    </header>
  )
}

function Overview() {
  const [filter, setFilter] = useState<string | null>(null)
  const visibleIds = filter
    ? componentIds.filter((id) => components[id].group === filter)
    : componentIds

  return (
    <div className="flex flex-col gap-12 lg:gap-16">
      <Card>
        <CardHeader className="gap-3">
          <Badge variant="outline" className="w-fit">
            shadcn/ui · Lyra
          </Badge>
          <CardTitle>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Leonida UI
            </h1>
          </CardTitle>
          <CardDescription>
            Browse Leonida components, source examples, and application
            patterns.
          </CardDescription>
        </CardHeader>
        <CardFooter className="flex-wrap gap-2">
          <a
            href="#installation"
            className={buttonVariants({ variant: "outline" })}
          >
            Get started
          </a>
          <Button render={<a href="#components" />} nativeButton={false}>
            Browse components <ArrowDown data-icon="inline-end" />
          </Button>
          <a href="#hud" className={buttonVariants({ variant: "outline" })}>
            <Compass data-icon="inline-start" /> Open Harbor HUD
          </a>
        </CardFooter>
      </Card>

      <section
        aria-labelledby="featured-heading"
        className="flex flex-col gap-5"
      >
        <div>
          <h2
            id="featured-heading"
            className="text-xl font-semibold tracking-tight"
          >
            Featured components
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {featuredIds.map((id) => (
            <Card key={id} size="sm" className="group relative gap-3">
              <CardHeader>
                <CardTitle className="text-sm">
                  <a className="after:absolute after:inset-0" href={`#${id}`}>
                    {components[id].title}
                    <ArrowUpRight className="absolute top-3.5 right-3.5 size-4 text-muted-foreground group-hover:text-foreground" />
                  </a>
                </CardTitle>
                <CardDescription className="pr-5">
                  {components[id].description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="components"
        aria-labelledby="components-heading"
        className="flex scroll-mt-20 flex-col gap-5"
      >
        <div>
          <h2
            id="components-heading"
            className="text-xl font-semibold tracking-tight"
          >
            Components
          </h2>
          <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
            {visibleIds.length} {filter ? `in ${filter}` : "catalog entries"}
          </p>
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Filter by category">
          <Button
            size="sm"
            variant={filter ? "outline" : "default"}
            aria-pressed={!filter}
            onClick={() => setFilter(null)}
          >
            All
          </Button>
          {groups.map((group) => (
            <Button
              key={group.title}
              size="sm"
              variant={filter === group.title ? "default" : "outline"}
              aria-pressed={filter === group.title}
              onClick={() => setFilter(group.title)}
            >
              {group.title}
            </Button>
          ))}
        </div>
        <ul className="grid border-t border-l sm:grid-cols-2 xl:grid-cols-3">
          {visibleIds.map((id) => (
            <li key={id} className="min-w-0 border-r border-b">
              <a
                className="flex items-center justify-between gap-2 px-4 py-3 text-sm font-medium hover:bg-muted"
                href={`#${id}`}
              >
                {components[id].title}
                <ArrowDownRight className="size-3.5 shrink-0 text-muted-foreground" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function ComponentPage({ selected }: { selected: ComponentId }) {
  const component = components[selected]
  const index = componentIds.indexOf(selected)
  const previous = componentIds[index - 1]
  const next = componentIds[index + 1]
  const Demo = demos[selected]
  return (
    <article className="flex flex-col gap-7">
      <div className="flex flex-col items-start gap-3">
        <Badge variant="outline">{component.group}</Badge>
        <h1 className="text-4xl font-semibold tracking-tight">
          {component.title}
        </h1>
        <p className="text-base text-muted-foreground">
          {component.description}
        </p>
        <Button
          variant="outline"
          size="sm"
          render={<a href={component.docs} target="_blank" rel="noreferrer" />}
          nativeButton={false}
        >
          <CircleHelp data-icon="inline-start" /> Upstream reference{" "}
          <ArrowUpRight data-icon="inline-end" />
        </Button>
      </div>
      <nav
        aria-label="On this page"
        className="flex flex-wrap gap-x-5 gap-y-2 border-y py-3 text-sm text-muted-foreground"
      >
        {["Examples", "Installation", "Usage"].map((section) => (
          <a
            key={section}
            className="hover:text-foreground hover:underline"
            href={`#${selected}/${section.toLowerCase()}`}
          >
            {section}
          </a>
        ))}
      </nav>
      <section
        id="examples"
        className="flex min-w-0 scroll-mt-18 flex-col gap-4"
        aria-labelledby="demo-heading"
      >
        <h2 id="demo-heading" className="text-lg font-semibold tracking-tight">
          Examples
        </h2>
        <div className="min-w-0" data-catalog-preview>
          <Suspense
            fallback={
              <Skeleton
                role="status"
                aria-label="Loading examples"
                className="h-48 w-full"
              />
            }
          >
            <Demo />
          </Suspense>
        </div>
        <ExampleSource id={selected} />
      </section>
      <section id="installation" className="docs-prose scroll-mt-18">
        <h2>Installation</h2>
        <p>
          Set up the <a href="#installation">Leonida workspace</a> and install
          its dependencies.
          {component.importPath
            ? " Import the local component from the path below."
            : " Open the recipe source above to use this composition in your app."}
        </p>
        {component.importPath && (
          <>
            <DocCode code={component.importPath} />
            <ComponentSource id={selected} />
          </>
        )}
      </section>
      <section id="usage" className="docs-prose scroll-mt-18">
        <h2>Usage</h2>
        <Suspense fallback={<Skeleton className="h-16 w-full" />}>
          <ComponentUsage id={selected} />
        </Suspense>
      </section>
      <Separator />
      <nav
        aria-label="Component navigation"
        className="flex items-center justify-between gap-3"
      >
        {previous && (
          <Button
            variant="outline"
            render={<a href={`#${previous}`} />}
            nativeButton={false}
          >
            <ArrowLeft data-icon="inline-start" />
            {components[previous].title}
          </Button>
        )}
        {next && (
          <Button
            variant="outline"
            className="ml-auto"
            render={<a href={`#${next}`} />}
            nativeButton={false}
          >
            {components[next].title}
            <ArrowRight data-icon="inline-end" />
          </Button>
        )}
      </nav>
    </article>
  )
}

export default function App() {
  const { theme } = useTheme()
  const hash = useSyncExternalStore(subscribeToHash, currentHash)
  const hud = hash === "hud"
  const [page, section] = hash.split("/")
  const selected = isComponentId(page) ? page : null
  const guide = isGuideId(page) && !section ? page : null
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k" &&
        !event.repeat
      ) {
        event.preventDefault()
        setSearchOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  useEffect(() => {
    document.title = selected
      ? `${components[selected].title} · Leonida UI`
      : hud
        ? "Harbor HUD · Leonida UI"
        : guide
          ? `${guides[guide]} · Leonida UI`
          : "Leonida UI"
    if (selected && section) {
      document.getElementById(section)?.scrollIntoView()
    } else if (hash === "components") {
      document.getElementById(hash)?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [guide, hash, hud, section, selected])

  return (
    <TooltipProvider>
      <SidebarProvider
        className="catalog-shell"
        style={{ "--sidebar-width": "15.5rem" } as React.CSSProperties}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:p-2"
          onClick={(event) => {
            event.preventDefault()
            document.getElementById("main-content")?.focus()
          }}
        >
          Skip to main content
        </a>
        <CatalogSidebar selected={selected} hud={hud} guide={guide} />
        <SidebarInset className="min-w-0">
          <CatalogHeader
            selected={selected}
            hud={hud}
            guide={guide}
            onSearch={() => setSearchOpen(true)}
          />
          <main
            id="main-content"
            tabIndex={-1}
            className="mx-auto w-full max-w-290 px-4 py-6 outline-none sm:px-8 sm:py-8 lg:px-10"
          >
            {hud ? (
              <HudPreview />
            ) : guide ? (
              <Suspense fallback={<Skeleton className="h-40 w-full" />}>
                <GuidePage id={guide} />
              </Suspense>
            ) : selected ? (
              <ComponentPage key={selected} selected={selected} />
            ) : (
              <Overview />
            )}
          </main>
        </SidebarInset>
        <CatalogSearch open={searchOpen} setOpen={setSearchOpen} />
      </SidebarProvider>
      <BaseToaster />
      <Toaster theme={theme} />
    </TooltipProvider>
  )
}

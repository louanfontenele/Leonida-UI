import { isValidElement, lazy, useState } from "react"
import type { ComponentProps, ComponentType, ReactNode } from "react"
import { Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"
import { componentIds, guides } from "./catalog"
import type { ComponentId, GuideId } from "./catalog"

export function DocCode({
  children,
  code,
}: {
  children?: ReactNode
  code?: string
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle")
  const value =
    code ??
    (isValidElement<{ children?: string }>(children)
      ? children.props.children
      : undefined)

  async function copy() {
    try {
      await navigator.clipboard.writeText(value ?? "")
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <div className="relative min-w-0 border bg-muted/40">
      <pre className="overflow-x-auto p-4 pe-12 text-xs leading-relaxed">
        {code === undefined ? children : <code>{code}</code>}
      </pre>
      {value && (
        <Button
          variant="outline"
          size="icon-sm"
          className="absolute end-2 top-2"
          aria-label="Copy code"
          onClick={() => void copy()}
        >
          {status === "copied" ? <Check /> : <Copy />}
        </Button>
      )}
      <span className="sr-only" role="status">
        {status === "copied" && "Code copied"}
        {status === "failed" && "Copy failed. Select the code to copy it."}
      </span>
    </div>
  )
}

const proseComponents = {
  pre: ({ children }: ComponentProps<"pre">) => <DocCode>{children}</DocCode>,
}
type DocModule = {
  default: ComponentType<{ components: typeof proseComponents }>
}

const modules = import.meta.glob<DocModule>("../../docs/**/*.mdx")
function loadDoc(path: string) {
  const load = modules[`../../docs/${path}.mdx`]
  if (!load) throw new Error(`Missing Leonida documentation for ${path}`)
  return lazy(load)
}

const componentDocs = Object.fromEntries(
  componentIds.map((id) => [id, loadDoc(`components/${id}`)])
) as Record<ComponentId, ReturnType<typeof loadDoc>>

const guideDocs = {
  installation: loadDoc("installation"),
  theming: loadDoc("theming"),
  "settings-pattern": loadDoc("settings-pattern"),
  "hud-patterns": loadDoc("hud-patterns"),
}

const exampleSources = import.meta.glob<string>(
  ["./examples/*-example.tsx", "./recipes.tsx"],
  { query: "?raw", import: "default" }
)

const componentSources = import.meta.glob<string>(
  "../components/ui/*.{tsx,css}",
  {
    query: "?raw",
    import: "default",
  }
)

export function ExampleSource({ id }: { id: ComponentId }) {
  const path = `./examples/${id}-example.tsx`
  if (Object.hasOwn(exampleSources, path)) {
    return (
      <SourceDisclosure
        load={exampleSources[path]}
        label="View example source"
      />
    )
  }
  return (
    <SourceDisclosure
      load={exampleSources["./recipes.tsx"]}
      label="View recipe source"
    />
  )
}

export function ComponentSource({ id }: { id: ComponentId }) {
  return (
    <div>
      <SourceDisclosure
        load={componentSources[`../components/ui/${id}.tsx`]}
        label="View component source"
      />
      {id === "tabs" && (
        <SourceDisclosure
          load={componentSources["../components/ui/tabs.css"]}
          label="View tab styles"
        />
      )}
    </div>
  )
}

function SourceDisclosure({
  load,
  label,
}: {
  load: () => Promise<string>
  label: string
}) {
  const [source, setSource] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)

  async function showSource() {
    setFailed(false)
    try {
      setSource(await load())
    } catch {
      setFailed(true)
    }
  }

  return (
    <details
      className="min-w-0"
      onToggle={(event) => {
        if (event.currentTarget.open && source === null) void showSource()
      }}
    >
      <summary className="w-fit cursor-pointer py-2 text-sm font-medium">
        {label}
      </summary>
      {failed ? (
        <p role="status">The source could not be loaded.</p>
      ) : source ? (
        <DocCode code={source} />
      ) : (
        <p role="status">Loading source…</p>
      )}
    </details>
  )
}

export function ComponentUsage({ id }: { id: ComponentId }) {
  const Content = componentDocs[id]
  return (
    <div className="docs-prose">
      <Content components={proseComponents} />
    </div>
  )
}

export function GuidePage({ id }: { id: GuideId }) {
  const Content = guideDocs[id]
  return (
    <article className="docs-prose max-w-190">
      <h1 className="text-4xl font-semibold tracking-tight">{guides[id]}</h1>
      <Content components={proseComponents} />
    </article>
  )
}

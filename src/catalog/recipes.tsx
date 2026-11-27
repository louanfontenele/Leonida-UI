import { useState } from "react"
import {
  ArrowDown,
  ArrowDownUp,
  ArrowRight,
  ArrowUp,
  CalendarDays,
} from "lucide-react"
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { DirectionProvider } from "@/components/ui/direction"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useForm } from "react-hook-form"

function DemoSurface({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-42 min-w-0 place-items-center border bg-card p-4 sm:p-8">
      {children}
    </div>
  )
}

export function DirectionDemo() {
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr")
  return (
    <DemoSurface>
      <div className="flex flex-col items-center gap-5">
        <ToggleGroup
          variant="outline"
          value={[dir]}
          onValueChange={([value]) => {
            if (value === "ltr" || value === "rtl") setDir(value)
          }}
          aria-label="Reading direction"
        >
          <ToggleGroupItem value="ltr">LTR</ToggleGroupItem>
          <ToggleGroupItem value="rtl">RTL</ToggleGroupItem>
        </ToggleGroup>
        <DirectionProvider direction={dir}>
          <div dir={dir} className="w-52 border p-3">
            <Button variant="outline">
              Continue
              <ArrowRight data-icon="inline-end" className="rtl:rotate-180" />
            </Button>
          </div>
        </DirectionProvider>
      </div>
    </DemoSurface>
  )
}

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long" })

export function DatePickerDemo() {
  const [date, setDate] = useState<Date>()
  const [open, setOpen] = useState(false)

  return (
    <DemoSurface>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button variant="outline" className="min-w-48 justify-start" />
          }
        >
          <CalendarDays data-icon="inline-start" />
          {date ? dateFormat.format(date) : "Select a date"}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-auto p-0">
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date}
            onSelect={(value) => {
              setDate(value)
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
    </DemoSurface>
  )
}

type RecordRow = { project: string; owner: string; status: "Active" | "Draft" }
const records: RecordRow[] = [
  { project: "Atlas", owner: "Ana", status: "Active" },
  { project: "Beacon", owner: "Jordan", status: "Draft" },
  { project: "Harbor", owner: "Marina", status: "Active" },
  { project: "Iris", owner: "Beatriz", status: "Draft" },
  { project: "Tide", owner: "Carlos", status: "Active" },
  { project: "Orbit", owner: "Camila", status: "Draft" },
  { project: "Vertex", owner: "Rafael", status: "Active" },
]

const column = createColumnHelper<RecordRow>()
const columns = [
  column.accessor("project", {
    header: ({ column }) => {
      const direction = column.getIsSorted()
      return (
        <Button
          size="sm"
          variant="ghost"
          onClick={column.getToggleSortingHandler()}
        >
          Project{" "}
          {direction === "asc" ? (
            <ArrowUp data-icon="inline-end" />
          ) : direction === "desc" ? (
            <ArrowDown data-icon="inline-end" />
          ) : (
            <ArrowDownUp data-icon="inline-end" />
          )}
        </Button>
      )
    },
  }),
  column.accessor("owner", { header: "Owner" }),
  column.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => (
      <Badge variant={getValue() === "Active" ? "default" : "outline"}>
        {getValue()}
      </Badge>
    ),
  }),
]

export function DataTableDemo() {
  const [query, setQuery] = useState("")
  // TanStack Table exposes stable table methods that depend on its own internal state.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: records,
    columns,
    state: { globalFilter: query },
    onGlobalFilterChange: setQuery,
    initialState: { pagination: { pageSize: 4 } },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })
  const rows = table.getRowModel().rows

  return (
    <DemoSurface>
      <div className="flex w-full max-w-2xl flex-col gap-3">
        <Input
          className="max-w-xs"
          aria-label="Filter records"
          placeholder="Filter records…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((group) => (
                <TableRow key={group.id}>
                  {group.headers.map((header) => {
                    const direction = header.column.getIsSorted()
                    return (
                      <TableHead
                        key={header.id}
                        aria-sort={
                          direction
                            ? direction === "asc"
                              ? "ascending"
                              : "descending"
                            : undefined
                        }
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </TableHead>
                    )
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-16 text-center"
                  >
                    No records found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span role="status">
            {table.getFilteredRowModel().rows.length} records
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </DemoSurface>
  )
}

export function FormDemo() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { name: "" } })
  const [submitted, setSubmitted] = useState("")

  return (
    <DemoSurface>
      <form
        noValidate
        className="flex w-full max-w-sm flex-col items-start gap-4"
        onSubmit={(event) => {
          setSubmitted("")
          void handleSubmit(({ name }) => setSubmitted(name.trim()))(event)
        }}
      >
        <FieldGroup>
          <Field data-invalid={Boolean(errors.name)}>
            <FieldLabel htmlFor="profile-demo-name">Name</FieldLabel>
            <Input
              id="profile-demo-name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name
                  ? "profile-demo-name-help profile-demo-name-error"
                  : "profile-demo-name-help"
              }
              placeholder="Your name"
              autoComplete="name"
              {...register("name", {
                validate: (value) =>
                  value.trim().length >= 2 || "Enter at least two characters.",
              })}
            />
            <FieldDescription id="profile-demo-name-help">
              The name shown on your profile.
            </FieldDescription>
            {errors.name && (
              <FieldError id="profile-demo-name-error" errors={[errors.name]} />
            )}
          </Field>
          <Field orientation="horizontal">
            <Button type="submit">Save</Button>
          </Field>
        </FieldGroup>
        {submitted && (
          <p role="status" className="text-sm text-muted-foreground">
            Name saved for this demo: {submitted}.
          </p>
        )}
      </form>
    </DemoSurface>
  )
}

export function TypographyDemo() {
  return (
    <DemoSurface>
      <div className="flex w-full max-w-2xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-xs text-muted-foreground">Main heading</p>
          <h3 className="text-4xl font-extrabold tracking-tight">
            Product catalog
          </h3>
          <p className="text-xl text-muted-foreground">
            Manage your products and collections.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <h4 className="border-b pb-2 text-3xl font-semibold tracking-tight">
            Collections
          </h4>
          <p className="leading-7">
            Use collections to organize products by category, campaign, or date.
          </p>
          <blockquote className="border-s-2 ps-4 italic">
            Catalog changes are visible after publishing.
          </blockquote>
        </div>
        <div className="flex flex-col gap-2">
          <h5 className="text-2xl font-semibold tracking-tight">
            Product details
          </h5>
          <ul className="ms-6 list-disc text-sm leading-7">
            <li>Name and category</li>
            <li>Publishing status</li>
          </ul>
          <p className="text-sm text-muted-foreground">
            Use the{" "}
            <code className="bg-muted px-1.5 py-0.5 font-mono text-xs font-semibold">
              status
            </code>{" "}
            field to filter records.
          </p>
        </div>
      </div>
    </DemoSurface>
  )
}

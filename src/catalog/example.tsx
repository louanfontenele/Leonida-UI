import { cn } from "cn"

export function ExampleWrapper({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="example-wrapper"
      className={cn(
        "grid min-w-0 grid-cols-1 items-start gap-x-4 gap-y-6 xl:grid-cols-2",
        className
      )}
      {...props}
    />
  )
}

export function Example({
  title,
  children,
  className,
  containerClassName,
  ...props
}: React.ComponentProps<"div"> & {
  title?: string
  containerClassName?: string
}) {
  return (
    <div
      data-slot="example"
      className={cn(
        "flex w-full min-w-0 flex-col gap-2 self-stretch",
        containerClassName
      )}
      {...props}
    >
      {title && (
        <h3 className="text-xs font-medium text-muted-foreground">{title}</h3>
      )}
      <div
        data-slot="example-content"
        className={cn(
          "flex min-h-24 min-w-0 flex-1 flex-col items-start gap-6 border bg-card p-4 text-foreground sm:p-6 *:[div:not([class*='w-'])]:w-full",
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}

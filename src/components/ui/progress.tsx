import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "cn"

function Progress({
  className,
  children,
  value,
  variant = "default",
  ...props
}: ProgressPrimitive.Root.Props & { variant?: "default" | "hud" }) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-slot="progress"
      data-variant={variant}
      className={cn(
        "group/progress flex flex-wrap gap-3",
        variant === "hud" && "items-center gap-x-2 gap-y-1 text-hud-foreground",
        className
      )}
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative flex h-1 w-full items-center overflow-x-hidden rounded-none bg-muted group-data-[variant=hud]/progress:bg-[var(--progress-track,var(--hud-glass))]",
        className
      )}
      data-slot="progress-track"
      {...props}
    />
  )
}

function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "h-full bg-primary transition-all group-data-[variant=hud]/progress:bg-[var(--progress-fill,var(--hud-pink))]",
        className
      )}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn(
        "text-xs group-data-[variant=hud]/progress:font-hud-heading group-data-[variant=hud]/progress:text-sm group-data-[variant=hud]/progress:font-bold group-data-[variant=hud]/progress:uppercase",
        className
      )}
      data-slot="progress-label"
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn(
        "ml-auto text-xs text-muted-foreground tabular-nums group-data-[variant=hud]/progress:min-w-[5ch] group-data-[variant=hud]/progress:border group-data-[variant=hud]/progress:border-hud-border group-data-[variant=hud]/progress:bg-hud-surface group-data-[variant=hud]/progress:px-1 group-data-[variant=hud]/progress:text-center group-data-[variant=hud]/progress:text-hud-foreground",
        className
      )}
      data-slot="progress-value"
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}

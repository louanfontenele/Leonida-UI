"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex h-[1.375rem] w-11 shrink-0 items-center rounded-full border border-[var(--control-switch-off-edge,var(--control-edge))] bg-[var(--control-track)] transition-colors outline-none [--switch-thumb-gap:2px] [--switch-thumb-size:1rem] group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20 data-[size=sm]:h-4 data-[size=sm]:w-8 data-[size=sm]:[--switch-thumb-gap:1px] data-[size=sm]:[--switch-thumb-size:0.75rem] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-[var(--control-edge)] data-checked:bg-[var(--control-fill)] data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none absolute inset-s-(--switch-thumb-gap) size-(--switch-thumb-size) rounded-full border border-[var(--control-edge)] bg-[var(--control-knob)] transition-[inset-inline-start] group-data-checked/switch:inset-s-[calc(100%-var(--switch-thumb-size)-var(--switch-thumb-gap))] group-data-disabled/switch:bg-transparent motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }

import * as React from "react"
import { cn } from "cn"

function Card({
  className,
  size = "default",
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm"
  variant?: "default" | "context"
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={variant}
      className={cn(
        "group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-none bg-card py-(--card-spacing) text-xs/relaxed text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-none *:[img:last-child]:rounded-none",
        variant === "context" &&
          "relative gap-2 border border-hud-border bg-[linear-gradient(116deg,var(--hud-surface),color-mix(in_srgb,var(--hud-gps)_88%,transparent))] text-hud-foreground ring-0 backdrop-blur-sm before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-0.5 before:bg-hud-pink",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-none px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-sm font-medium group-data-[variant=context]/card:font-hud-heading group-data-[variant=context]/card:text-lg group-data-[variant=context]/card:leading-tight group-data-[variant=context]/card:font-bold group-data-[variant=context]/card:uppercase",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(
        "text-xs/relaxed text-muted-foreground group-data-[variant=context]/card:text-sm/relaxed group-data-[variant=context]/card:text-hud-foreground/90",
        className
      )}
      {...props}
    />
  )
}

function CardStatus({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-status"
      className={cn(
        "flex items-start gap-2 text-xs/relaxed text-muted-foreground group-data-[variant=context]/card:text-hud-foreground [&>svg]:mt-0.5 [&>svg]:size-3.5 [&>svg]:shrink-0 group-data-[variant=context]/card:[&>svg]:text-hud-pink",
        className
      )}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex items-center rounded-none border-t p-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardStatus,
  CardContent,
}

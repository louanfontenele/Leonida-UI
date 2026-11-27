import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

function Slider({
  className,
  thumbLabel,
  getAriaLabel,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: SliderPrimitive.Root.Props & {
  thumbLabel?: string
  getAriaLabel?: (index: number) => string
}) {
  const values = value ?? defaultValue ?? min

  return (
    <SliderPrimitive.Root
      className={cn("data-horizontal:w-full data-vertical:h-full", className)}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="center"
      {...props}
    >
      <SliderPrimitive.Control
        data-slot="slider-control"
        className="relative flex min-h-7 w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-7 data-vertical:flex-col"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-none border border-[var(--control-edge)] bg-[var(--control-track)] select-none data-horizontal:h-2.5 data-horizontal:w-full data-vertical:h-full data-vertical:w-2.5"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-[var(--control-fill)] select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {Array.from(
          { length: Array.isArray(values) ? values.length : 1 },
          (_, index) => (
            <SliderPrimitive.Thumb
              data-slot="slider-thumb"
              getAriaLabel={
                getAriaLabel ?? (thumbLabel ? () => thumbLabel : undefined)
              }
              key={index}
              className="relative block h-[1.125rem] w-1 shrink-0 rounded-none border border-[var(--control-edge)] bg-[var(--control-fill)] ring-ring/50 transition-shadow select-none after:absolute after:-inset-2 hover:ring-1 focus-visible:ring-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:ring-1 disabled:pointer-events-none disabled:opacity-50 [[data-orientation=vertical]_&]:h-1 [[data-orientation=vertical]_&]:w-[1.125rem]"
            />
          )
        )}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }

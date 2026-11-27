import { useEffect, useRef } from "react"

export const harborStops = [
  {
    name: "Signal House",
    x: 73,
    y: 28,
    distance: "1.4 mi",
    detail: "Check in at the harbor lookout before the evening crossing.",
  },
  {
    name: "Ferry Terminal",
    x: 52,
    y: 50,
    distance: "0.8 mi",
    detail: "Meet the last ferry at the end of the tidal causeway.",
  },
  {
    name: "Salt Market",
    x: 38,
    y: 75,
    distance: "0.3 mi",
    detail: "Pick up supplies at the market beside the western slip.",
  },
] as const

const upland = new Path2D(
  "M 0 120 Q 112 173 225 122 L 310 155 362 122 490 130 577 65 603 0 H 1000 V 178 L 921 205 884 247 777 265 724 296 637 270 579 299 500 275 418 315 323 294 282 328 184 298 115 339 0 316 Z"
)
const lowland = new Path2D(
  "M 0 471 L 108 456 223 489 292 450 407 463 447 433 514 451 584 428 634 475 759 453 840 504 1000 475 V 600 H 0 Z"
)
const island = new Path2D(
  "M 464 271 L 506 260 569 275 580 306 539 331 490 324 465 345 423 326 421 297 Z"
)
const routes = [
  "M 274 499 L 329 468 380 450 479 383 520 300 564 260 627 228 683 198 730 168",
  "M 274 499 L 329 468 380 450 479 383 520 300",
  "M 274 499 L 329 468 380 450",
]

export function HarborMap({ destination }: { destination: number | null }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const chart = canvas.current
    const context = chart?.getContext("2d")
    if (!chart || !context) return

    context.clearRect(0, 0, 1000, 600)
    const water = context.createLinearGradient(0, 50, 950, 550)
    water.addColorStop(0, "#292843")
    water.addColorStop(0.6, "#183b4a")
    water.addColorStop(1, "#214b58")
    context.fillStyle = water
    context.fillRect(0, 0, 1000, 600)

    context.lineWidth = 1
    context.strokeStyle = "#9bd6df1c"
    for (let x = 0; x < 1000; x += 36) {
      for (let y = 0; y < 600; y += 36) {
        context.stroke(new Path2D(`M ${x - 2} ${y} h 4 m -2 -2 v 4`))
      }
    }

    for (const land of [upland, lowland, island]) {
      context.lineWidth = 22
      context.strokeStyle = "#70b9c322"
      context.stroke(land)
      context.lineWidth = 2
      context.strokeStyle = "#b3a5b3"
      context.stroke(land)
      context.fillStyle = "#70657f"
      context.fill(land)
      context.save()
      context.clip(land)
      context.translate(518, 260)
      context.rotate(-0.34)
      for (let row = -12; row < 14; row++) {
        for (let column = -18; column < 17; column++) {
          const offset = (row * row + column * column) % 9
          context.fillStyle = offset < 3 ? "#a398b0" : "#867d97"
          context.fillRect(column * 36 + offset, row * 30 + 3, 13 + offset, 11)
        }
      }
      context.strokeStyle = "#b9aec2"
      context.lineWidth = 4
      for (let row = -12; row < 14; row++)
        context.stroke(new Path2D(`M -680 ${row * 30} h 1420`))
      for (let column = -17; column < 17; column += 2)
        context.stroke(new Path2D(`M ${column * 36} -450 v 860`))
      context.restore()
    }

    context.lineCap = "round"
    context.lineJoin = "round"
    const causeway = new Path2D(routes[0])
    context.lineWidth = 13
    context.strokeStyle = "#323047"
    context.stroke(causeway)
    context.lineWidth = 7
    context.strokeStyle = "#e4c7b5"
    context.stroke(causeway)

    if (destination !== null) {
      const route = new Path2D(routes[destination])
      const routeColor = getComputedStyle(chart)
        .getPropertyValue("--harbor-route")
        .trim()
      context.shadowColor = routeColor
      context.shadowBlur = 18
      context.strokeStyle = routeColor
      context.lineWidth = 5
      context.stroke(route)
      context.shadowBlur = 0
    }
    context.beginPath()
    context.arc(274, 499, 8, 0, Math.PI * 2)
    context.fillStyle = "#f1ebfa"
    context.fill()
    context.lineWidth = 3
    context.strokeStyle = "#28253a"
    context.stroke()
  }, [destination])

  return (
    <canvas
      ref={canvas}
      width={1000}
      height={600}
      aria-hidden="true"
      className="harbor-chart"
    />
  )
}

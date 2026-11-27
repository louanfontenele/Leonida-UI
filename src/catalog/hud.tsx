import { useId, useState } from "react"
import {
  Anchor,
  Binoculars,
  Compass,
  Eye,
  Heart,
  MapPin,
  Navigation,
  Radio,
  Signal,
  SlidersHorizontal,
  Wallet,
  Waves,
  Zap,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardStatus,
  CardTitle,
} from "@/components/ui/card"
import { Kbd } from "@/components/ui/kbd"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { HarborMap, harborStops } from "./harbor-map"
import "./hud.css"

const markers = [Binoculars, Anchor, MapPin]
const stations = [
  { name: "Low Tide", frequency: "88.7", format: "Downtempo" },
  { name: "Pink Current", frequency: "96.3", format: "Disco & funk" },
  { name: "Afterlight", frequency: "104.1", format: "Late-night jazz" },
]
const meters = [
  { label: "Health", value: 86, tone: "health", icon: Heart },
  { label: "Stamina", value: 64, tone: "stamina", icon: Zap },
  { label: "Focus", value: 42, tone: "focus", icon: Eye },
]

export function HudPreview() {
  const pinDetailsId = useId()
  const [selected, setSelected] = useState(1)
  const [destination, setDestination] = useState<number | null>(1)
  const [station, setStation] = useState(0)
  const [brightness, setBrightness] = useState(75)
  const [showTelemetry, setShowTelemetry] = useState(true)
  const stop = harborStops[selected]
  const StopIcon = markers[selected]

  function toggleRoute() {
    if (destination === selected) {
      setDestination(null)
      toast("Route cleared")
      return
    }
    setDestination(selected)
    toast.success(`Route set to ${stop.name}`)
  }

  return (
    <section className="harbor-hud" aria-labelledby="hud-title">
      <header className="harbor-header">
        <div>
          <h1 id="hud-title">Harbor HUD</h1>
          <p>Brackwater Bay</p>
        </div>
        {showTelemetry && (
          <div className="harbor-telemetry">
            <span>
              <Wallet aria-hidden="true" />{" "}
              <span className="harbor-balance text-base leading-none">
                <span className="sr-only">Cash</span> $840
              </span>
            </span>
            <span>
              <Signal aria-hidden="true" /> 18:42
            </span>
          </div>
        )}
      </header>

      <div className="harbor-layout">
        <div
          className="harbor-map"
          aria-label="Brackwater Bay chart"
          role="group"
        >
          <div
            className="harbor-map-layer"
            style={{ filter: `brightness(${0.45 + brightness / 100})` }}
          >
            <HarborMap destination={destination} />
          </div>
          <div className="harbor-bearing">
            <Compass aria-hidden="true" /> N <span>042°</span>
          </div>
          <span className="harbor-water">
            <Waves aria-hidden="true" /> Tidal channel
          </span>
          {harborStops.map((place, index) => {
            const Icon = markers[index]
            const detailsId = `${pinDetailsId}-${index}`
            return (
              <Tooltip key={place.name}>
                <TooltipTrigger
                  className="harbor-pin"
                  aria-label={place.name}
                  aria-describedby={detailsId}
                  aria-pressed={selected === index}
                  data-route={destination === index || undefined}
                  style={{ left: `${place.x}%`, top: `${place.y}%` }}
                  onClick={() => setSelected(index)}
                >
                  <Icon aria-hidden="true" />
                </TooltipTrigger>
                <TooltipContent id={detailsId} variant="hud" sideOffset={8}>
                  {place.distance} from your position
                </TooltipContent>
              </Tooltip>
            )
          })}
          <div className="harbor-location" aria-live="polite">
            <span>{stop.distance} from your position</span>
            <strong>{stop.name}</strong>
          </div>
        </div>

        <div className="harbor-dock">
          <Tabs defaultValue="route">
            <TabsList
              variant="panel"
              aria-label="HUD controls"
              className="harbor-tabs"
            >
              <TabsTrigger value="route">
                <Navigation /> Route
              </TabsTrigger>
              <TabsTrigger value="radio">
                <Radio /> Radio
              </TabsTrigger>
              <TabsTrigger value="display">
                <SlidersHorizontal /> Display
              </TabsTrigger>
            </TabsList>
            <TabsContent value="route" className="harbor-panel">
              <Card variant="context" size="sm" aria-live="polite">
                <CardHeader className="gap-2">
                  <CardTitle className="flex items-center gap-2">
                    <span className="grid size-7 shrink-0 place-items-center border border-hud-pink/50 bg-hud-pink/15 text-hud-pink">
                      <StopIcon className="size-3.5" aria-hidden="true" />
                    </span>
                    <h2>{stop.name}</h2>
                  </CardTitle>
                  {destination === selected && (
                    <CardStatus>
                      <Navigation aria-hidden="true" />
                      <span>Active route</span>
                    </CardStatus>
                  )}
                  <CardDescription>{stop.detail}</CardDescription>
                </CardHeader>
              </Card>
              <div
                className="harbor-choices"
                role="group"
                aria-label="Destinations"
              >
                {harborStops.map((place, index) => (
                  <button
                    type="button"
                    key={place.name}
                    aria-pressed={selected === index}
                    onClick={() => setSelected(index)}
                  >
                    {place.name}
                    <span>{place.distance}</span>
                  </button>
                ))}
              </div>
              <Button onClick={toggleRoute} className="harbor-action">
                <Navigation data-icon="inline-start" />{" "}
                {destination === selected ? "Clear route" : "Set route"}
              </Button>
            </TabsContent>
            <TabsContent value="radio" className="harbor-panel">
              <div className="harbor-station" aria-live="polite">
                <strong>{stations[station].frequency} FM</strong>
                <span>{stations[station].format}</span>
              </div>
              <div
                className="harbor-choices"
                role="group"
                aria-label="Radio stations"
              >
                {stations.map((item, index) => (
                  <button
                    type="button"
                    key={item.name}
                    aria-pressed={station === index}
                    onClick={() => setStation(index)}
                  >
                    {item.name}
                    <span>{item.frequency}</span>
                  </button>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="display" className="harbor-panel">
              <div className="harbor-display-row">
                <span id="hud-telemetry">Telemetry</span>
                <Switch
                  aria-labelledby="hud-telemetry"
                  checked={showTelemetry}
                  onCheckedChange={setShowTelemetry}
                />
              </div>
              <div className="harbor-display-row">
                <span>Map brightness</span>
                <output>{brightness}%</output>
              </div>
              <Slider
                value={[brightness]}
                onValueChange={(value) =>
                  setBrightness(typeof value === "number" ? value : value[0])
                }
                thumbLabel="Map brightness"
              />
            </TabsContent>
          </Tabs>

          {showTelemetry && (
            <div
              className="harbor-meters"
              aria-label="Player telemetry"
              role="group"
            >
              {meters.map(({ label, value, tone, icon: Icon }) => (
                <Progress
                  aria-label={label}
                  key={label}
                  value={value}
                  variant="hud"
                  data-tone={tone}
                >
                  <ProgressLabel className="flex items-center gap-2">
                    <Icon aria-hidden="true" />
                    {label}
                  </ProgressLabel>
                  <ProgressValue />
                </Progress>
              ))}
            </div>
          )}
        </div>
      </div>

      <footer className="harbor-footer">
        <span>
          <Kbd variant="hud">Tab</Kbd> Move focus
        </span>
        <span>
          <Kbd variant="hud">←</Kbd> <Kbd variant="hud">→</Kbd> Switch tabs
        </span>
      </footer>
    </section>
  )
}

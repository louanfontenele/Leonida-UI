import { useState } from "react"
import { ChevronLeft, ChevronRight, LockKeyhole } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const audioProfiles = ["Balanced", "Dialogue", "Music"] as const

function AudioProfileSetting() {
  const [profileIndex, setProfileIndex] = useState(0)

  function moveProfile(direction: -1 | 1) {
    setProfileIndex(
      (current) =>
        (current + direction + audioProfiles.length) % audioProfiles.length
    )
  }

  return (
    <Field
      orientation="horizontal"
      aria-labelledby="audio-profile-label"
      className="settings-row"
      data-control="stepper"
    >
      <FieldTitle id="audio-profile-label">Output profile</FieldTitle>
      <output className="settings-choice-value">
        {audioProfiles[profileIndex]}
        <span className="settings-choice-count">
          {" "}
          {profileIndex + 1} / {audioProfiles.length}
        </span>
      </output>
      <div className="settings-stepper">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Previous output profile"
          onClick={() => moveProfile(-1)}
        >
          <ChevronLeft />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Next output profile"
          onClick={() => moveProfile(1)}
        >
          <ChevronRight />
        </Button>
      </div>
    </Field>
  )
}

function LevelSetting({
  label,
  initialValue,
}: {
  label: string
  initialValue: number
}) {
  const [level, setLevel] = useState(initialValue)

  return (
    <Field
      orientation="horizontal"
      className="settings-row"
      data-control="slider"
    >
      <FieldTitle>{label}</FieldTitle>
      <Slider
        className="settings-slider"
        value={level}
        step={5}
        thumbLabel={label}
        onValueChange={(next) =>
          setLevel(typeof next === "number" ? next : next[0])
        }
      />
      <output aria-hidden="true">{level}%</output>
    </Field>
  )
}

function SwitchSetting({
  id,
  label,
  initialValue = false,
  disabledReasonId,
}: {
  id: string
  label: string
  initialValue?: boolean
  disabledReasonId?: string
}) {
  const [enabled, setEnabled] = useState(initialValue)
  const disabled = Boolean(disabledReasonId)

  return (
    <Field
      orientation="horizontal"
      className="settings-row"
      data-control="switch"
      data-disabled={disabled || undefined}
    >
      <FieldLabel htmlFor={id}>
        {disabled && (
          <LockKeyhole className="size-3.5 shrink-0" aria-hidden="true" />
        )}
        {label}
      </FieldLabel>
      <span aria-hidden="true">{enabled ? "On" : "Off"}</span>
      <Switch
        id={id}
        disabled={disabled}
        checked={enabled}
        onCheckedChange={setEnabled}
        aria-describedby={disabledReasonId}
      />
    </Field>
  )
}

export function SettingsPreview() {
  const [layout, setLayout] = useState("adaptive")

  return (
    <div className="leonida-settings" aria-label="Settings preview">
      <Tabs defaultValue="controls">
        <TabsList variant="panel" aria-label="Settings categories">
          <TabsTrigger value="controls">Controls</TabsTrigger>
          <TabsTrigger value="audio">Audio</TabsTrigger>
          <TabsTrigger value="display">Display</TabsTrigger>
          <TabsTrigger value="interface">Interface</TabsTrigger>
          <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
        </TabsList>
        <TabsContent value="controls" keepMounted>
          <FieldSet className="settings-section">
            <FieldLegend>Pointer response</FieldLegend>
            <FieldGroup className="settings-rows">
              <LevelSetting label="Horizontal sensitivity" initialValue={60} />
              <LevelSetting label="Vertical sensitivity" initialValue={50} />
              <SwitchSetting id="preview-invert" label="Invert vertical axis" />
            </FieldGroup>
          </FieldSet>
        </TabsContent>
        <TabsContent value="audio" keepMounted>
          <FieldSet className="settings-section">
            <FieldLegend>Levels</FieldLegend>
            <FieldGroup className="settings-rows">
              <LevelSetting label="Volume" initialValue={70} />
              <LevelSetting label="Music volume" initialValue={45} />
              <LevelSetting label="Notification volume" initialValue={100} />
            </FieldGroup>
          </FieldSet>
          <FieldSet className="settings-section">
            <FieldLegend>Playback</FieldLegend>
            <FieldGroup className="settings-rows">
              <AudioProfileSetting />
              <SwitchSetting id="preview-mono" label="Mono audio" />
              <SwitchSetting
                id="preview-effects"
                label="Sound effects"
                initialValue
              />
              <SwitchSetting
                id="preview-surround"
                label="Surround audio"
                disabledReasonId="preview-surround-help"
              />
            </FieldGroup>
            <p id="preview-surround-help" className="settings-note">
              Surround audio requires a compatible output device.
            </p>
          </FieldSet>
        </TabsContent>
        <TabsContent value="display" keepMounted>
          <FieldSet className="settings-section">
            <FieldLegend id="preview-layout">Layout density</FieldLegend>
            <RadioGroup
              aria-labelledby="preview-layout"
              value={layout}
              onValueChange={setLayout}
              className="settings-rows"
            >
              {["adaptive", "compact", "comfortable"].map((item) => (
                <Field
                  key={item}
                  orientation="horizontal"
                  className="settings-row"
                  data-control="radio"
                >
                  <FieldLabel
                    htmlFor={`preview-density-${item}`}
                    className="capitalize"
                  >
                    {item}
                  </FieldLabel>
                  <RadioGroupItem value={item} id={`preview-density-${item}`} />
                </Field>
              ))}
            </RadioGroup>
          </FieldSet>
        </TabsContent>
        <TabsContent value="interface" keepMounted>
          <FieldSet className="settings-section">
            <FieldLegend>On-screen guides</FieldLegend>
            <FieldGroup className="settings-rows">
              <Field
                orientation="horizontal"
                className="settings-row"
                data-control="check"
              >
                <FieldLabel htmlFor="preview-grid">
                  Show alignment guides
                </FieldLabel>
                <Checkbox id="preview-grid" defaultChecked />
              </Field>
              <SwitchSetting
                id="preview-hints"
                label="Show shortcut hints"
                initialValue
              />
            </FieldGroup>
          </FieldSet>
        </TabsContent>
        <TabsContent value="accessibility" keepMounted>
          <FieldSet className="settings-section">
            <FieldLegend>Motion preferences</FieldLegend>
            <FieldGroup className="settings-rows">
              <SwitchSetting
                id="preview-reduced-motion"
                label="Reduce motion"
              />
            </FieldGroup>
          </FieldSet>
        </TabsContent>
      </Tabs>
    </div>
  )
}

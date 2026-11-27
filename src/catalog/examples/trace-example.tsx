import { Check, FileSearch, Timer, TriangleAlert } from "lucide-react"
import { Example, ExampleWrapper } from "@/catalog/example"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

export default function TraceExample() {
  return (
    <ExampleWrapper>
      <Example title="Execution steps">
        <Trace>
          <TraceLine>
            <TraceIcon>
              <Check />
            </TraceIcon>
            <TraceTitle>Components loaded</TraceTitle>
            <TraceDescription>0.3 s</TraceDescription>
          </TraceLine>
          <TraceLine status="running">
            <TraceIcon>
              <Timer />
            </TraceIcon>
            <TraceTitle>Generating previews</TraceTitle>
          </TraceLine>
          <TraceLine status="pending">
            <TraceIcon>
              <Timer />
            </TraceIcon>
            <TraceTitle>Update index</TraceTitle>
          </TraceLine>
        </Trace>
      </Example>
      <Example title="Collapsible details">
        <Trace>
          <TraceCollapsible>
            <TraceCollapsibleTrigger>
              <TraceLine>
                <TraceIcon>
                  <FileSearch />
                </TraceIcon>
                <TraceTitle>Check files</TraceTitle>
                <TraceDescription>0.8 s</TraceDescription>
              </TraceLine>
            </TraceCollapsibleTrigger>
            <TraceCollapsibleContent className="text-xs">
              Three files are available to preview.
            </TraceCollapsibleContent>
          </TraceCollapsible>
          <TraceLine status="error">
            <TraceIcon>
              <TriangleAlert />
            </TraceIcon>
            <TraceTitle>A preview failed</TraceTitle>
          </TraceLine>
        </Trace>
      </Example>
    </ExampleWrapper>
  )
}

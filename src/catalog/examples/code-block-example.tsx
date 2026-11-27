import { useState } from "react"
import { FileCode, WrapText } from "lucide-react"
import { Example } from "@/catalog/example"
import { Button } from "@/components/ui/button"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"

const snippet = [
  'import { Button } from "@/components/ui/button"',
  "",
  "export function PublishAction() {",
  '  return <Button variant="outline">Publish changes</Button>',
  "}",
].join("\n")

export default function CodeBlockExample() {
  const [wrap, setWrap] = useState(false)
  const lines = useHighlightedCode(snippet, "tsx")
  return (
    <Example
      title="Syntax highlighting, line numbers, and copying"
      className="items-center"
    >
      <CodeBlock className="max-w-xl">
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCode /> publish-action.tsx
          </CodeBlockTitle>
          <CodeBlockActions>
            <Button
              variant="ghost"
              size="icon-xs"
              aria-label="Wrap lines"
              aria-pressed={wrap}
              onClick={() => setWrap(!wrap)}
            >
              <WrapText />
            </Button>
            <CodeBlockCopyButton value={snippet} aria-label="Copy code" />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent wrap={wrap} lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine
              key={index}
              variant={index === 3 ? "highlighted" : "default"}
            >
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    </Example>
  )
}

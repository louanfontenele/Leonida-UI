import { useState } from "react"
import { Example } from "@/catalog/example"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

const conversation = [
  "Can we review the form components?",
  "Yes. Let's start with the labels and descriptions.",
  "Does the email field have validation?",
  "Yes. The error message appears below the field.",
  "Did you check keyboard navigation too?",
  "Yes, the controls receive focus in visual order.",
  "I'll test on a smaller screen now.",
  "Sounds good. Let me know when you're done.",
]

export default function MessageScrollerExample() {
  const [messages, setMessages] = useState(conversation)
  const [value, setValue] = useState("")

  return (
    <Example title="History and scrolling" className="items-center">
      <div className="flex w-full max-w-lg flex-col border">
        <MessageScrollerProvider>
          <MessageScroller className="h-52">
            <MessageScrollerViewport>
              <MessageScrollerContent className="gap-3 p-4">
                {messages.map((text, index) => (
                  <MessageScrollerItem key={index}>
                    <Message
                      align={
                        index % 2 === 0 || index >= conversation.length
                          ? "end"
                          : "start"
                      }
                    >
                      <MessageContent>
                        <Bubble variant="muted">
                          <BubbleContent>{text}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton aria-label="Jump to the latest message" />
          </MessageScroller>
        </MessageScrollerProvider>
        <form
          className="border-t p-3"
          onSubmit={(event) => {
            event.preventDefault()
            if (!value.trim()) return
            setMessages((current) => [...current, value.trim()])
            setValue("")
          }}
        >
          <Field orientation="horizontal">
            <FieldLabel htmlFor="scroller-message" className="sr-only">
              Message
            </FieldLabel>
            <Input
              id="scroller-message"
              value={value}
              placeholder="Write a message…"
              onChange={(event) => setValue(event.target.value)}
            />
            <Button type="submit" disabled={!value.trim()}>
              Send
            </Button>
          </Field>
        </form>
      </div>
    </Example>
  )
}

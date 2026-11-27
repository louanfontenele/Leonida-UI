import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
} from "@/components/ui/message"
import { Example } from "@/catalog/example"

export default function MessageExample() {
  return (
    <Example title="Alignment and grouping" className="items-center">
      <MessageGroup className="w-full max-w-md gap-5">
        <Message align="end">
          <MessageAvatar>
            <Avatar>
              <AvatarFallback>LM</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <Bubble>
              <BubbleContent>Is the form ready for review?</BubbleContent>
            </Bubble>
            <MessageFooter>9:42 AM · Sent</MessageFooter>
          </MessageContent>
        </Message>
        <Message>
          <MessageAvatar>
            <Avatar>
              <AvatarFallback>AC</AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <BubbleGroup>
              <Bubble variant="muted">
                <BubbleContent>Yes, I added the error states.</BubbleContent>
              </Bubble>
              <Bubble variant="muted">
                <BubbleContent>I'll review it on my phone today.</BubbleContent>
                <BubbleReactions aria-label="Reactions">
                  <span>👍</span>
                </BubbleReactions>
              </Bubble>
            </BubbleGroup>
            <MessageFooter>9:44 AM</MessageFooter>
          </MessageContent>
        </Message>
      </MessageGroup>
    </Example>
  )
}

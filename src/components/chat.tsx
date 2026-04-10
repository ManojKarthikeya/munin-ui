import * as React from "react"
import { useParams } from "react-router-dom"
import { Send, BotMessageSquare, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
}

const placeholderConversations: Record<string, Message[]> = {
  "1": [
    { id: "1a", role: "user", content: "Can you explain quantum computing in simple terms?" },
    { id: "1b", role: "assistant", content: "Quantum computing uses qubits instead of classical bits. While a classical bit is either 0 or 1, a qubit can exist in a superposition of both states simultaneously. This allows quantum computers to process many possibilities at once, making them potentially faster for certain problems like cryptography, optimization, and molecular simulation." },
  ],
  "2": [
    { id: "2a", role: "user", content: "Write a Python script that reads a CSV file and prints the column names." },
    { id: "2b", role: "assistant", content: "Here's a simple script:\n\n```python\nimport csv\n\nwith open('data.csv', 'r') as f:\n    reader = csv.reader(f)\n    headers = next(reader)\n    print('Columns:', headers)\n```\n\nThis opens the file, reads the first row as headers, and prints them." },
  ],
  "3": [
    { id: "3a", role: "user", content: "What are some tips for improving React performance?" },
    { id: "3b", role: "assistant", content: "Here are some key tips:\n\n1. **Use React.memo** for components that render often with the same props\n2. **Use useMemo/useCallback** to memoize expensive calculations and callbacks\n3. **Virtualize long lists** with libraries like react-window\n4. **Code-split** with React.lazy and Suspense\n5. **Avoid unnecessary re-renders** by keeping state as local as possible" },
  ],
}

export function Chat() {
  const { sessionId } = useParams()
  const [messages, setMessages] = React.useState<Message[]>([])
  const [input, setInput] = React.useState("")
  const scrollRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (sessionId && placeholderConversations[sessionId]) {
      setMessages(placeholderConversations[sessionId])
    } else {
      setMessages([])
    }
  }, [sessionId])

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed) return

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmed,
    }
    setMessages((prev) => [...prev, userMsg])
    setInput("")

    // Simulate assistant response
    setTimeout(() => {
      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "This is a placeholder response. Connect a real LLM backend to get actual responses.",
      }
      setMessages((prev) => [...prev, assistantMsg])
    }, 600)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex h-full flex-col">
      {/* Messages area */}
      <ScrollArea ref={scrollRef} className="flex-1 p-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
            <BotMessageSquare className="size-10 opacity-40" />
            <p className="text-lg font-medium">How can I help you today?</p>
            <p className="text-sm">Start a conversation with Munin</p>
          </div>
        ) : (
          <div className="mx-auto max-w-2xl space-y-6 pb-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-3",
                  msg.role === "user" && "flex-row-reverse"
                )}
              >
                <Avatar className="size-8 shrink-0">
                  <AvatarFallback
                    className={cn(
                      msg.role === "assistant"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary"
                    )}
                  >
                    {msg.role === "assistant" ? (
                      <BotMessageSquare className="size-4" />
                    ) : (
                      <User className="size-4" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={cn(
                    "max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap",
                    msg.role === "assistant"
                      ? "bg-muted text-foreground"
                      : "bg-primary text-primary-foreground"
                  )}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        )}
      </ScrollArea>

      {/* Input area */}
      <div className="border-t bg-background p-4">
        <div className="mx-auto flex max-w-2xl items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            rows={1}
            className="field-sizing-content max-h-32 min-h-10 flex-1 resize-none rounded-lg border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={!input.trim()}
          >
            <Send className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

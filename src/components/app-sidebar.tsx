import { useNavigate, useParams } from "react-router-dom"
import {
  MessageSquare,
  Plus,
  Settings,
  BotMessageSquare,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"

const recentSessions = [
  { id: "1", title: "Explain quantum computing", date: "Today" },
  { id: "2", title: "Write a Python script", date: "Today" },
  { id: "3", title: "React performance tips", date: "Yesterday" },
  { id: "4", title: "Summarize this article", date: "Yesterday" },
  { id: "5", title: "Debug my CSS layout", date: "Last week" },
  { id: "6", title: "Compare SQL vs NoSQL", date: "Last week" },
]

const groupedSessions = recentSessions.reduce<
  Record<string, typeof recentSessions>
>((acc, session) => {
  if (!acc[session.date]) acc[session.date] = []
  acc[session.date].push(session)
  return acc
}, {})

export function AppSidebar() {
  const navigate = useNavigate()
  const { sessionId } = useParams()

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 py-1">
          <BotMessageSquare className="size-5" />
          <span className="text-base font-semibold tracking-tight">Munin</span>
        </div>
        <Button
          variant="outline"
          className="w-full justify-start gap-2"
          onClick={() => navigate("/")}
        >
          <Plus className="size-4" />
          New Chat
        </Button>
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>
        {Object.entries(groupedSessions).map(([date, sessions]) => (
          <SidebarGroup key={date}>
            <SidebarGroupLabel>{date}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {sessions.map((session) => (
                  <SidebarMenuItem key={session.id}>
                    <SidebarMenuButton
                      isActive={sessionId === session.id}
                      onClick={() => navigate(`/chat/${session.id}`)}
                    >
                      <MessageSquare className="size-4" />
                      <span className="truncate">{session.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => navigate("/settings")}>
              <Settings className="size-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

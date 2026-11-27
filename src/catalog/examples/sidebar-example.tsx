import { useState } from "react"
import { Files, Home, Settings } from "lucide-react"
import { Example } from "@/catalog/example"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const destinations = [
  { label: "Home", icon: Home },
  { label: "Files", icon: Files },
  { label: "Settings", icon: Settings },
]

export default function SidebarExample() {
  const [selected, setSelected] = useState(destinations[0].label)
  return (
    <Example title="Collapsible navigation">
      <SidebarProvider
        className="relative isolate h-64 min-h-0 overflow-hidden border"
        style={{ "--sidebar-width": "10rem" } as React.CSSProperties}
      >
        <Sidebar collapsible="icon" className="absolute! h-full!">
          <SidebarHeader className="p-3 text-xs font-medium group-data-[collapsible=icon]:hidden">
            Project
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {destinations.map(({ label, icon: Icon }) => (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton
                        isActive={label === selected}
                        tooltip={label}
                        onClick={() => setSelected(label)}
                      >
                        <Icon />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
          <div className="flex items-center gap-2 border-b p-2">
            <SidebarTrigger aria-label="Toggle example sidebar" />
            <span className="text-xs font-medium">{selected}</span>
          </div>
          <div className="p-4 text-sm text-muted-foreground">
            Project workspace.
          </div>
        </SidebarInset>
      </SidebarProvider>
    </Example>
  )
}

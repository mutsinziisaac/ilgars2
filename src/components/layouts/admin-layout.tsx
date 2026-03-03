import type { ReactNode } from "react"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AdminSidebar } from "./admin-sidebar"
import { Separator } from "@/components/ui/separator"
import { useAuth } from "@/lib/auth-context"
import { COUNTRIES } from "@/lib/constants"
import { Badge } from "@/components/ui/badge"
import { BellIcon, SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/shared/theme-toggle"

export function AdminLayout({ children }: { children: ReactNode }) {
  const { country } = useAuth()
  const countryConfig = COUNTRIES[country]

  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <header className="flex h-14 items-center gap-3 border-b px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-5" />
          <div className="flex-1" />
          <Badge variant="outline" className="text-xs">
            {countryConfig.flag} {countryConfig.name}
          </Badge>
          <Button variant="ghost" size="icon-sm">
            <SearchIcon className="size-4" />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <BellIcon className="size-4" />
          </Button>
          <ThemeToggle />
        </header>
        <main className="flex-1 p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}

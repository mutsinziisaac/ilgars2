import { Link, useMatches } from "@tanstack/react-router"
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
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  LayoutDashboardIcon,
  LandmarkIcon,
  SettingsIcon,
  FileTextIcon,
  UsersIcon,
  ShieldIcon,
  BarChart3Icon,
  BuildingIcon,
  BusIcon,
  TreesIcon,
  TrashIcon,
  LinkIcon,
  LogOutIcon,
  ChevronUpIcon,
  FileCheckIcon,
  BellRingIcon,
  GitBranchIcon,
  ScrollTextIcon,
  CarIcon,
  CreditCardIcon,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { COUNTRIES, type CountryCode } from "@/lib/constants"

const navGroups = [
  {
    label: "Overview",
    items: [
      { title: "Dashboard", icon: LayoutDashboardIcon, href: "/admin" },
    ],
  },
  {
    label: "Setup",
    items: [
      { title: "Admin Units", icon: LandmarkIcon, href: "/admin/admin-units" },
      { title: "Licensing Config", icon: FileTextIcon, href: "/admin/licensing" },
      { title: "Integration", icon: LinkIcon, href: "/admin/integration" },
      { title: "Users", icon: UsersIcon, href: "/admin/users" },
      { title: "Workflows", icon: GitBranchIcon, href: "/admin/users/workflows" },
    ],
  },
  {
    label: "Operations",
    items: [
      { title: "Applications Queue", icon: FileTextIcon, href: "/admin/licensing/applications" },
      { title: "Document Validation", icon: FileCheckIcon, href: "/admin/documents" },
      { title: "Compliance Reminders", icon: BellRingIcon, href: "/admin/users/compliance-reminders" },
      { title: "Enforcement", icon: ShieldIcon, href: "/admin/enforcement" },
      { title: "Revenue Performance", icon: BarChart3Icon, href: "/admin/revenue" },
    ],
  },
  {
    label: "Registry",
    items: [
      { title: "Licenses & Permits", icon: ScrollTextIcon, href: "/admin/licensing" },
      { title: "Properties", icon: BuildingIcon, href: "/admin/property" },
      { title: "Transport", icon: BusIcon, href: "/admin/transport" },
      { title: "Parking", icon: CarIcon, href: "/admin/parking" },
      { title: "Natural Resources", icon: TreesIcon, href: "/admin/natural-resources" },
      { title: "Sanitation", icon: TrashIcon, href: "/admin/sanitation" },
      { title: "Payments", icon: CreditCardIcon, href: "/admin/payments" },
    ],
  },
]

export function AdminSidebar() {
  const { user, country, setCountry, logout } = useAuth()
  const matches = useMatches()
  const currentPath = matches[matches.length - 1]?.fullPath ?? ""

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-3 py-4">
        <Link to="/admin" className="flex items-center gap-2">
          <img src="/logo2.png" alt="ILGARS logo" className="size-10 object-contain" />
          <div className="group-data-[collapsible=icon]:hidden">
            <p className="font-bold text-sm text-sidebar-foreground tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS</p>
            <p className="text-[10px] text-sidebar-foreground/60">Admin Portal</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const isActive = currentPath === item.href || currentPath.startsWith(item.href + "/")
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild isActive={isActive} tooltip={item.title}>
                        <Link to={item.href}>
                          <item.icon />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <div className="group-data-[collapsible=icon]:hidden px-2 pb-2">
          <Select value={country} onValueChange={(v) => setCountry(v as CountryCode)}>
            <SelectTrigger className="h-8 text-xs bg-sidebar-accent border-sidebar-border text-sidebar-foreground">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.values(COUNTRIES).map((c) => (
                <SelectItem key={c.code} value={c.code}>
                  {c.flag} {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="h-auto py-2">
                  <Avatar className="size-7">
                    <AvatarFallback className="bg-sidebar-primary text-sidebar-primary-foreground text-xs">
                      {user?.name.split(" ").map((n) => n[0]).join("") ?? "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-1 flex-col text-left text-xs">
                    <span className="font-medium">{user?.name}</span>
                    <span className="text-sidebar-foreground/60">{user?.email}</span>
                  </div>
                  <ChevronUpIcon className="size-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-56">
                <DropdownMenuItem asChild>
                  <Link to="/admin">
                    <SettingsIcon className="mr-2 size-4" />Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>
                  <LogOutIcon className="mr-2 size-4" />Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

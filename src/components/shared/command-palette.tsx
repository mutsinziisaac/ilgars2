import { useEffect, useState } from "react"
import { useNavigate } from "@tanstack/react-router"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import {
  LayoutDashboardIcon, LandmarkIcon, FileTextIcon, UsersIcon, LinkIcon,
  ShieldIcon, BarChart3Icon, BuildingIcon, BusIcon, TreesIcon, TrashIcon,
  ParkingCircleIcon, CreditCardIcon, UserIcon, SearchIcon,
} from "lucide-react"

const adminRoutes = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboardIcon },
  { name: "Admin Units", href: "/admin/admin-units", icon: LandmarkIcon },
  { name: "Licensing Config", href: "/admin/licensing", icon: FileTextIcon },
  { name: "Applications Queue", href: "/admin/licensing/applications", icon: FileTextIcon },
  { name: "Users & Workflows", href: "/admin/users", icon: UsersIcon },
  { name: "Integration", href: "/admin/integration", icon: LinkIcon },
  { name: "Enforcement", href: "/admin/enforcement", icon: ShieldIcon },
  { name: "Revenue Performance", href: "/admin/revenue", icon: BarChart3Icon },
  { name: "Property Registry", href: "/admin/property", icon: BuildingIcon },
  { name: "Transport", href: "/admin/transport", icon: BusIcon },
  { name: "Natural Resources", href: "/admin/natural-resources", icon: TreesIcon },
  { name: "Sanitation", href: "/admin/sanitation", icon: TrashIcon },
]

const portalRoutes = [
  { name: "Service Catalog", href: "/portal", icon: SearchIcon },
  { name: "Apply for License", href: "/portal/licenses", icon: FileTextIcon },
  { name: "Apply for Permit", href: "/portal/permits", icon: ShieldIcon },
  { name: "Street Parking", href: "/portal/parking", icon: ParkingCircleIcon },
  { name: "Property Services", href: "/portal/property", icon: BuildingIcon },
  { name: "Transport Licensing", href: "/portal/transport", icon: BusIcon },
  { name: "Payments", href: "/portal/payments", icon: CreditCardIcon },
  { name: "My Applications", href: "/portal/applications", icon: FileTextIcon },
  { name: "Profile", href: "/portal/profile", icon: UserIcon },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    navigate({ to: href })
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search pages..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Admin Portal">
          {adminRoutes.map((r) => (
            <CommandItem key={r.href} onSelect={() => go(r.href)}>
              <r.icon className="mr-2 size-4" />
              {r.name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Citizen Portal">
          {portalRoutes.map((r) => (
            <CommandItem key={r.href} onSelect={() => go(r.href)}>
              <r.icon className="mr-2 size-4" />
              {r.name}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}

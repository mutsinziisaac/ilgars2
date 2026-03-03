import { createFileRoute, Link } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { getApplications } from "@/data/licenses"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate } from "@/lib/format"
import {
  FileTextIcon, ShieldCheckIcon, ParkingCircleIcon, BuildingIcon,
  BusIcon, CreditCardIcon, TreesIcon, TrashIcon,
  SearchIcon, ArrowRightIcon,
} from "lucide-react"

export const Route = createFileRoute("/portal/")({ component: PortalHome })

const services = [
  { title: "Apply for License", description: "Trade, food, market, and other business licenses", icon: FileTextIcon, href: "/portal/licenses" },
  { title: "Apply for Permit", description: "Building, events, signs, and other permits", icon: ShieldCheckIcon, href: "/portal/permits" },
  { title: "Street Parking", description: "Map-based tickets, wallet & subscriptions", icon: ParkingCircleIcon, href: "/portal/parking" },
  { title: "Property Services", description: "Registration, rent, and transfers", icon: BuildingIcon, href: "/portal/property" },
  { title: "Transport Licensing", description: "PSV, boda boda, and route licensing", icon: BusIcon, href: "/portal/transport" },
  { title: "Make a Payment", description: "Pay bills and view receipts", icon: CreditCardIcon, href: "/portal/payments" },
  { title: "Natural Resources", description: "Resource registration and royalties", icon: TreesIcon, href: "/portal/natural-resources" },
  { title: "Sanitation", description: "Waste collection and sewage services", icon: TrashIcon, href: "/portal/sanitation" },
]

function PortalHome() {
  const { isAuthenticated, user, country } = useAuth()
  const [trackRef, setTrackRef] = useState("")
  const recentApps = isAuthenticated ? getApplications({ country }).slice(0, 3) : []

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-10">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-portal-primary p-8 sm:p-10 text-white">
        {/* Radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(0.62_0.17_155/0.4),transparent_60%)]" />
        {/* Soft orb */}
        <div className="absolute top-0 right-0 size-72 translate-x-24 -translate-y-16 rounded-full bg-white/5 blur-3xl" />
        {/* Dot grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,white_0.5px,transparent_0.5px)] [background-size:20px_20px] opacity-[0.07]" />
        {/* Adinkra-inspired geometric accents */}
        <div className="absolute -right-6 -bottom-6 size-40 rounded-full border-[3px] border-white/10" />
        <div className="absolute -right-2 -bottom-2 size-28 rounded-full border-[2px] border-dashed border-white/8" />
        <div className="absolute right-24 -top-4 size-20 rounded-full border-[2px] border-white/8" />
        {/* Diagonal kente stripe */}
        <div
          className="absolute -right-10 top-0 bottom-0 w-32 opacity-[0.06] rotate-12"
          style={{
            background: `repeating-linear-gradient(180deg, oklch(0.72 0.16 85) 0px, oklch(0.72 0.16 85) 6px, oklch(0.55 0.22 30) 6px, oklch(0.55 0.22 30) 12px, transparent 12px, transparent 18px)`,
          }}
        />
        <div className="relative">
          <h1 className="text-2xl font-bold sm:text-3xl tracking-tight">
            {isAuthenticated ? `Welcome back, ${user?.name.split(" ")[0]}` : "Welcome to ILGARS"}
          </h1>
          <p className="mt-2 text-white/70 max-w-xl leading-relaxed">
            Access government services online. Apply for licenses, manage property, make payments, and more.
          </p>
        </div>
      </div>

      {/* Track Application */}
      <Card className="border-portal-primary/15 shadow-sm">
        <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 flex-1">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-portal-primary/10">
              <SearchIcon className="size-4 text-portal-primary" />
            </div>
            <div>
              <p className="font-semibold text-sm">Track Your Application</p>
              <p className="text-muted-foreground text-xs">Enter your reference number to check status</p>
            </div>
          </div>
          <div className="flex gap-2 flex-1">
            <Input placeholder="e.g. APP-UG-000001" value={trackRef} onChange={(e) => setTrackRef(e.target.value)} className="focus-visible:ring-portal-primary/30 focus-visible:border-portal-primary/50" />
            <Button asChild disabled={!trackRef} className="bg-portal-primary hover:bg-portal-primary-hover text-white">
              <Link to={`/portal/licenses/${trackRef}`}>Track</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Service Cards */}
      <div>
        <h2 className="text-lg font-bold mb-4">Available Services</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((svc) => (
            <Link key={svc.title} to={svc.href}>
              <Card className="group relative overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer h-full border-transparent hover:border-portal-primary/20">
                <div className="absolute bottom-0 inset-x-0 h-0.5 bg-portal-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <CardContent className="flex items-start gap-3 p-4">
                  <div className="rounded-lg p-2.5 bg-portal-primary/8 text-portal-primary group-hover:bg-portal-primary group-hover:text-white transition-colors">
                    <svc.icon className="size-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm group-hover:text-portal-primary transition-colors">{svc.title}</p>
                    <p className="text-muted-foreground text-xs mt-0.5 leading-relaxed">{svc.description}</p>
                  </div>
                  <ArrowRightIcon className="size-4 text-portal-primary opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all mt-1 shrink-0" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      {isAuthenticated && recentApps.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">My Recent Activity</h2>
            <Link to="/portal/licenses" className="text-xs font-medium text-portal-primary hover:text-portal-primary-hover transition-colors">
              View all →
            </Link>
          </div>
          <div className="space-y-2">
            {recentApps.map((app) => (
              <Card key={app.id} className="group hover:border-portal-primary/20 transition-colors">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-portal-primary/8">
                    <FileTextIcon className="size-4 text-portal-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{app.typeName}</p>
                    <p className="text-muted-foreground text-xs font-mono">{app.referenceNumber} · {formatDate(app.submittedDate)}</p>
                  </div>
                  <StatusBadge status={app.status} />
                  <Button variant="ghost" size="sm" asChild className="text-portal-primary hover:text-portal-primary-hover hover:bg-portal-primary/8">
                    <Link to={`/portal/licenses/${app.id}`}>View</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

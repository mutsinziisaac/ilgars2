import { createFileRoute, Link } from "@tanstack/react-router"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { getApplications } from "@/data/licenses"
import { StatusBadge } from "@/components/shared/status-badge"
import { formatDate } from "@/lib/format"
import { CityIllustration } from "@/components/city-illustration"
import {
  FileTextIcon, ShieldCheckIcon, ParkingCircleIcon, BuildingIcon,
  BusIcon, TreesIcon, TrashIcon,
  ArrowRightIcon, AlertCircleIcon, SearchIcon,
} from "lucide-react"

export const Route = createFileRoute("/portal/")({ component: PortalHome })

const services = [
  { title: "Licenses", description: "Trade, food, market & business", icon: FileTextIcon, href: "/portal/licenses" },
  { title: "Permits", description: "Building, events & signs", icon: ShieldCheckIcon, href: "/portal/permits" },
  { title: "Parking", description: "Tickets & subscriptions", icon: ParkingCircleIcon, href: "/portal/parking" },
  { title: "Property", description: "Registration, rent & transfers", icon: BuildingIcon, href: "/portal/property" },
  { title: "Transport", description: "Chapa, taxi & route licenses", icon: BusIcon, href: "/portal/transport" },
  { title: "Natural Resources", description: "Registration & royalties", icon: TreesIcon, href: "/portal/natural-resources" },
  { title: "Sanitation", description: "Waste & sewage services", icon: TrashIcon, href: "/portal/sanitation" },
]

function PortalHome() {
  const { isAuthenticated, user, country } = useAuth()
  const allApps = isAuthenticated ? getApplications({ country }) : []
  const recentApps = allApps.slice(0, 3)

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-8 space-y-8">

        {/* Welcome banner with illustration */}
        <div className="relative overflow-hidden rounded-2xl bg-portal-primary text-white">
          <div className="relative flex items-center gap-8 p-8 sm:p-10">
            <div className="flex-1">
              <p className="text-white/50 text-xs font-medium uppercase tracking-widest mb-1">Citizen Portal</p>
              <h1 className="text-2xl font-bold sm:text-3xl tracking-tight">
                {isAuthenticated ? <>Welcome back, <span className="text-[oklch(0.72_0.16_85)]">{user?.name.split(" ")[0]}</span></> : "Welcome to ILGARS"}
              </h1>
              <p className="mt-2 text-white/60 max-w-md text-sm leading-relaxed">
                Your one-stop portal for government services. Apply, pay, and track — all in one place.
              </p>

            </div>
            <CityIllustration className="hidden lg:block w-52 h-36 opacity-80" accent="#D4A017" />
          </div>
        </div>

        {/* Service grid */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-lg font-bold">Services</h2>
            <div className="flex-1" />
            <div className="relative w-52">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input placeholder="Search services..." className="w-full rounded-lg border border-border bg-card py-1.5 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-portal-primary/30 transition-all" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {services.map((svc) => {
              const a = { border: "oklch(0.52 0.17 155)", bg: "oklch(0.52 0.17 155 / 0.08)", bgHover: "oklch(0.52 0.17 155 / 0.15)", icon: "oklch(0.40 0.14 155)" }
              return (
                <Link key={svc.title} to={svc.href}>
                  <Card className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer h-full border-transparent">
                    <div
                      className="absolute bottom-0 left-0 right-0 h-2 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `repeating-linear-gradient(90deg, oklch(0.55 0.20 145) 0px, oklch(0.55 0.20 145) 8px, oklch(0.55 0.22 30) 8px, oklch(0.55 0.22 30) 16px, oklch(0.72 0.16 85) 16px, oklch(0.72 0.16 85) 24px, transparent 24px, transparent 28px)`,
                      }}
                    />
                    <CardContent className="relative flex flex-col items-center p-6 text-center">
                      <div className="relative mb-4 flex items-center justify-center">
                        <div
                          className="absolute size-16 rounded-full opacity-20 transition-all duration-500 group-hover:opacity-40 group-hover:rotate-45 group-hover:scale-110"
                          style={{ border: `2px dashed ${a.border}` }}
                        />
                        <div
                          className="absolute size-[3.25rem] transition-all duration-300 group-hover:scale-105"
                          style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%", background: `linear-gradient(135deg, ${a.bg}, ${a.bgHover})` }}
                        />
                        <div
                          className="relative z-10 flex size-11 items-center justify-center rounded-xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
                          style={{ background: `linear-gradient(145deg, ${a.border}, ${a.icon})` }}
                        >
                          <svc.icon className="size-5 text-white" strokeWidth={2.5} />
                        </div>
                      </div>
                      <h3 className="font-semibold">{svc.title}</h3>
                      <p className="text-muted-foreground mt-1 text-sm">{svc.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Recent Activity */}
        {isAuthenticated && recentApps.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Recent Activity</h2>
              <Link to="/portal/applications" className="text-xs font-semibold text-portal-primary hover:text-portal-primary-hover transition-colors flex items-center gap-1">
                View all <ArrowRightIcon className="size-3" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {recentApps.map((app) => {
                const isPending = app.status === "submitted" || app.status === "under_review"
                return (
                  <Link key={app.id} to={`/portal/licenses/${app.id}`}>
                    <Card className="group h-full border-border/50 bg-card shadow-sm overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-portal-primary/25">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex size-8 items-center justify-center rounded-lg bg-portal-primary/10">
                            <FileTextIcon className="size-4 text-portal-primary" />
                          </div>
                          <StatusBadge status={app.status} />
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{app.typeName}</p>
                          <p className="text-muted-foreground text-xs font-mono mt-0.5">{app.referenceNumber}</p>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{formatDate(app.submittedDate)}</span>
                          {isPending && (
                            <span className="flex items-center gap-1 text-amber-500">
                              <AlertCircleIcon className="size-3" /> Action needed
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

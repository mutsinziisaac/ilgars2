import { createFileRoute, Link } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { PropertyMap } from "@/components/shared/property-map"
import { BackButton } from "@/components/shared/back-button"
import { useAuth } from "@/lib/auth-context"
import { getProperties, getPropertyByTitle } from "@/data/properties"
import { formatCurrencyFull } from "@/lib/format"
import type { Property } from "@/data/types"
import {
  SearchIcon, FileTextIcon,
  KeyIcon, ArrowLeftRightIcon, MapPinIcon,
  BuildingIcon,
} from "lucide-react"

export const Route = createFileRoute("/portal/property/")({ component: PropertyPortal })

const KENTE = "repeating-linear-gradient(90deg, oklch(0.55 0.20 145) 0px, oklch(0.55 0.20 145) 8px, oklch(0.55 0.22 30) 8px, oklch(0.55 0.22 30) 16px, oklch(0.72 0.16 85) 16px, oklch(0.72 0.16 85) 24px, transparent 24px, transparent 28px)"
const ICON_STYLE = { border: "oklch(0.52 0.17 155)", bg: "oklch(0.52 0.17 155 / 0.08)", bgHover: "oklch(0.52 0.17 155 / 0.15)", icon: "oklch(0.40 0.14 155)" }

const authModules = [
  { title: "Registration", description: "Register a new property", icon: BuildingIcon, href: "/portal/property/register" },
  { title: "Ownership Titles", description: "Apply for property titles", icon: FileTextIcon, href: "/portal/property/titles" },
  { title: "Occupation Permits", description: "Apply for occupation permits", icon: KeyIcon, href: "/portal/property/occupation-permits" },
  { title: "Transfers", description: "Transfer property ownership", icon: ArrowLeftRightIcon, href: "/portal/property/transfers" },
]

function ServiceCard({ m, disabled }: { m: (typeof publicModules)[number]; disabled?: boolean }) {
  const a = ICON_STYLE
  return (
    <Card className={`group relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer h-full border-transparent ${disabled ? "opacity-50" : ""}`}>
      <div className="absolute bottom-0 left-0 right-0 h-1.5 opacity-60 transition-opacity duration-300 group-hover:opacity-100" style={{ background: KENTE }} />
      <CardContent className="relative flex flex-col items-center p-6 text-center">
        <div className="relative mb-4 flex items-center justify-center">
          <div className="absolute size-14 rounded-full opacity-20 transition-all duration-500 group-hover:opacity-40 group-hover:rotate-45 group-hover:scale-110" style={{ border: `2px dashed ${a.border}` }} />
          <div className="absolute size-11 transition-all duration-300 group-hover:scale-105" style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%", background: `linear-gradient(135deg, ${a.bg}, ${a.bgHover})` }} />
          <div className="relative z-10 flex size-10 items-center justify-center rounded-xl shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl" style={{ background: `linear-gradient(145deg, ${a.border}, ${a.icon})` }}>
            <m.icon className="size-5 text-white" strokeWidth={2.5} />
          </div>
        </div>
        <h3 className="font-semibold text-sm">{m.title}</h3>
        <p className="text-muted-foreground mt-1 text-xs">{m.description}</p>
      </CardContent>
    </Card>
  )
}

function PropertyPortal() {
  const { isAuthenticated, country } = useAuth()
  const [searchTitle, setSearchTitle] = useState("")
  const [searchResult, setSearchResult] = useState<Property | null>(null)
  const [searched, setSearched] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)

  const allProperties = getProperties(country)

  const handleSearch = () => {
    setSearched(true)
    const result = getPropertyByTitle(searchTitle) ?? null
    setSearchResult(result)
    setSelectedProperty(result)
  }

  return (
    <div className="min-h-screen bg-muted/40">
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div>
        <div className="flex items-center gap-3">
          <BackButton />
          <h1 className="text-2xl font-bold tracking-tight">Property Services</h1>
        </div>
        <p className="text-sm text-muted-foreground mt-1">Manage property registration, payments, permits, and transfers</p>
      </div>

      {/* Search */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-portal-primary mb-3">Search Property</p>
        <div className="relative group max-w-2xl">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground transition-colors group-focus-within:text-portal-primary" />
          <input
            type="text"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Search by title number, e.g. MPT-001-2019"
            className="w-full rounded-2xl border border-border bg-card py-3 pl-12 pr-24 text-sm shadow-sm transition-all duration-300 placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-portal-primary/30 focus:border-portal-primary/50 focus:shadow-lg focus:shadow-portal-primary/5"
          />
          <Button onClick={handleSearch} size="sm" className="absolute right-2 top-1/2 -translate-y-1/2 bg-portal-primary text-white hover:bg-portal-primary-hover rounded-xl">
            Search
          </Button>
        </div>
        {searched && (
          searchResult ? (
            <Card className="mt-4 max-w-2xl bg-portal-primary/[0.03] border-portal-primary/10">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold font-mono">{searchResult.titleNumber}</p>
                    <p className="text-sm mt-1">{searchResult.ownerName}</p>
                    <p className="text-muted-foreground text-xs flex items-center gap-1"><MapPinIcon className="size-3" />{searchResult.address}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <Badge variant="outline" className="capitalize">{searchResult.type.replace(/_/g, " ")}</Badge>
                    <StatusBadge status={searchResult.status} />
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-sm">
                  <div><p className="text-muted-foreground text-xs">Valuation</p><p className="font-semibold">{formatCurrencyFull(searchResult.valuation, country)}</p></div>
                  <div><p className="text-muted-foreground text-xs">Property Rent</p><p className="font-semibold">{formatCurrencyFull(searchResult.rentAmount, country)}/mo</p></div>
                  <div><p className="text-muted-foreground text-xs">Ground Rent</p><p className="font-semibold">{formatCurrencyFull(searchResult.groundRent, country)}/yr</p></div>
                  <div><p className="text-muted-foreground text-xs">Garbage Fee</p><p className="font-semibold">{formatCurrencyFull(searchResult.garbageFee, country)}/mo</p></div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <p className="text-center text-muted-foreground text-sm py-4 max-w-2xl">No property found with title "{searchTitle}"</p>
          )
        )}
      </div>

      {/* Map */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-portal-primary mb-3">Property Map</p>
        <Card className="overflow-hidden border-transparent shadow-md">
          <CardContent className="p-0">
            <PropertyMap properties={allProperties} selectedId={selectedProperty?.id ?? null} onSelect={(p) => { setSelectedProperty(p); setSearchTitle(p.titleNumber); setSearchResult(p); setSearched(true) }} />
          </CardContent>
        </Card>
      </div>

      {/* Property Management */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-portal-primary mb-1">Property Management</p>
        <p className="text-muted-foreground text-xs mb-4">{isAuthenticated ? "Manage your properties" : "Sign in to access these services"}</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {authModules.map((m) => (
            <Link key={m.href} to={isAuthenticated ? m.href : "/login"}>
              <ServiceCard m={m} disabled={!isAuthenticated} />
            </Link>
          ))}
        </div>
      </div>
    </div>
    </div>
  )
}

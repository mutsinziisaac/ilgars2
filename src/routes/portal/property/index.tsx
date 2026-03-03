import { createFileRoute, Link } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { PropertyMap } from "@/components/shared/property-map"
import { useAuth } from "@/lib/auth-context"
import { getProperties, getPropertyByTitle } from "@/data/properties"
import { formatCurrencyFull } from "@/lib/format"
import type { Property } from "@/data/types"
import {
  SearchIcon, BuildingIcon, ArrowRightIcon, FileTextIcon,
  HomeIcon, LandmarkIcon, KeyIcon, ArrowLeftRightIcon, TrashIcon, MapPinIcon,
} from "lucide-react"

export const Route = createFileRoute("/portal/property/")({ component: PropertyPortal })

const publicModules = [
  { title: "Property Rent", description: "Look up and pay property rent", icon: HomeIcon, href: "/portal/property/rent" },
  { title: "Ground Rent", description: "View and pay ground rent dues", icon: LandmarkIcon, href: "/portal/property/ground-rent" },
  { title: "Pay Garbage Fees", description: "Pay waste collection fees for your property", icon: TrashIcon, href: "/portal/property/garbage" },
]

const authModules = [
  { title: "Property Registration", description: "Register a new property", icon: BuildingIcon, href: "/portal/property/register" },
  { title: "Ownership Titles", description: "Apply for or view property ownership titles", icon: FileTextIcon, href: "/portal/property/titles" },
  { title: "Occupation Permits", description: "Apply for occupation permits", icon: KeyIcon, href: "/portal/property/occupation-permits" },
  { title: "Property Transfers", description: "Transfer property ownership and pay fees", icon: ArrowLeftRightIcon, href: "/portal/property/transfers" },
]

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
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Property Services</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage property registration, payments, permits, and transfers</p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div>
            <Label>Search by Title Number</Label>
            <div className="flex gap-2 mt-1">
              <Input value={searchTitle} onChange={(e) => setSearchTitle(e.target.value)} placeholder="e.g. KLA-001-2019" onKeyDown={(e) => e.key === "Enter" && handleSearch()} />
              <Button onClick={handleSearch}><SearchIcon className="size-4" /></Button>
            </div>
          </div>
          {searched && (
            searchResult ? (
              <Card className="bg-muted/50">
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
              <p className="text-center text-muted-foreground text-sm py-4">No property found with title "{searchTitle}"</p>
            )
          )}
        </CardContent>
      </Card>

      {/* Map */}
      <Card>
        <CardContent className="p-0 overflow-hidden rounded-xl">
          <PropertyMap properties={allProperties} selectedId={selectedProperty?.id ?? null} onSelect={(p) => { setSelectedProperty(p); setSearchTitle(p.titleNumber); setSearchResult(p); setSearched(true) }} />
        </CardContent>
      </Card>

      {/* Public modules — no login required */}
      <div>
        <h2 className="text-lg font-bold mb-1">Quick Services</h2>
        <p className="text-muted-foreground text-xs mb-3">No account required</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {publicModules.map((m) => (
            <Link key={m.href} to={m.href}>
              <Card className="group hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer h-full border-transparent hover:border-portal-primary/20">
                <CardContent className="flex items-start gap-3 p-4">
                  <div className="rounded-lg p-2.5 bg-portal-primary/8 text-portal-primary group-hover:bg-portal-primary group-hover:text-white transition-colors">
                    <m.icon className="size-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm group-hover:text-portal-primary transition-colors">{m.title}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">{m.description}</p>
                  </div>
                  <ArrowRightIcon className="size-4 text-portal-primary opacity-0 group-hover:opacity-100 transition-opacity mt-1 shrink-0" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Auth-required modules */}
      <div>
        <h2 className="text-lg font-bold mb-1">Property Management</h2>
        <p className="text-muted-foreground text-xs mb-3">{isAuthenticated ? "Manage your properties" : "Sign in to access these services"}</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {authModules.map((m) => (
            <Link key={m.href} to={isAuthenticated ? m.href : "/login"}>
              <Card className={`group hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer h-full border-transparent hover:border-portal-primary/20 ${!isAuthenticated ? "opacity-60" : ""}`}>
                <CardContent className="flex items-start gap-3 p-4">
                  <div className="rounded-lg p-2.5 bg-portal-primary/8 text-portal-primary group-hover:bg-portal-primary group-hover:text-white transition-colors">
                    <m.icon className="size-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm group-hover:text-portal-primary transition-colors">{m.title}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">{m.description}</p>
                  </div>
                  <ArrowRightIcon className="size-4 text-portal-primary opacity-0 group-hover:opacity-100 transition-opacity mt-1 shrink-0" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

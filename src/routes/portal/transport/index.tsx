import { createFileRoute, Link } from "@tanstack/react-router"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { useAuth } from "@/lib/auth-context"
import { getTransportLicenseTypes, getTransportLicenses } from "@/data/transport"
import { formatCurrencyFull, formatDate } from "@/lib/format"
import {
  BusIcon,
  ArrowRightIcon,
  SearchIcon,
  ClockIcon,
  FileTextIcon,
  CarTaxiFrontIcon,
  BikeIcon,
  TruckIcon,
} from "lucide-react"
import { useState } from "react"
import { BackButton } from "@/components/shared/back-button"

export const Route = createFileRoute("/portal/transport/")({ component: TransportPage })

const iconFromCode: Record<string, React.ElementType> = {
  bus: BusIcon,
  "car-taxi": CarTaxiFrontIcon,
  bike: BikeIcon,
  truck: TruckIcon,
}

function TransportPage() {
  const { country } = useAuth()
  const types = getTransportLicenseTypes(country)
  const licenses = getTransportLicenses(country)
  const [search, setSearch] = useState("")

  const filtered = types.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  )

  const getPriceLabel = (type: (typeof types)[number]) => {
    if (type.tonnageRates?.length) {
      return `From ${formatCurrencyFull(type.tonnageRates[0].fee, country)}`
    }

    return formatCurrencyFull(type.fixedFee, country)
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-2xl font-bold tracking-tight">Transport Licensing</h1>
          </div>
            <p className="text-sm text-muted-foreground mt-1">Apply for chapa, taxi, motorizada, and other transport licenses</p>
          </div>
          <div className="relative w-full sm:w-72">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search transport licenses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-border bg-card py-2 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-portal-primary/30 transition-all"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <SearchIcon className="size-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No licenses match "{search}"</p>
            <p className="text-sm mt-1">Try a different search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((type) => {
              const Icon = iconFromCode[type.icon] || FileTextIcon

              return (
                <Link
                  key={type.id}
                  to="/portal/transport/apply"
                  search={{ typeId: type.id }}
                  className="group relative flex flex-col rounded-2xl border border-border/50 bg-card shadow-sm overflow-hidden transition-all duration-300 hover:border-portal-primary/30 hover:shadow-xl hover:shadow-portal-primary/5 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-primary/30"
                >
                  <div className="h-1 bg-gradient-to-r from-portal-primary/60 via-portal-primary to-portal-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex flex-col flex-1 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex size-12 items-center justify-center rounded-xl bg-portal-primary/10 transition-colors duration-300 group-hover:bg-portal-primary">
                        <Icon className="size-5 text-portal-primary group-hover:text-white transition-colors duration-300" />
                      </div>
                      <Badge variant="outline" className="border-portal-primary/20 text-portal-primary text-[10px] uppercase tracking-wider font-semibold">
                        {type.frequency}
                      </Badge>
                    </div>

                    <h3 className="text-base font-semibold">{type.name}</h3>
                    <p className="mt-1 text-xl font-bold text-portal-primary">{getPriceLabel(type)}</p>

                    <p className="mt-1 text-xs text-muted-foreground flex items-center gap-1">
                      <ClockIcon className="size-3" />
                      Renews yearly
                    </p>

                    <p className="mt-3 text-xs text-muted-foreground leading-relaxed">
                      {type.description}
                      {type.tonnageRates?.length ? " Pricing depends on tons carried." : ""}
                    </p>

                    <div className="mt-4 flex-1">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-2">Requirements</p>
                      <div className="flex flex-wrap gap-1.5">
                        {type.attachments.slice(0, 3).map((a) => (
                          <span key={a} className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{a}</span>
                        ))}
                        {type.attachments.length > 3 && (
                          <span className="rounded-md bg-portal-primary/10 px-2 py-0.5 text-[11px] font-medium text-portal-primary">+{type.attachments.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <div className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-portal-primary px-4 py-2 text-sm font-medium text-portal-primary-foreground transition-colors group-hover:bg-portal-primary-hover">
                      Apply Now <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}

        {licenses.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3">Current Transport Licenses</h2>
            <div className="space-y-2">
              {licenses.map((lic) => (
                <Card key={lic.id} className="border-border/50 bg-card shadow-sm hover:border-portal-primary/20 transition-colors">
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-portal-primary/10">
                      <BusIcon className="size-4 text-portal-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{lic.licenseName}</p>
                      <p className="text-muted-foreground text-xs">{lic.vehicleReg} · {lic.route} · {lic.ownerName}</p>
                    </div>
                    <p className="text-xs text-muted-foreground hidden sm:block">Exp: {formatDate(lic.expiryDate)}</p>
                    <StatusBadge status={lic.status} />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

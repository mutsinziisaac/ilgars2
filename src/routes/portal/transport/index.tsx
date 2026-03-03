import { createFileRoute, Link } from "@tanstack/react-router"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { useAuth } from "@/lib/auth-context"
import { getTransportLicenseTypes, getTransportLicenses } from "@/data/transport"
import { formatCurrencyFull, formatDate } from "@/lib/format"
import { BusIcon, ArrowRightIcon } from "lucide-react"

export const Route = createFileRoute("/portal/transport/")({ component: TransportPage })

function TransportPage() {
  const { country } = useAuth()
  const types = getTransportLicenseTypes(country)
  const licenses = getTransportLicenses(country)

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-portal-primary/10">
            <BusIcon className="size-5 text-portal-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Transport Licensing</h1>
            <p className="text-muted-foreground text-sm">Apply for PSV, boda boda, and other transport licenses</p>
          </div>
        </div>
      </div>

      {/* License Type Catalog */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {types.map((type) => (
          <Card
            key={type.id}
            className="group relative overflow-hidden border-border/60 hover:border-portal-primary/40 hover:shadow-lg hover:shadow-portal-primary/5 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="absolute inset-x-0 top-0 h-0.5 bg-portal-primary/0 group-hover:bg-portal-primary transition-colors duration-300" />
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-[0.95rem] font-semibold">{type.name}</CardTitle>
                <Badge variant="outline" className="shrink-0 border-portal-primary/25 text-portal-primary text-[0.65rem] uppercase tracking-wider font-medium">{type.frequency}</Badge>
              </div>
              <CardDescription className="text-sm">
                Fee: {formatCurrencyFull(type.fixedFee, country)}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-xs leading-relaxed">{type.description}</p>
              <p className="text-muted-foreground text-xs">
                Required: {type.attachments.slice(0, 2).join(", ")}{type.attachments.length > 2 ? ` +${type.attachments.length - 2} more` : ""}
              </p>
              <Button className="w-full gap-1.5 bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover" asChild>
                <Link to="/portal/transport/apply" search={{ typeId: type.id }}>
                  Apply Now <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Current Licenses */}
      {licenses.length > 0 && (
        <div>
          <h2 className="text-lg font-bold mb-3">Current Transport Licenses</h2>
          <div className="space-y-2">
            {licenses.map((lic) => (
              <Card key={lic.id} className="group hover:border-portal-primary/20 transition-colors">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-portal-primary/8">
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
  )
}

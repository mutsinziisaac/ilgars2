import { createFileRoute, Link } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { StatusBadge } from "@/components/shared/status-badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { getIntegrations } from "@/data/integrations"
import { formatDateTime } from "@/lib/format"
import { FingerprintIcon, SmartphoneIcon, LandmarkIcon, MapPinIcon, ReceiptIcon, SettingsIcon } from "lucide-react"

export const Route = createFileRoute("/admin/integration/")({ component: IntegrationPage })

const iconMap: Record<string, typeof FingerprintIcon> = {
  identity: FingerprintIcon, payment: SmartphoneIcon, banking: LandmarkIcon, geospatial: MapPinIcon, tax: ReceiptIcon,
}

function IntegrationPage() {
  const { country } = useAuth()
  const integrations = getIntegrations(country)

  return (
    <div className="space-y-6">
      <PageHeader title="Integrations" description="Manage external system connections" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Integration" }]} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {integrations.map((int) => {
          const Icon = iconMap[int.type] ?? SettingsIcon
          const statusMap: Record<string, string> = { active: "connected", inactive: "disconnected", error: "disconnected", maintenance: "pending" }
          return (
            <Card key={int.id} className="hover:shadow-md transition-all">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2.5"><Icon className="size-5 text-primary" /></div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{int.name}</p>
                    <p className="text-xs text-muted-foreground capitalize">{int.type}</p>
                  </div>
                  <StatusBadge status={statusMap[int.status] ?? int.status} />
                </div>
                <p className="text-xs text-muted-foreground">Last sync: {formatDateTime(int.lastSync)}</p>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link to={`/admin/integration/${int.id}`}>Configure</Link>
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

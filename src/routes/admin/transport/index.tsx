import { createFileRoute } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { useAuth } from "@/lib/auth-context"
import { getTransportLicenses, getParkingZones } from "@/data/transport"
import { formatDate, formatCurrencyFull } from "@/lib/format"
import type { TransportLicense } from "@/data/types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export const Route = createFileRoute("/admin/transport/")({ component: TransportAdmin })

function TransportAdmin() {
  const { country } = useAuth()
  const licenses = getTransportLicenses(country)
  const zones = getParkingZones(country)

  const columns: Column<TransportLicense>[] = [
    { key: "vehicleReg", header: "Vehicle Reg", sortable: true },
    { key: "licenseName", header: "License Type" },
    { key: "ownerName", header: "Owner", sortable: true },
    { key: "route", header: "Route" },
    { key: "expiryDate", header: "Expiry", cell: (r) => formatDate(r.expiryDate), sortable: true },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Transport Management" description="Manage transport licenses and parking zones" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Transport" }]} />
      <Tabs defaultValue="licenses">
        <TabsList><TabsTrigger value="licenses">Transport Licenses</TabsTrigger><TabsTrigger value="parking">Parking Zones</TabsTrigger></TabsList>
        <TabsContent value="licenses" className="mt-4">
          <DataTable data={licenses} columns={columns} searchable />
        </TabsContent>
        <TabsContent value="parking" className="mt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {zones.map((z) => (
              <Card key={z.id}>
                <CardHeader><CardTitle className="text-sm">{z.name}</CardTitle></CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-sm"><span>Code</span><span className="font-mono">{z.code}</span></div>
                  <div className="flex justify-between text-sm"><span>Rate</span><span>{formatCurrencyFull(z.rate, country)}/hr</span></div>
                  <div><div className="flex justify-between text-xs text-muted-foreground mb-1"><span>Occupancy</span><span>{z.occupied}/{z.capacity}</span></div><Progress value={(z.occupied / z.capacity) * 100} className="h-2" /></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

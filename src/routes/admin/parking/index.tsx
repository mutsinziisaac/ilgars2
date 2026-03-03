import { createFileRoute } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"
import { getParkingZones } from "@/data/transport"
import { formatCurrency } from "@/lib/format"
import type { ParkingZone } from "@/data/types"

export const Route = createFileRoute("/admin/parking/")({ component: ParkingAdmin })

function ParkingAdmin() {
  const { country } = useAuth()
  const zones = getParkingZones(country)

  const columns: Column<ParkingZone>[] = [
    { key: "name", header: "Zone", sortable: true },
    { key: "code", header: "Code", cell: (r) => <span className="font-mono text-xs">{r.code}</span> },
    { key: "rate", header: "Rate", cell: (r) => formatCurrency(r.rate, country) },
    { key: "capacity", header: "Capacity", sortable: true },
    {
      key: "occupied",
      header: "Occupancy",
      cell: (r) => {
        const pct = Math.round((r.occupied / r.capacity) * 100)
        return (
          <div className="flex items-center gap-2">
            <Progress value={pct} className="h-2 w-20" />
            <span className="text-xs text-muted-foreground">{pct}%</span>
          </div>
        )
      },
      sortable: true,
    },
    {
      key: "status",
      header: "Status",
      cell: (r) => {
        const pct = r.occupied / r.capacity
        return <Badge variant="outline" className={`border-0 text-xs ${pct > 0.9 ? "bg-red-100 text-red-800" : pct > 0.7 ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}`}>{pct > 0.9 ? "Full" : pct > 0.7 ? "Busy" : "Available"}</Badge>
      },
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Parking Zones" description="Manage parking zones, rates, and occupancy" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Parking" }]} />
      <DataTable data={zones} columns={columns} searchable searchPlaceholder="Search zones..." />
    </div>
  )
}

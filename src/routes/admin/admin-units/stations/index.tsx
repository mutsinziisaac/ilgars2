import { createFileRoute, Link } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { getStations } from "@/data/stations"
import type { RevenueStation } from "@/data/types"
import { PlusIcon } from "lucide-react"
import { formatDate } from "@/lib/format"

export const Route = createFileRoute("/admin/admin-units/stations/")({
  component: StationsPage,
})

function StationsPage() {
  const { country } = useAuth()
  const stations = getStations(country)

  const columns: Column<RevenueStation>[] = [
    { key: "code", header: "Station Code", sortable: true },
    { key: "name", header: "Name", sortable: true },
    { key: "effectiveDate", header: "Effective Date", cell: (r) => formatDate(r.effectiveDate), sortable: true },
    { key: "adminUnitIds", header: "Admin Units", cell: (r) => String(r.adminUnitIds.length) },
    { key: "staffIds", header: "Staff", cell: (r) => String(r.staffIds.length) },
    {
      key: "actions",
      header: "",
      cell: (r) => (
        <Button variant="ghost" size="xs" asChild>
          <Link to={`/admin/admin-units/stations/${r.id}`}>Edit</Link>
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Revenue Stations"
        description="Manage revenue collection stations"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Admin Units", href: "/admin/admin-units" }, { label: "Stations" }]}
        actions={
          <Button asChild>
            <Link to="/admin/admin-units/stations/create"><PlusIcon className="mr-1 size-4" /> Add Station</Link>
          </Button>
        }
      />
      <DataTable data={stations} columns={columns} searchable searchPlaceholder="Search stations..." />
    </div>
  )
}

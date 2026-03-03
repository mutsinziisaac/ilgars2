import { createFileRoute } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { getProperties } from "@/data/properties"
import { formatCurrencyFull } from "@/lib/format"
import type { Property } from "@/data/types"

export const Route = createFileRoute("/admin/property/")({ component: PropertyAdmin })

function PropertyAdmin() {
  const { country } = useAuth()
  const properties = getProperties(country)

  const columns: Column<Property>[] = [
    { key: "titleNumber", header: "Title #", cell: (r) => <span className="font-mono text-xs">{r.titleNumber}</span>, sortable: true },
    { key: "ownerName", header: "Owner", sortable: true },
    { key: "address", header: "Address" },
    { key: "type", header: "Type", cell: (r) => <Badge variant="outline" className="capitalize text-xs">{r.type.replace(/_/g, " ")}</Badge> },
    { key: "valuation", header: "Valuation", cell: (r) => formatCurrencyFull(r.valuation, country), sortable: true },
    { key: "rentAmount", header: "Rent", cell: (r) => formatCurrencyFull(r.rentAmount, country) },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Property Registry" description="View and manage registered properties" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Properties" }]} />
      <DataTable data={properties} columns={columns} searchable searchPlaceholder="Search properties..." />
    </div>
  )
}

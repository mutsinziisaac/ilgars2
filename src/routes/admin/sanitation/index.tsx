import { createFileRoute } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { Badge } from "@/components/ui/badge"

export const Route = createFileRoute("/admin/sanitation/")({ component: SanitationAdmin })

interface SanitationRecord { id: string; requestNumber: string; type: string; address: string; requestor: string; schedule: string; status: string; date: string }

const records: SanitationRecord[] = [
  { id: "san-001", requestNumber: "SAN-2026-001", type: "Garbage Collection", address: "Plot 15, Nakasero, Kampala", requestor: "James Ochieng", schedule: "Mon/Wed/Fri", status: "active", date: "2026-01-15" },
  { id: "san-002", requestNumber: "SAN-2026-002", type: "Sewage Service", address: "Block 7, Kololo, Kampala", requestor: "Rose Namuli", schedule: "Monthly", status: "active", date: "2026-01-20" },
  { id: "san-003", requestNumber: "SAN-2026-003", type: "Skip Bin Rental", address: "Industrial Area, Kampala", requestor: "Acme Investments Ltd", schedule: "Weekly", status: "active", date: "2026-02-01" },
  { id: "san-004", requestNumber: "SAN-2026-004", type: "Drainage Clearance", address: "Kawempe, Kampala", requestor: "Local Council III", schedule: "One-time", status: "pending", date: "2026-02-20" },
  { id: "san-005", requestNumber: "SAN-2026-005", type: "Garbage Collection", address: "Nansana, Wakiso", requestor: "Diana Atim", schedule: "Tue/Thu/Sat", status: "active", date: "2026-02-10" },
  { id: "san-006", requestNumber: "SAN-2026-006", type: "Public Toilet Maintenance", address: "Owino Market, Kampala", requestor: "Market Association", schedule: "Daily", status: "under_review", date: "2026-02-25" },
]

function SanitationAdmin() {
  const columns: Column<SanitationRecord>[] = [
    { key: "requestNumber", header: "Request #", cell: (r) => <span className="font-mono text-xs">{r.requestNumber}</span>, sortable: true },
    { key: "type", header: "Type", cell: (r) => <Badge variant="outline" className="text-xs">{r.type}</Badge> },
    { key: "address", header: "Address" },
    { key: "requestor", header: "Requestor", sortable: true },
    { key: "schedule", header: "Schedule" },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Sanitation Management" description="Manage waste collection and sanitation services" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Sanitation" }]} />
      <DataTable data={records} columns={columns} searchable />
    </div>
  )
}

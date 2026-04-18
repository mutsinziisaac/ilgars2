import { createFileRoute } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { Badge } from "@/components/ui/badge"
import { TrashIcon, RecycleIcon, ClockIcon, CheckCircleIcon } from "lucide-react"

export const Route = createFileRoute("/admin/sanitation/")({ component: SanitationAdmin })

interface SanitationRecord { id: string; requestNumber: string; type: string; address: string; requestor: string; schedule: string; status: string; date: string }

const records: SanitationRecord[] = [
  { id: "san-001", requestNumber: "SAN-2026-001", type: "Garbage Collection", address: "Av. 25 de Setembro, Baixa, Maputo", requestor: "Carlos Mondlane", schedule: "Mon/Wed/Fri", status: "active", date: "2026-01-15" },
  { id: "san-002", requestNumber: "SAN-2026-002", type: "Sewage Service", address: "Rua da Resistência, Sommerschield, Maputo", requestor: "Maria Tembe", schedule: "Monthly", status: "active", date: "2026-01-20" },
  { id: "san-003", requestNumber: "SAN-2026-003", type: "Skip Bin Rental", address: "Zona Industrial, Matola", requestor: "Maputo Investimentos Lda", schedule: "Weekly", status: "active", date: "2026-02-01" },
  { id: "san-004", requestNumber: "SAN-2026-004", type: "Drainage Clearance", address: "Mercado do Xipamanine, Maputo", requestor: "Conselho Municipal de Maputo", schedule: "One-time", status: "pending", date: "2026-02-20" },
  { id: "san-005", requestNumber: "SAN-2026-005", type: "Garbage Collection", address: "Bairro de Fomento, Matola", requestor: "Rosa Cossa", schedule: "Tue/Thu/Sat", status: "active", date: "2026-02-10" },
  { id: "san-006", requestNumber: "SAN-2026-006", type: "Public Toilet Maintenance", address: "Mercado Central, Beira", requestor: "Associação do Mercado Central", schedule: "Daily", status: "under_review", date: "2026-02-25" },
]

const activeCount = records.filter((r) => r.status === "active").length
const pendingCount = records.filter((r) => r.status === "pending" || r.status === "under_review").length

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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={TrashIcon} label="Total Requests" value={String(records.length)} trend={12} accentColor="primary" />
        <StatCard icon={CheckCircleIcon} label="Active Services" value={String(activeCount)} trend={5} accentColor="accent" />
        <StatCard icon={ClockIcon} label="Pending Review" value={String(pendingCount)} accentColor="destructive" />
        <StatCard icon={RecycleIcon} label="Collection Rate" value="94%" trend={2.3} accentColor="chart-1" />
      </div>

      <DataTable data={records} columns={columns} searchable />
    </div>
  )
}

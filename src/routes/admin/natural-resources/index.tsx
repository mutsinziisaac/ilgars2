import { createFileRoute } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { Badge } from "@/components/ui/badge"

export const Route = createFileRoute("/admin/natural-resources/")({ component: NaturalResourcesAdmin })

interface Resource { id: string; registrationNumber: string; type: string; holder: string; location: string; royaltyRate: string; status: string; expiryDate: string }

const resources: Resource[] = [
  { id: "nr-001", registrationNumber: "NR-2024-001", type: "Sand Mining", holder: "Costa do Índico Areias Lda", location: "Distrito de Marracuene", royaltyRate: "5% of output", status: "active", expiryDate: "2026-12-31" },
  { id: "nr-002", registrationNumber: "NR-2024-002", type: "Stone Quarry", holder: "Pedreiras de Manica", location: "Distrito de Vanduzi", royaltyRate: "MZN 250/ton", status: "active", expiryDate: "2027-06-30" },
  { id: "nr-003", registrationNumber: "NR-2023-008", type: "Timber Harvesting", holder: "Florestas do Zambeze", location: "Distrito de Mocuba", royaltyRate: "8% of sales", status: "active", expiryDate: "2026-03-15" },
  { id: "nr-004", registrationNumber: "NR-2024-005", type: "Clay Mining", holder: "Cerâmica da Matola", location: "Matola Industrial", royaltyRate: "3% of output", status: "under_review", expiryDate: "2026-09-30" },
  { id: "nr-005", registrationNumber: "NR-2023-012", type: "Sand Mining", holder: "Areias do Save", location: "Distrito de Inharrime", royaltyRate: "5% of output", status: "expired", expiryDate: "2025-12-31" },
]

function NaturalResourcesAdmin() {
  const columns: Column<Resource>[] = [
    { key: "registrationNumber", header: "Reg #", cell: (r) => <span className="font-mono text-xs">{r.registrationNumber}</span>, sortable: true },
    { key: "type", header: "Type", cell: (r) => <Badge variant="outline" className="text-xs">{r.type}</Badge> },
    { key: "holder", header: "Holder", sortable: true },
    { key: "location", header: "Location" },
    { key: "royaltyRate", header: "Royalty Rate" },
    { key: "expiryDate", header: "Expiry", sortable: true },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Natural Resources" description="Resource registrations and royalties" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Natural Resources" }]} />
      <DataTable data={resources} columns={columns} searchable />
    </div>
  )
}

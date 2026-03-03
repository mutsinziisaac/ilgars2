import { createFileRoute } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { useAuth } from "@/lib/auth-context"
import { getPayments } from "@/data/payments"
import { formatCurrency, formatDate } from "@/lib/format"
import type { Payment } from "@/data/types"
import { Badge } from "@/components/ui/badge"

export const Route = createFileRoute("/admin/payments/")({ component: PaymentsAdmin })

const TYPE_LABELS: Record<string, string> = {
  license: "License", property_rent: "Property Rent", ground_rent: "Ground Rent", parking: "Parking", transport: "Transport",
}

function PaymentsAdmin() {
  const { country } = useAuth()
  const payments = getPayments({ country })

  const columns: Column<Payment>[] = [
    { key: "referenceNumber", header: "Reference", cell: (r) => <span className="font-mono text-xs">{r.referenceNumber}</span>, sortable: true },
    { key: "payerName", header: "Payer", sortable: true },
    { key: "type", header: "Type", cell: (r) => <Badge variant="secondary" className="text-xs font-normal">{TYPE_LABELS[r.type] ?? r.type}</Badge> },
    { key: "amount", header: "Amount", cell: (r) => formatCurrency(r.amount, country), sortable: true },
    { key: "method", header: "Method", cell: (r) => <span className="text-xs capitalize">{r.method.replace(/_/g, " ")}</span> },
    { key: "date", header: "Date", cell: (r) => formatDate(r.date), sortable: true },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
    { key: "receiptNumber", header: "Receipt", cell: (r) => r.receiptNumber ? <span className="font-mono text-xs">{r.receiptNumber}</span> : <span className="text-xs text-muted-foreground">—</span> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Payments" description="View and manage all payment transactions" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Payments" }]} />
      <DataTable
        data={payments}
        columns={columns}
        searchable
        searchPlaceholder="Search by reference or payer..."
        filters={[
          { key: "type", label: "Type", options: Object.entries(TYPE_LABELS).map(([value, label]) => ({ value, label })) },
          { key: "status", label: "Status", options: [{ value: "completed", label: "Completed" }, { value: "pending", label: "Pending" }, { value: "failed", label: "Failed" }, { value: "refunded", label: "Refunded" }] },
        ]}
      />
    </div>
  )
}

import { createFileRoute, Link } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { getLicenseTypes } from "@/data/licenses"
import type { LicenseType } from "@/data/types"
import { PlusIcon } from "lucide-react"
import { formatCurrencyFull } from "@/lib/format"
import { useAuth } from "@/lib/auth-context"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/licensing/")({
  component: LicensingPage,
})

function LicensingPage() {
  const { country } = useAuth()
  const types = getLicenseTypes()

  const columns: Column<LicenseType>[] = [
    { key: "code", header: "Code", sortable: true },
    { key: "name", header: "Name", sortable: true },
    {
      key: "category",
      header: "Category",
      cell: (r) => (
        <Badge variant="outline" className={r.category === "license" ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-0" : "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 border-0"}>
          {r.category === "license" ? "License" : "Permit"}
        </Badge>
      ),
    },
    {
      key: "feeType",
      header: "Fee Type",
      cell: (r) => r.feeType === "fixed" ? formatCurrencyFull(r.fixedFee ?? 0, country) : "Turnover-based",
    },
    { key: "frequency", header: "Frequency", cell: (r) => r.frequency.charAt(0).toUpperCase() + r.frequency.slice(1) },
    {
      key: "active",
      header: "Active",
      cell: (r) => <Switch defaultChecked={r.active} onCheckedChange={() => toast.success(`${r.name} ${r.active ? "deactivated" : "activated"}`)} />,
    },
    {
      key: "actions",
      header: "",
      cell: (r) => (
        <Button variant="ghost" size="xs" asChild>
          <Link to={`/admin/licensing/${r.id}`}>Edit</Link>
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="License & Permit Types"
        description="Configure license and permit types"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Licensing Config" }]}
        actions={
          <Button asChild>
            <Link to="/admin/licensing/create"><PlusIcon className="mr-1 size-4" /> Create Type</Link>
          </Button>
        }
      />
      <DataTable data={types} columns={columns} searchable searchPlaceholder="Search license types..." />
    </div>
  )
}

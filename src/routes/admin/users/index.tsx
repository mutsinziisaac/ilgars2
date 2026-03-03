import { createFileRoute, Link } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { getStaff } from "@/data/users"
import type { StaffUser } from "@/data/types"
import { formatDateTime } from "@/lib/format"
import { PlusIcon } from "lucide-react"

export const Route = createFileRoute("/admin/users/")({ component: UsersPage })

function UsersPage() {
  const { country } = useAuth()
  const staff = getStaff(country)

  const columns: Column<StaffUser>[] = [
    { key: "name", header: "Name", sortable: true },
    { key: "email", header: "Email", sortable: true },
    { key: "role", header: "Role", cell: (r) => <Badge variant="outline">{r.role}</Badge> },
    { key: "station", header: "Station" },
    { key: "lastLogin", header: "Last Login", cell: (r) => formatDateTime(r.lastLogin), sortable: true },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
    { key: "actions", header: "", cell: (r) => <Button variant="ghost" size="xs" asChild><Link to={`/admin/users/${r.id}`}>Edit</Link></Button> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users & Staff"
        description="Manage staff accounts and permissions"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Users" }]}
        actions={
          <Button asChild><Link to="/admin/users/create"><PlusIcon className="mr-1 size-4" /> Add User</Link></Button>
        }
      />
      <DataTable data={staff} columns={columns} searchable searchPlaceholder="Search staff..." />
    </div>
  )
}

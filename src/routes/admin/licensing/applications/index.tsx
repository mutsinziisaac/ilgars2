import { createFileRoute, Link } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { getApplications } from "@/data/licenses"
import type { Application, ApplicationStatus } from "@/data/types"
import { formatDate } from "@/lib/format"
import { CheckIcon, XIcon, EyeIcon } from "lucide-react"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/licensing/applications/")({
  component: ApplicationsQueue,
})

const statusTabs: { label: string; value: ApplicationStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Submitted", value: "submitted" },
  { label: "Under Review", value: "under_review" },
  { label: "Inspection", value: "inspection_scheduled" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
]

function ApplicationsQueue() {
  const { country } = useAuth()
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | "all">("all")

  const apps = getApplications({
    country,
    status: statusFilter === "all" ? undefined : statusFilter,
  })

  const columns: Column<Application>[] = [
    { key: "referenceNumber", header: "Ref #", cell: (r) => <span className="font-mono text-xs">{r.referenceNumber}</span>, sortable: true },
    { key: "applicantName", header: "Applicant", sortable: true },
    { key: "typeName", header: "Type", sortable: true },
    { key: "submittedDate", header: "Date", cell: (r) => formatDate(r.submittedDate), sortable: true },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status} /> },
    { key: "assignedTo", header: "Assigned To", cell: (r) => r.assignedTo ?? "—" },
    {
      key: "actions",
      header: "",
      cell: (r) => (
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-xs" asChild>
            <Link to={`/admin/licensing/applications/${r.id}`}><EyeIcon className="size-3" /></Link>
          </Button>
          {r.status === "submitted" || r.status === "under_review" ? (
            <>
              <Button variant="ghost" size="icon-xs" onClick={() => toast.success(`${r.referenceNumber} approved`)}><CheckIcon className="size-3 text-emerald-500" /></Button>
              <Button variant="ghost" size="icon-xs" onClick={() => toast.success(`${r.referenceNumber} rejected`)}><XIcon className="size-3 text-destructive" /></Button>
            </>
          ) : null}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Applications Queue"
        description="Review and process applications"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Applications" }]}
      />
      <Tabs value={statusFilter} onValueChange={(v) => setStatusFilter(v as ApplicationStatus | "all")}>
        <TabsList>
          {statusTabs.map((t) => (
            <TabsTrigger key={t.value} value={t.value}>{t.label}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <DataTable data={apps} columns={columns} searchable searchPlaceholder="Search applications..." />
    </div>
  )
}

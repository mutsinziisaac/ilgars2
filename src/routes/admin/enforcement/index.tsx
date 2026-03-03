import { createFileRoute, Link } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { StatCard } from "@/components/shared/stat-card"
import { DataTable, type Column } from "@/components/shared/data-table"
import { StatusBadge } from "@/components/shared/status-badge"
import { EnforcementHeatMap } from "@/components/shared/enforcement-heat-map"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { getEnforcementCases } from "@/data/enforcement"
import type { EnforcementCase } from "@/data/types"
import { formatDate } from "@/lib/format"
import { ShieldIcon, CheckCircleIcon, ClockIcon, BarChart3Icon, EyeIcon, PlusIcon, MapIcon, TableIcon } from "lucide-react"

export const Route = createFileRoute("/admin/enforcement/")({ component: EnforcementPage })

function EnforcementPage() {
  const { country } = useAuth()
  const cases = getEnforcementCases({ country })
  const [view, setView] = useState<"table" | "map">("table")
  const active = cases.filter((c) => !["resolved", "closed"].includes(c.status)).length
  const resolved = cases.filter((c) => c.status === "resolved").length
  const pending = cases.filter((c) => c.status === "investigating").length

  const priorityColors: Record<string, string> = {
    low: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    high: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
    critical: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  }

  const columns: Column<EnforcementCase>[] = [
    { key: "caseNumber", header: "Case #", cell: (r) => <span className="font-mono text-xs">{r.caseNumber}</span>, sortable: true },
    { key: "type", header: "Type", cell: (r) => <span className="capitalize text-xs">{r.type.replace(/_/g, " ")}</span> },
    { key: "location", header: "Location" },
    { key: "officer", header: "Officer" },
    { key: "status", header: "Status", cell: (r) => <StatusBadge status={r.status === "notice_issued" ? "pending" : r.status === "investigating" ? "under_review" : r.status} /> },
    { key: "priority", header: "Priority", cell: (r) => <Badge variant="outline" className={`border-0 ${priorityColors[r.priority]}`}>{r.priority}</Badge> },
    { key: "date", header: "Date", cell: (r) => formatDate(r.date), sortable: true },
    { key: "actions", header: "", cell: (r) => <Button variant="ghost" size="icon-xs" asChild><Link to={`/admin/enforcement/${r.id}`}><EyeIcon className="size-3" /></Link></Button> },
  ]

  return (
    <div className="space-y-6">
      <PageHeader title="Enforcement" description="Monitor and manage enforcement cases" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Enforcement" }]} actions={<Button asChild><Link to="/admin/enforcement/new-offense"><PlusIcon className="mr-1 size-4" /> New Offense</Link></Button>} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <StatCard icon={ShieldIcon} label="Active Cases" value={String(active)} accentColor="primary" />
        <StatCard icon={CheckCircleIcon} label="Resolved" value={String(resolved)} accentColor="accent" />
        <StatCard icon={ClockIcon} label="Pending Visits" value={String(pending)} accentColor="chart-1" />
        <StatCard icon={BarChart3Icon} label="Compliance Rate" value={`${Math.round((resolved / (cases.length || 1)) * 100)}%`} accentColor="primary" />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 rounded-lg border p-1">
          <Button variant={view === "table" ? "default" : "ghost"} size="sm" onClick={() => setView("table")}><TableIcon className="mr-1 size-3.5" /> Table</Button>
          <Button variant={view === "map" ? "default" : "ghost"} size="sm" onClick={() => setView("map")}><MapIcon className="mr-1 size-3.5" /> Heat Map</Button>
        </div>
        {view === "map" && (
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {(["critical", "high", "medium", "low"] as const).map((p) => (
              <span key={p} className="flex items-center gap-1">
                <span className={`inline-block size-2.5 rounded-full ${p === "critical" ? "bg-red-600" : p === "high" ? "bg-orange-600" : p === "medium" ? "bg-amber-600" : "bg-blue-600"}`} />
                <span className="capitalize">{p}</span>
              </span>
            ))}
          </div>
        )}
      </div>
      {view === "table" ? (
        <DataTable data={cases} columns={columns} searchable searchPlaceholder="Search cases..." filters={[
          { key: "status", label: "Status", options: [{ label: "Investigating", value: "investigating" }, { label: "Notice Issued", value: "notice_issued" }, { label: "Resolved", value: "resolved" }, { label: "Escalated", value: "escalated" }] },
          { key: "priority", label: "Priority", options: [{ label: "Critical", value: "critical" }, { label: "High", value: "high" }, { label: "Medium", value: "medium" }, { label: "Low", value: "low" }] },
        ]} />
      ) : (
        <EnforcementHeatMap cases={cases} country={country} />
      )}
    </div>
  )
}

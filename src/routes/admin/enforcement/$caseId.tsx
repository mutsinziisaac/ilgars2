import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { StatusBadge } from "@/components/shared/status-badge"
import { Timeline } from "@/components/shared/timeline"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { getEnforcementCaseById } from "@/data/enforcement"
import { formatDate } from "@/lib/format"
import { toast } from "sonner"
import { MapPinIcon, UserIcon, CalendarIcon, AlertTriangleIcon } from "lucide-react"

export const Route = createFileRoute("/admin/enforcement/$caseId")({ component: CaseDetail })

function CaseDetail() {
  const { caseId } = Route.useParams()
  const navigate = useNavigate()
  const c = getEnforcementCaseById(caseId)

  if (!c) return <div className="p-6">Case not found</div>

  const timelineItems = c.timeline.map((t, i) => ({
    id: String(i),
    title: t.action,
    description: t.notes,
    timestamp: formatDate(t.date),
    actor: t.officer,
    status: i === c.timeline.length - 1 ? "active" as const : "complete" as const,
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        title={c.caseNumber}
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Enforcement", href: "/admin/enforcement" }, { label: c.caseNumber }]}
        actions={<StatusBadge status={c.status === "notice_issued" ? "pending" : c.status === "investigating" ? "under_review" : c.status} />}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-base">Case Details</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2"><AlertTriangleIcon className="size-4 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Type</p><p className="font-medium capitalize">{c.type.replace(/_/g, " ")}</p></div></div>
                <div className="flex items-center gap-2"><MapPinIcon className="size-4 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Location</p><p className="font-medium">{c.location}</p></div></div>
                <div className="flex items-center gap-2"><UserIcon className="size-4 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Officer</p><p className="font-medium">{c.officer}</p></div></div>
                <div className="flex items-center gap-2"><CalendarIcon className="size-4 text-muted-foreground" /><div><p className="text-xs text-muted-foreground">Date</p><p className="font-medium">{formatDate(c.date)}</p></div></div>
              </div>
              <p className="mt-4 text-sm">{c.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Evidence</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-muted rounded-lg aspect-square flex items-center justify-center text-muted-foreground text-xs">Photo {i}</div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Resolution</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Outcome</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select outcome" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compliance">Compliance Achieved</SelectItem>
                    <SelectItem value="fine">Fine Issued</SelectItem>
                    <SelectItem value="closure">Business Closure</SelectItem>
                    <SelectItem value="legal">Legal Action</SelectItem>
                    <SelectItem value="dismissed">Case Dismissed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label>Resolution Notes</Label><Textarea placeholder="Enter resolution details..." /></div>
              <Button onClick={() => { toast.success("Case resolved"); navigate({ to: "/admin/enforcement" }) }}>Resolve Case</Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader><CardTitle className="text-base">Action Timeline</CardTitle></CardHeader>
            <CardContent><Timeline items={timelineItems} /></CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

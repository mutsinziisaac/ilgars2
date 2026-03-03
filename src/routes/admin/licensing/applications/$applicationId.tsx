import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { PageHeader } from "@/components/shared/page-header"
import { StatusBadge } from "@/components/shared/status-badge"
import { Timeline } from "@/components/shared/timeline"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { getApplicationById } from "@/data/licenses"
import { formatDate } from "@/lib/format"
import { CheckIcon, XIcon, MessageSquareIcon, UserCheckIcon, FileTextIcon, ClockIcon, UserIcon, MailIcon, PhoneIcon } from "lucide-react"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/licensing/applications/$applicationId")({
  component: ApplicationDetail,
})

function ApplicationDetail() {
  const { applicationId } = Route.useParams()
  const navigate = useNavigate()
  const app = getApplicationById(applicationId)

  if (!app) return <div className="p-6">Application not found</div>

  const timelineItems = app.workflowHistory.map((step) => ({
    id: step.id,
    title: step.title,
    description: step.notes,
    timestamp: formatDate(step.date),
    actor: step.actor,
    status: step.status === "completed" ? "complete" as const : step.status === "in_progress" ? "active" as const : "pending" as const,
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Application ${app.referenceNumber}`}
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Applications", href: "/admin/licensing/applications" }, { label: app.referenceNumber }]}
        actions={<StatusBadge status={app.status} />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader><CardTitle className="text-base">Applicant Details</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2"><UserIcon className="size-4 text-muted-foreground" /><div><p className="text-muted-foreground text-xs">Name</p><p className="font-medium">{app.applicantName}</p></div></div>
                <div className="flex items-center gap-2"><MailIcon className="size-4 text-muted-foreground" /><div><p className="text-muted-foreground text-xs">Email</p><p className="font-medium">{app.applicantEmail}</p></div></div>
                <div className="flex items-center gap-2"><PhoneIcon className="size-4 text-muted-foreground" /><div><p className="text-muted-foreground text-xs">Phone</p><p className="font-medium">{app.applicantPhone}</p></div></div>
                <div className="flex items-center gap-2"><FileTextIcon className="size-4 text-muted-foreground" /><div><p className="text-muted-foreground text-xs">National ID</p><p className="font-medium">{app.applicantId}</p></div></div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Application Info</CardTitle></CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-muted-foreground text-xs">Type</p><p className="font-medium">{app.typeName}</p></div>
                <div><p className="text-muted-foreground text-xs">Submitted</p><p className="font-medium">{formatDate(app.submittedDate)}</p></div>
                <div><p className="text-muted-foreground text-xs">Assigned To</p><p className="font-medium">{app.assignedTo ?? "Unassigned"}</p></div>
                <div><p className="text-muted-foreground text-xs">Reference</p><p className="font-medium font-mono">{app.referenceNumber}</p></div>
              </div>
              {app.notes && <div className="mt-4 p-3 bg-muted rounded-lg text-sm"><p className="text-muted-foreground text-xs mb-1">Notes</p>{app.notes}</div>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Actions</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Add Note</Label>
                <Textarea placeholder="Enter processing notes..." />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button className="gap-1" onClick={() => toast.success("Application approved")}><CheckIcon className="size-4" /> Approve</Button>
                <Button variant="destructive" className="gap-1" onClick={() => toast.success("Application rejected")}><XIcon className="size-4" /> Reject</Button>
                <Button variant="outline" className="gap-1" onClick={() => toast.success("More info requested")}><MessageSquareIcon className="size-4" /> Request Info</Button>
                <Button variant="outline" className="gap-1" onClick={() => toast.success("Inspector assigned")}><UserCheckIcon className="size-4" /> Assign Inspector</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Card>
            <CardHeader><CardTitle className="text-base">Workflow History</CardTitle></CardHeader>
            <CardContent>
              <Timeline items={timelineItems} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

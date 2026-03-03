import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Stepper } from "@/components/shared/stepper"
import { StatusBadge } from "@/components/shared/status-badge"
import { getApplicationById, getApplications } from "@/data/licenses"
import { formatDate } from "@/lib/format"
import { SearchIcon, FileTextIcon } from "lucide-react"

export const Route = createFileRoute("/portal/licenses/$licenseId")({
  component: LicenseTracker,
})

function LicenseTracker() {
  const { licenseId } = Route.useParams()
  const [searchRef, setSearchRef] = useState("")

  const app = getApplicationById(licenseId) ?? getApplications({ search: licenseId })[0]

  if (!app) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 space-y-6 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-portal-primary/10">
          <FileTextIcon className="size-7 text-portal-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Track Application</h1>
        <div className="flex gap-2">
          <Input placeholder="Enter reference number" value={searchRef} onChange={(e) => setSearchRef(e.target.value)} className="focus-visible:ring-portal-primary/40" />
          <Button className="bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"><SearchIcon className="size-4" /></Button>
        </div>
        <p className="text-muted-foreground text-sm">Application not found. Please check your reference number.</p>
      </div>
    )
  }

  const statusSteps = [
    { label: "Submitted" },
    { label: "Under Review" },
    { label: "Inspection" },
    { label: "Approved" },
    { label: "Issued" },
  ]
  const statusIndex = ["submitted", "under_review", "inspection_scheduled", "approved", "issued"].indexOf(app.status)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 space-y-8">
      <h1 className="text-2xl font-bold tracking-tight">Application Status</h1>
      <Stepper steps={statusSteps} currentStep={Math.max(0, statusIndex)} activeClassName={{ border: "border-portal-primary", bg: "bg-portal-primary", text: "text-portal-primary", line: "bg-portal-primary" }} />
      <Card className="border-border/60 shadow-sm overflow-hidden">
        <div className="h-0.5 bg-portal-primary" />
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-mono text-portal-primary">{app.referenceNumber}</CardTitle>
            <StatusBadge status={app.status} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-5 text-sm">
            <div className="space-y-0.5"><p className="text-muted-foreground text-xs">License Type</p><p className="font-medium">{app.typeName}</p></div>
            <div className="space-y-0.5"><p className="text-muted-foreground text-xs">Applicant</p><p className="font-medium">{app.applicantName}</p></div>
            <div className="space-y-0.5"><p className="text-muted-foreground text-xs">Submitted</p><p className="font-medium">{formatDate(app.submittedDate)}</p></div>
            <div className="space-y-0.5"><p className="text-muted-foreground text-xs">Assigned To</p><p className="font-medium">{app.assignedTo ?? "Pending"}</p></div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

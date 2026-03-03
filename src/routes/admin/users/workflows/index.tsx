import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { PlusIcon, TrashIcon, GripVerticalIcon, FileTextIcon, BuildingIcon, ShieldIcon } from "lucide-react"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/users/workflows/")({ component: WorkflowsPage })

const defaultWorkflows = [
  { id: "wf-1", name: "License Approval", icon: FileTextIcon, steps: [
    { name: "Document Verification", role: "Officer", required: true, autoAdvance: false },
    { name: "Premises Inspection", role: "Inspector", required: false, autoAdvance: false },
    { name: "Fee Assessment", role: "Officer", required: true, autoAdvance: true },
    { name: "Supervisor Approval", role: "Supervisor", required: true, autoAdvance: false },
    { name: "License Issuance", role: "Officer", required: true, autoAdvance: true },
  ]},
  { id: "wf-2", name: "Property Transfer", icon: BuildingIcon, steps: [
    { name: "Application Review", role: "Officer", required: true, autoAdvance: false },
    { name: "Title Verification", role: "Supervisor", required: true, autoAdvance: false },
    { name: "Valuation", role: "Inspector", required: true, autoAdvance: false },
    { name: "Stamp Duty Payment", role: "Officer", required: true, autoAdvance: true },
    { name: "Transfer Approval", role: "Admin", required: true, autoAdvance: false },
  ]},
  { id: "wf-3", name: "Enforcement Case", icon: ShieldIcon, steps: [
    { name: "Case Registration", role: "Officer", required: true, autoAdvance: true },
    { name: "Site Inspection", role: "Inspector", required: true, autoAdvance: false },
    { name: "Notice Issuance", role: "Officer", required: false, autoAdvance: false },
    { name: "Compliance Check", role: "Inspector", required: true, autoAdvance: false },
    { name: "Case Resolution", role: "Supervisor", required: true, autoAdvance: false },
  ]},
]

function WorkflowsPage() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>("wf-1")
  const [workflows] = useState(defaultWorkflows)

  const selected = workflows.find((w) => w.id === selectedWorkflow)

  return (
    <div className="space-y-6">
      <PageHeader title="Workflow Configuration" breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Users", href: "/admin/users" }, { label: "Workflows" }]} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-3">
          {workflows.map((wf) => (
            <Card key={wf.id} className={`cursor-pointer transition-all hover:shadow-md ${selectedWorkflow === wf.id ? "ring-2 ring-primary" : ""}`} onClick={() => setSelectedWorkflow(wf.id)}>
              <CardContent className="flex items-center gap-3 p-4">
                <div className="rounded-lg bg-primary/10 p-2"><wf.icon className="size-5 text-primary" /></div>
                <div><p className="font-semibold text-sm">{wf.name}</p><p className="text-xs text-muted-foreground">{wf.steps.length} steps</p></div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="lg:col-span-2">
          {selected ? (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">{selected.name}</CardTitle>
                <CardDescription>Configure workflow steps, roles, and auto-advance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {selected.steps.map((step, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg border p-3">
                    <GripVerticalIcon className="text-muted-foreground size-4 cursor-grab" />
                    <span className="bg-muted text-muted-foreground flex size-6 items-center justify-center rounded-full text-xs font-bold">{i + 1}</span>
                    <Input defaultValue={step.name} className="flex-1" />
                    <Input defaultValue={step.role} className="w-28" />
                    <label className="flex items-center gap-1 text-xs whitespace-nowrap"><Switch defaultChecked={step.required} />Req</label>
                    <label className="flex items-center gap-1 text-xs whitespace-nowrap"><Switch defaultChecked={step.autoAdvance} />Auto</label>
                    <Button variant="ghost" size="icon-xs"><TrashIcon className="size-3 text-destructive" /></Button>
                  </div>
                ))}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm"><PlusIcon className="mr-1 size-3" /> Add Step</Button>
                  <Button size="sm" onClick={() => toast.success("Workflow saved")}>Save Workflow</Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card><CardContent className="p-12 text-center text-muted-foreground">Select a workflow to configure</CardContent></Card>
          )}
        </div>
      </div>
    </div>
  )
}

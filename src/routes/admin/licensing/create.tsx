import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useState } from "react"
import { PageHeader } from "@/components/shared/page-header"
import { Stepper } from "@/components/shared/stepper"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { PlusIcon, TrashIcon } from "lucide-react"
import { toast } from "sonner"

export const Route = createFileRoute("/admin/licensing/create")({
  component: CreateLicenseType,
})

const wizardSteps = [
  { label: "Basic Info" },
  { label: "Fee Config" },
  { label: "Processing" },
  { label: "Attachments" },
  { label: "Review" },
]

function CreateLicenseType() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    category: "license" as "license" | "permit",
    code: "",
    name: "",
    frequency: "annual",
    feeType: "fixed" as "fixed" | "turnover",
    fixedFee: "",
    turnoverRanges: [{ min: "0", max: "5000000", fee: "100000" }],
    processingSteps: { inspection: false, verification: true, approval: true, autoApproved: false },
    applicantAttachments: [{ name: "National ID", required: true }],
    processingAttachments: [{ name: "Inspection Report", required: true }],
  })

  const addRange = () => {
    setForm((f) => ({ ...f, turnoverRanges: [...f.turnoverRanges, { min: "", max: "", fee: "" }] }))
  }
  const removeRange = (i: number) => {
    setForm((f) => ({ ...f, turnoverRanges: f.turnoverRanges.filter((_, idx) => idx !== i) }))
  }
  const addAttachment = (type: "applicantAttachments" | "processingAttachments") => {
    setForm((f) => ({ ...f, [type]: [...f[type], { name: "", required: true }] }))
  }
  const removeAttachment = (type: "applicantAttachments" | "processingAttachments", i: number) => {
    setForm((f) => ({ ...f, [type]: f[type].filter((_, idx) => idx !== i) }))
  }

  const handleSubmit = () => {
    toast.success(`${form.category === "license" ? "License" : "Permit"} type "${form.name}" created successfully`)
    navigate({ to: "/admin/licensing" })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create License/Permit Type"
        breadcrumbs={[{ label: "Admin", href: "/admin" }, { label: "Licensing", href: "/admin/licensing" }, { label: "Create" }]}
      />
      <Stepper steps={wizardSteps} currentStep={step} className="max-w-3xl" />

      <Card className="max-w-3xl">
        <CardContent className="pt-6">
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <Label>Type</Label>
                <RadioGroup value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v as "license" | "permit" }))} className="flex gap-4 mt-1">
                  <label className="flex items-center gap-2 text-sm"><RadioGroupItem value="license" /> License</label>
                  <label className="flex items-center gap-2 text-sm"><RadioGroupItem value="permit" /> Permit</label>
                </RadioGroup>
              </div>
              <div>
                <Label htmlFor="code">Code</Label>
                <Input id="code" value={form.code} onChange={(e) => setForm((f) => ({ ...f, code: e.target.value }))} placeholder="e.g. TL" />
              </div>
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="e.g. Trade License" />
              </div>
              <div>
                <Label>Frequency</Label>
                <Select value={form.frequency} onValueChange={(v) => setForm((f) => ({ ...f, frequency: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="annual">Annual</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="one-time">One-time</SelectItem>
                    <SelectItem value="event">Per Event</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <Label>Fee Type</Label>
                <RadioGroup value={form.feeType} onValueChange={(v) => setForm((f) => ({ ...f, feeType: v as "fixed" | "turnover" }))} className="flex gap-4 mt-1">
                  <label className="flex items-center gap-2 text-sm"><RadioGroupItem value="fixed" /> Fixed Amount</label>
                  <label className="flex items-center gap-2 text-sm"><RadioGroupItem value="turnover" /> Turnover-based</label>
                </RadioGroup>
              </div>
              {form.feeType === "fixed" ? (
                <div>
                  <Label htmlFor="fee">Fee Amount</Label>
                  <Input id="fee" type="number" value={form.fixedFee} onChange={(e) => setForm((f) => ({ ...f, fixedFee: e.target.value }))} placeholder="Enter amount" />
                </div>
              ) : (
                <div className="space-y-3">
                  <Label>Turnover Ranges</Label>
                  {form.turnoverRanges.map((range, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Input type="number" placeholder="Min" value={range.min} onChange={(e) => {
                        const updated = [...form.turnoverRanges]
                        updated[i] = { ...updated[i], min: e.target.value }
                        setForm((f) => ({ ...f, turnoverRanges: updated }))
                      }} className="w-32" />
                      <span className="text-muted-foreground text-sm">to</span>
                      <Input type="number" placeholder="Max" value={range.max} onChange={(e) => {
                        const updated = [...form.turnoverRanges]
                        updated[i] = { ...updated[i], max: e.target.value }
                        setForm((f) => ({ ...f, turnoverRanges: updated }))
                      }} className="w-32" />
                      <span className="text-muted-foreground text-sm">=</span>
                      <Input type="number" placeholder="Fee" value={range.fee} onChange={(e) => {
                        const updated = [...form.turnoverRanges]
                        updated[i] = { ...updated[i], fee: e.target.value }
                        setForm((f) => ({ ...f, turnoverRanges: updated }))
                      }} className="w-32" />
                      <Button variant="ghost" size="icon-xs" onClick={() => removeRange(i)}><TrashIcon className="size-3 text-destructive" /></Button>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" onClick={addRange}><PlusIcon className="mr-1 size-3" /> Add Range</Button>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <Label>Processing Steps</Label>
              <div className="space-y-3">
                <label className="flex items-center gap-2 text-sm"><Checkbox checked={form.processingSteps.verification} onCheckedChange={(v) => setForm((f) => ({ ...f, processingSteps: { ...f.processingSteps, verification: !!v } }))} /> Document Verification</label>
                <label className="flex items-center gap-2 text-sm"><Checkbox checked={form.processingSteps.inspection} onCheckedChange={(v) => setForm((f) => ({ ...f, processingSteps: { ...f.processingSteps, inspection: !!v } }))} /> Inspection Required</label>
                <label className="flex items-center gap-2 text-sm"><Checkbox checked={form.processingSteps.approval} onCheckedChange={(v) => setForm((f) => ({ ...f, processingSteps: { ...f.processingSteps, approval: !!v } }))} /> Manual Approval</label>
                <label className="flex items-center gap-2 text-sm"><Checkbox checked={form.processingSteps.autoApproved} onCheckedChange={(v) => setForm((f) => ({ ...f, processingSteps: { ...f.processingSteps, autoApproved: !!v } }))} /> Auto-Approved (no manual review)</label>
              </div>
              {form.processingSteps.autoApproved && (form.processingSteps.inspection || form.processingSteps.approval) && (
                <p className="text-destructive text-xs">Auto-Approved cannot be combined with Inspection or Manual Approval</p>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label>Applicant Attachments</Label>
                {form.applicantAttachments.map((att, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Input value={att.name} onChange={(e) => {
                      const updated = [...form.applicantAttachments]
                      updated[i] = { ...updated[i], name: e.target.value }
                      setForm((f) => ({ ...f, applicantAttachments: updated }))
                    }} placeholder="Attachment name" className="flex-1" />
                    <label className="flex items-center gap-1 text-xs"><Switch checked={att.required} onCheckedChange={(v) => {
                      const updated = [...form.applicantAttachments]
                      updated[i] = { ...updated[i], required: v }
                      setForm((f) => ({ ...f, applicantAttachments: updated }))
                    }} />{att.required ? "Required" : "Optional"}</label>
                    <Button variant="ghost" size="icon-xs" onClick={() => removeAttachment("applicantAttachments", i)}><TrashIcon className="size-3 text-destructive" /></Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={() => addAttachment("applicantAttachments")}><PlusIcon className="mr-1 size-3" /> Add</Button>
              </div>
              <div className="space-y-3">
                <Label>Processing Attachments</Label>
                {form.processingAttachments.map((att, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Input value={att.name} onChange={(e) => {
                      const updated = [...form.processingAttachments]
                      updated[i] = { ...updated[i], name: e.target.value }
                      setForm((f) => ({ ...f, processingAttachments: updated }))
                    }} placeholder="Attachment name" className="flex-1" />
                    <label className="flex items-center gap-1 text-xs"><Switch checked={att.required} onCheckedChange={(v) => {
                      const updated = [...form.processingAttachments]
                      updated[i] = { ...updated[i], required: v }
                      setForm((f) => ({ ...f, processingAttachments: updated }))
                    }} />{att.required ? "Required" : "Optional"}</label>
                    <Button variant="ghost" size="icon-xs" onClick={() => removeAttachment("processingAttachments", i)}><TrashIcon className="size-3 text-destructive" /></Button>
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={() => addAttachment("processingAttachments")}><PlusIcon className="mr-1 size-3" /> Add</Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Review Configuration</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground">Type:</span> <span className="font-medium capitalize">{form.category}</span></div>
                <div><span className="text-muted-foreground">Code:</span> <span className="font-medium">{form.code || "—"}</span></div>
                <div><span className="text-muted-foreground">Name:</span> <span className="font-medium">{form.name || "—"}</span></div>
                <div><span className="text-muted-foreground">Frequency:</span> <span className="font-medium capitalize">{form.frequency}</span></div>
                <div><span className="text-muted-foreground">Fee Type:</span> <span className="font-medium capitalize">{form.feeType}</span></div>
                <div><span className="text-muted-foreground">Processing:</span> <span className="font-medium">
                  {[form.processingSteps.verification && "Verification", form.processingSteps.inspection && "Inspection", form.processingSteps.approval && "Approval", form.processingSteps.autoApproved && "Auto-Approved"].filter(Boolean).join(", ") || "None"}
                </span></div>
              </div>
              <div className="text-sm">
                <span className="text-muted-foreground">Applicant Attachments:</span>
                <span className="font-medium ml-1">{form.applicantAttachments.filter((a) => a.name).map((a) => a.name).join(", ") || "None"}</span>
              </div>
            </div>
          )}

          <div className="flex justify-between pt-6 border-t mt-6">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
            {step < 4 ? (
              <Button onClick={() => setStep(step + 1)}>Next</Button>
            ) : (
              <Button onClick={handleSubmit}>Create {form.category === "license" ? "License" : "Permit"} Type</Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

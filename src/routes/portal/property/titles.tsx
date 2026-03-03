import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileUpload } from "@/components/shared/file-upload"
import { Stepper } from "@/components/shared/stepper"
import { useAuth } from "@/lib/auth-context"
import { CheckCircleIcon, ArrowLeftIcon } from "lucide-react"
import { Link, useNavigate } from "@tanstack/react-router"

export const Route = createFileRoute("/portal/property/titles")({ component: PropertyTitles })

const steps = [{ label: "Property Info" }, { label: "Documents" }, { label: "Payment" }, { label: "Confirm" }]

function PropertyTitles() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  if (!isAuthenticated) { navigate({ to: "/login" }); return null }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
          <CheckCircleIcon className="size-8 text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold">Title Application Submitted!</h1>
        <p className="text-muted-foreground">Reference: <span className="font-mono font-bold">TTL-{Date.now().toString(36).toUpperCase()}</span></p>
        <Button asChild><Link to="/portal/property">Back to Property</Link></Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon-sm" asChild><Link to="/portal/property"><ArrowLeftIcon className="size-4" /></Link></Button>
        <h1 className="text-2xl font-bold">Issuance of Property Ownership Title</h1>
      </div>
      <Stepper steps={steps} currentStep={step} />
      <Card>
        <CardContent className="pt-6 space-y-4">
          {step === 0 && (<>
            <div><Label>Existing Title Number (if any)</Label><Input placeholder="e.g. KLA-001-2019" /></div>
            <div><Label>Property Address</Label><Input placeholder="Full address" /></div>
            <div><Label>Property Type</Label><Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent><SelectItem value="residential">Residential</SelectItem><SelectItem value="commercial">Commercial</SelectItem><SelectItem value="industrial">Industrial</SelectItem><SelectItem value="mixed_use">Mixed Use</SelectItem><SelectItem value="agricultural">Agricultural</SelectItem></SelectContent></Select></div>
          </>)}
          {step === 1 && (<>
            <FileUpload label="Sale Agreement / Transfer Deed" accept=".pdf,.jpg" />
            <FileUpload label="Survey Plan" accept=".pdf,.jpg" />
            <FileUpload label="National ID" accept=".pdf,.jpg" />
            <FileUpload label="Passport Photo" accept=".jpg,.png" />
          </>)}
          {step === 2 && (
            <div className="text-center py-6"><p className="text-muted-foreground">Title processing fee will be calculated based on property valuation.</p></div>
          )}
          {step === 3 && (
            <div className="text-center py-6"><p className="text-muted-foreground">Review all details and submit your title application.</p></div>
          )}
          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
            {step < 3 ? <Button onClick={() => setStep(step + 1)}>Next</Button> : <Button onClick={() => setSubmitted(true)}>Submit Application</Button>}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileUpload } from "@/components/shared/file-upload"
import { Stepper } from "@/components/shared/stepper"
import { BackButton } from "@/components/shared/back-button"
import { useAuth } from "@/lib/auth-context"
import { formatCurrencyFull } from "@/lib/format"
import { PaymentForm } from "@/components/shared/payment-form"
import { CheckCircleIcon } from "lucide-react"
import { Link, useNavigate } from "@tanstack/react-router"

export const Route = createFileRoute("/portal/property/transfers")({ component: PropertyTransfers })

const TRANSFER_FEE_RATE = 0.04
const steps = [{ label: "Transfer Details" }, { label: "New Owner" }, { label: "Documents" }, { label: "Payment" }]

function PropertyTransfers() {
  const { isAuthenticated, country } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [propertyValue, setPropertyValue] = useState("")
  const [submitted, setSubmitted] = useState(false)

  if (!isAuthenticated) { navigate({ to: "/login" }); return null }

  const transferFee = Number(propertyValue) * TRANSFER_FEE_RATE || 0

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-portal-primary/10">
          <CheckCircleIcon className="size-10 text-portal-primary" />
        </div>
        <h1 className="text-2xl font-bold">Transfer Application Submitted!</h1>
        <p className="text-muted-foreground">Reference: <span className="font-mono font-bold">TRF-{Date.now().toString(36).toUpperCase()}</span></p>
        <Button className="bg-portal-primary text-white hover:bg-portal-primary-hover" asChild><Link to="/portal/property">Back to Property</Link></Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <BackButton />
        <div>
          <h1 className="text-2xl font-bold">Property Transfers</h1>
          <p className="text-sm text-muted-foreground">Step {step + 1} of {steps.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
        <Card className="h-fit lg:sticky lg:top-8 bg-muted/30 border-transparent">
          <CardContent className="p-4">
            <Stepper steps={steps} currentStep={step} />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 space-y-4">
            {step === 0 && (
              <div className="space-y-4">
                <div><Label>Current Title Number</Label><Input placeholder="e.g. KLA-001-2019" /></div>
                <div><Label>Property Address</Label><Input placeholder="Full address" /></div>
                <div><Label>Transfer Type</Label><Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent><SelectItem value="sale">Sale</SelectItem><SelectItem value="gift">Gift / Donation</SelectItem><SelectItem value="inheritance">Inheritance</SelectItem><SelectItem value="court_order">Court Order</SelectItem></SelectContent></Select></div>
                <div><Label>Property Value</Label><Input type="number" placeholder="Enter property value" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)} /></div>
                {transferFee > 0 && <p className="text-sm text-muted-foreground">Transfer fee (4%): <span className="font-semibold text-foreground">{formatCurrencyFull(transferFee, country)}</span></p>}
              </div>
            )}
            {step === 1 && (
              <div className="space-y-4">
                <div><Label>New Owner Full Name</Label><Input placeholder="Enter full name" /></div>
                <div><Label>National ID</Label><Input placeholder="Enter ID number" /></div>
                <div><Label>Phone</Label><Input placeholder="Phone number" /></div>
                <div><Label>Email</Label><Input type="email" placeholder="email@example.com" /></div>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <FileUpload label="Sale Agreement / Transfer Deed" accept=".pdf,.jpg" />
                <FileUpload label="Consent from Spouse (if applicable)" accept=".pdf,.jpg" />
                <FileUpload label="Current Title Deed" accept=".pdf,.jpg" />
                <FileUpload label="New Owner National ID" accept=".pdf,.jpg" />
              </div>
            )}
            {step === 3 && (
              transferFee > 0 ? (
                <PaymentForm amount={transferFee} country={country} description="Property Transfer Fee (4%)" onBack={() => setStep(2)} onComplete={() => setSubmitted(true)} />
              ) : (
                <div className="text-center py-8"><p className="text-muted-foreground">Please go back and enter the property value to calculate the transfer fee.</p></div>
              )
            )}
            {step < 3 && (
              <div className="flex justify-between pt-4 border-t">
                <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
                <Button className="bg-portal-primary text-white hover:bg-portal-primary-hover" onClick={() => setStep(step + 1)}>Next</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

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
import { formatCurrencyFull } from "@/lib/format"
import { PaymentForm } from "@/components/shared/payment-form"
import { CheckCircleIcon, ArrowLeftIcon } from "lucide-react"
import { Link, useNavigate } from "@tanstack/react-router"

export const Route = createFileRoute("/portal/property/transfers")({ component: PropertyTransfers })

const TRANSFER_FEE_RATE = 0.04 // 4% of property value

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
      <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
          <CheckCircleIcon className="size-8 text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold">Transfer Application Submitted!</h1>
        <p className="text-muted-foreground">Reference: <span className="font-mono font-bold">TRF-{Date.now().toString(36).toUpperCase()}</span></p>
        <Button asChild><Link to="/portal/property">Back to Property</Link></Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon-sm" asChild><Link to="/portal/property"><ArrowLeftIcon className="size-4" /></Link></Button>
        <h1 className="text-2xl font-bold">Property Transfers</h1>
      </div>
      <Stepper steps={steps} currentStep={step} />
      <Card>
        <CardContent className="pt-6 space-y-4">
          {step === 0 && (<>
            <div><Label>Current Title Number</Label><Input placeholder="e.g. KLA-001-2019" /></div>
            <div><Label>Property Address</Label><Input placeholder="Full address" /></div>
            <div><Label>Transfer Type</Label><Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent><SelectItem value="sale">Sale</SelectItem><SelectItem value="gift">Gift / Donation</SelectItem><SelectItem value="inheritance">Inheritance</SelectItem><SelectItem value="court_order">Court Order</SelectItem></SelectContent></Select></div>
            <div><Label>Property Value</Label><Input type="number" placeholder="Enter property value" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)} /></div>
            {transferFee > 0 && <p className="text-sm text-muted-foreground">Transfer fee (4%): <span className="font-semibold text-foreground">{formatCurrencyFull(transferFee, country)}</span></p>}
          </>)}
          {step === 1 && (<>
            <div><Label>New Owner Full Name</Label><Input placeholder="Enter full name" /></div>
            <div><Label>National ID</Label><Input placeholder="Enter ID number" /></div>
            <div><Label>Phone</Label><Input placeholder="Phone number" /></div>
            <div><Label>Email</Label><Input type="email" placeholder="email@example.com" /></div>
          </>)}
          {step === 2 && (<>
            <FileUpload label="Sale Agreement / Transfer Deed" accept=".pdf,.jpg" />
            <FileUpload label="Consent from Spouse (if applicable)" accept=".pdf,.jpg" />
            <FileUpload label="Current Title Deed" accept=".pdf,.jpg" />
            <FileUpload label="New Owner National ID" accept=".pdf,.jpg" />
          </>)}
          {step === 3 && (
            transferFee > 0 ? (
              <PaymentForm amount={transferFee} country={country} description="Property Transfer Fee (4%)" onBack={() => setStep(2)} onComplete={() => setSubmitted(true)} />
            ) : (
              <div className="text-center py-6"><p className="text-muted-foreground">Please go back and enter the property value to calculate the transfer fee.</p></div>
            )
          )}
          {step < 3 && (
            <div className="flex justify-between pt-4 border-t">
              <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
              <Button onClick={() => setStep(step + 1)}>Next</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

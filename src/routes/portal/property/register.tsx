import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { FileUpload } from "@/components/shared/file-upload"
import { Stepper } from "@/components/shared/stepper"
import { PropertyMap } from "@/components/shared/property-map"
import { useAuth } from "@/lib/auth-context"
import { CheckCircleIcon, ArrowLeftIcon, MapPinIcon } from "lucide-react"
import { Link, useNavigate } from "@tanstack/react-router"

export const Route = createFileRoute("/portal/property/register")({ component: RegisterProperty })

const steps = [{ label: "Location" }, { label: "Property Details" }, { label: "Owner Info" }, { label: "Documents" }, { label: "Confirm" }]

function RegisterProperty() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [pinned, setPinned] = useState<{ lat: number; lng: number } | null>(null)
  const refNumber = `PROP-${Date.now().toString(36).toUpperCase()}`

  if (!isAuthenticated) { navigate({ to: "/login" }); return null }

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
          <CheckCircleIcon className="size-8 text-emerald-600" />
        </div>
        <h1 className="text-2xl font-bold">Registration Submitted!</h1>
        <p className="text-muted-foreground">Reference: <span className="font-mono font-bold">{refNumber}</span></p>
        <Button asChild><Link to="/portal/property">Back to Property</Link></Button>
      </div>
    )
  }

  // Dummy marker for the pinned location so the map shows it
  const mapProperties = pinned ? [{ id: "new", titleNumber: "New Property", ownerName: "", address: "Pinned location", type: "residential" as const, valuation: 0, rentAmount: 0, groundRent: 0, garbageFee: 0, status: "active" as const, country: "UG" as const, lat: pinned.lat, lng: pinned.lng }] : []

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon-sm" asChild><Link to="/portal/property"><ArrowLeftIcon className="size-4" /></Link></Button>
        <h1 className="text-2xl font-bold">Register a Property</h1>
      </div>
      <Stepper steps={steps} currentStep={step} />
      <Card>
        <CardContent className="pt-6 space-y-4">
          {step === 0 && (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">Click on the map to pin the property location, or enter coordinates manually.</p>
              <div className="h-[350px] rounded-xl overflow-hidden border">
                <PropertyMap properties={mapProperties} selectedId={pinned ? "new" : null} onSelect={() => {}} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><Label>Latitude</Label><Input type="number" step="any" placeholder="e.g. 0.3163" value={pinned?.lat ?? ""} onChange={(e) => setPinned((prev) => ({ lat: Number(e.target.value), lng: prev?.lng ?? 0 }))} /></div>
                <div><Label>Longitude</Label><Input type="number" step="any" placeholder="e.g. 32.5822" value={pinned?.lng ?? ""} onChange={(e) => setPinned((prev) => ({ lat: prev?.lat ?? 0, lng: Number(e.target.value) }))} /></div>
              </div>
              {pinned && <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPinIcon className="size-3" /> Location pinned at {pinned.lat.toFixed(4)}, {pinned.lng.toFixed(4)}</p>}
            </div>
          )}
          {step === 1 && (<>
            <div><Label>Property Address</Label><Textarea placeholder="Full address of the property" /></div>
            <div><Label>Property Type</Label><Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger><SelectContent><SelectItem value="residential">Residential</SelectItem><SelectItem value="commercial">Commercial</SelectItem><SelectItem value="industrial">Industrial</SelectItem><SelectItem value="mixed_use">Mixed Use</SelectItem><SelectItem value="agricultural">Agricultural</SelectItem></SelectContent></Select></div>
            <div><Label>Estimated Value</Label><Input type="number" placeholder="Enter amount" /></div>
          </>)}
          {step === 2 && (<>
            <div><Label>Owner Full Name</Label><Input placeholder="Enter full name" /></div>
            <div><Label>National ID</Label><Input placeholder="Enter ID number" /></div>
            <div><Label>Phone</Label><Input placeholder="Phone number" /></div>
            <div><Label>Email</Label><Input type="email" placeholder="email@example.com" /></div>
          </>)}
          {step === 3 && (<>
            <FileUpload label="Title Deed / Land Agreement" accept=".pdf,.jpg" />
            <FileUpload label="Survey Plan" accept=".pdf,.jpg" />
            <FileUpload label="Owner National ID" accept=".pdf,.jpg" />
          </>)}
          {step === 4 && (
            <div className="text-center py-6"><p className="text-muted-foreground">Review all details and submit your property registration.</p></div>
          )}
          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous</Button>
            {step < 4 ? <Button onClick={() => setStep(step + 1)}>Next</Button> : <Button onClick={() => setSubmitted(true)}>Submit Registration</Button>}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

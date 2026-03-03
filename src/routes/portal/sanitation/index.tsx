import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { TrashIcon, RecycleIcon, DropletsIcon, CheckCircleIcon, SparklesIcon } from "lucide-react"
import { toast } from "sonner"

export const Route = createFileRoute("/portal/sanitation/")({ component: SanitationPortal })

const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

const services = [
  { title: "Garbage Collection", description: "Schedule regular waste pickup for residential and commercial properties", icon: TrashIcon, tag: "Most Popular" },
  { title: "Recycling Services", description: "Recyclable waste collection and sorting services", icon: RecycleIcon, tag: "Eco-Friendly" },
  { title: "Sewage Services", description: "Sewage pump-out, drainage clearance, and maintenance", icon: DropletsIcon, tag: "On Demand" },
]

function SanitationPortal() {
  const [submitted, setSubmitted] = useState(false)
  const [serviceType, setServiceType] = useState("")
  const [schedule, setSchedule] = useState("")

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-portal-primary/10">
          <CheckCircleIcon className="size-7 text-portal-primary" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Request Submitted!</h1>
        <p className="text-muted-foreground text-sm">We'll contact you within 2 business days to confirm your service schedule.</p>
        <Card className="border-border/60 shadow-sm overflow-hidden">
          <div className="h-0.5 bg-portal-primary" />
          <CardContent className="p-5 text-sm text-left space-y-3">
            <div className="flex justify-between"><span className="text-muted-foreground">Reference</span><span className="font-mono font-bold text-portal-primary">SAN-{Date.now().toString(36).toUpperCase()}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span className="font-medium capitalize">{serviceType.replace(/_/g, " ") || "—"}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Schedule</span><span className="font-medium capitalize">{schedule || "—"}</span></div>
          </CardContent>
        </Card>
        <Button className={BTN} onClick={() => { setSubmitted(false); setServiceType(""); setSchedule("") }}>Submit Another Request</Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-portal-primary/10">
            <SparklesIcon className="size-5 text-portal-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Sanitation Services</h1>
            <p className="text-muted-foreground text-sm">Request waste collection, recycling, and sewage services</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {services.map((svc) => (
          <Card
            key={svc.title}
            className="group relative overflow-hidden border-border/60 hover:border-portal-primary/40 hover:shadow-lg hover:shadow-portal-primary/5 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="absolute inset-x-0 top-0 h-0.5 bg-portal-primary/0 group-hover:bg-portal-primary transition-colors duration-300" />
            <CardContent className="flex flex-col items-center p-6 text-center space-y-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-portal-primary/10">
                <svc.icon className="size-6 text-portal-primary" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[0.95rem] font-semibold">{svc.title}</h3>
                <Badge variant="outline" className="border-portal-primary/25 text-portal-primary text-[0.65rem] uppercase tracking-wider font-medium">{svc.tag}</Badge>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">{svc.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border/60 shadow-sm overflow-hidden">
        <div className="h-0.5 bg-portal-primary" />
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Service Request</CardTitle>
          <CardDescription>Submit a new sanitation service request — no login required</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => { e.preventDefault(); toast.success("Request submitted!"); setSubmitted(true) }} className="space-y-4 max-w-lg">
            <div className="space-y-1.5">
              <Label>Service Type</Label>
              <Select value={serviceType} onValueChange={setServiceType}>
                <SelectTrigger className="focus-visible:ring-portal-primary/40"><SelectValue placeholder="Select service" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="garbage">Garbage Collection</SelectItem>
                  <SelectItem value="recycling">Recycling Services</SelectItem>
                  <SelectItem value="sewage">Sewage Services</SelectItem>
                  <SelectItem value="drainage">Drainage Clearance</SelectItem>
                  <SelectItem value="skip">Skip Bin Rental</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5"><Label>Full Name</Label><Input placeholder="Enter your name" required className="focus-visible:ring-portal-primary/40" /></div>
            <div className="space-y-1.5"><Label>Phone</Label><Input placeholder="Phone number" required className="focus-visible:ring-portal-primary/40" /></div>
            <div className="space-y-1.5"><Label>Address</Label><Input placeholder="Service location address" required className="focus-visible:ring-portal-primary/40" /></div>
            <div className="space-y-1.5">
              <Label>Preferred Schedule</Label>
              <Select value={schedule} onValueChange={setSchedule}>
                <SelectTrigger className="focus-visible:ring-portal-primary/40"><SelectValue placeholder="Select schedule" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="mwf">Mon / Wed / Fri</SelectItem>
                  <SelectItem value="tts">Tue / Thu / Sat</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="once">One-time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5"><Label>Additional Notes</Label><Textarea placeholder="Any special requirements..." className="focus-visible:ring-portal-primary/40" /></div>
            <Button type="submit" className={`w-full ${BTN}`}>Submit Request</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

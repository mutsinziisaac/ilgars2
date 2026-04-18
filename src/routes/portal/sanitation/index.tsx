import { createFileRoute } from "@tanstack/react-router"
import { useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { BackButton } from "@/components/shared/back-button"
import { toast } from "sonner"
import { TrashIcon, RecycleIcon, DropletsIcon, ContainerIcon, WrenchIcon, CheckCircleIcon, ArrowRightIcon, XIcon } from "lucide-react"

export const Route = createFileRoute("/portal/sanitation/")({ component: SanitationPortal })

const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

const services = [
  { id: "garbage", title: "Garbage Collection", description: "Regular waste pickup for residential and commercial properties", icon: TrashIcon, tag: "Most Popular", schedule: "Recurring" },
  { id: "recycling", title: "Recycling Services", description: "Recyclable waste collection and sorting services", icon: RecycleIcon, tag: "Eco-Friendly", schedule: "Recurring" },
  { id: "sewage", title: "Sewage Services", description: "Sewage pump-out, drainage clearance, and maintenance", icon: DropletsIcon, tag: "On Demand", schedule: "One-time" },
  { id: "sewage-line", title: "Connection to Sewage Line", description: "Request a new connection from your property to the municipal sewage line", icon: DropletsIcon, tag: "New Service", schedule: "One-time" },
  { id: "drainage", title: "Drainage Clearance", description: "Storm drain and channel maintenance services", icon: ContainerIcon, tag: "On Demand", schedule: "One-time" },
  { id: "skip", title: "Skip Bin Rental", description: "Temporary skip bin hire for construction and bulk waste", icon: ContainerIcon, tag: "Rental", schedule: "Flexible" },
  { id: "toilet", title: "Public Toilet Maintenance", description: "Cleaning and maintenance of public sanitation facilities", icon: WrenchIcon, tag: "Municipal", schedule: "Recurring" },
]

function SanitationPortal() {
  const [selected, setSelected] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [schedule, setSchedule] = useState("")
  const formRef = useRef<HTMLDivElement>(null)

  const selectedService = services.find((s) => s.id === selected)

  const handleSelect = (id: string) => {
    setSelected(id)
    setSubmitted(false)
    setSchedule("")
    setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100)
  }

  if (submitted && selectedService) {
    return (
      <div className="min-h-screen bg-muted/40">
        <div className="mx-auto max-w-lg px-4 py-16 text-center space-y-6">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-portal-primary/10">
            <CheckCircleIcon className="size-7 text-portal-primary" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Request Submitted!</h1>
          <p className="text-muted-foreground text-sm">We'll contact you within 2 business days to confirm your service schedule.</p>
          <Card className="border-border/50 shadow-sm overflow-hidden">
            <div className="h-1 bg-portal-primary" />
            <CardContent className="p-5 text-sm text-left space-y-3">
              <div className="flex justify-between"><span className="text-muted-foreground">Reference</span><span className="font-mono font-bold text-portal-primary">SAN-{Date.now().toString(36).toUpperCase()}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span className="font-medium">{selectedService.title}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Schedule</span><span className="font-medium capitalize">{schedule || "—"}</span></div>
            </CardContent>
          </Card>
          <Button className={BTN} onClick={() => { setSubmitted(false); setSelected(null); setSchedule("") }}>Submit Another Request</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
        <div>
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-2xl font-bold tracking-tight">Sanitation Services</h1>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Request waste collection, recycling, and sewage services</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc) => (
            <div
              key={svc.id}
              className="group relative flex flex-col rounded-2xl border border-border/50 bg-card shadow-sm overflow-hidden transition-all duration-300 hover:border-portal-primary/30 hover:shadow-xl hover:shadow-portal-primary/5 hover:-translate-y-1"
            >
              <div className="h-1 bg-gradient-to-r from-portal-primary/60 via-portal-primary to-portal-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-portal-primary/10 transition-colors duration-300 group-hover:bg-portal-primary">
                    <svc.icon className="size-5 text-portal-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Badge variant="outline" className="border-portal-primary/25 text-portal-primary text-[0.6rem] uppercase tracking-wider font-medium">{svc.tag}</Badge>
                </div>
                <h3 className="font-semibold text-sm">{svc.title}</h3>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed flex-1">{svc.description}</p>
                <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                  <div>
                    <p className="text-[0.6rem] uppercase tracking-wider text-muted-foreground font-medium">Default</p>
                    <p className="text-sm font-bold text-portal-primary">{svc.schedule}</p>
                  </div>
                  <Button size="sm" className={`gap-1.5 rounded-xl ${BTN}`} onClick={() => handleSelect(svc.id)}>
                    Request <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selected && selectedService && (
          <div ref={formRef}>
            <Card className="border-border/50 shadow-sm overflow-hidden">
              <div className="h-1 bg-portal-primary" />
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-portal-primary text-white">
                      <selectedService.icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{selectedService.title}</h3>
                      <p className="text-muted-foreground text-xs">Fill in your details to submit a request</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="size-8 rounded-lg" onClick={() => setSelected(null)}>
                    <XIcon className="size-4" />
                  </Button>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); toast.success("Request submitted!"); setSubmitted(true) }} className="space-y-4 max-w-xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5"><Label className="text-xs">Full Name</Label><Input placeholder="Enter your name" required className="rounded-xl focus-visible:ring-portal-primary/40" /></div>
                    <div className="space-y-1.5"><Label className="text-xs">Phone</Label><Input placeholder="Phone number" required className="rounded-xl focus-visible:ring-portal-primary/40" /></div>
                  </div>
                  <div className="space-y-1.5"><Label className="text-xs">Address</Label><Input placeholder="Service location address" required className="rounded-xl focus-visible:ring-portal-primary/40" /></div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Preferred Schedule</Label>
                      <Select value={schedule} onValueChange={setSchedule}>
                        <SelectTrigger className="rounded-xl focus-visible:ring-portal-primary/40"><SelectValue placeholder="Select schedule" /></SelectTrigger>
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
                    <div className="space-y-1.5"><Label className="text-xs">Additional Notes</Label><Textarea placeholder="Any special requirements..." className="rounded-xl focus-visible:ring-portal-primary/40 min-h-[38px]" /></div>
                  </div>
                  <Button type="submit" className={`w-full rounded-xl gap-2 ${BTN}`}>
                    Submit Request <ArrowRightIcon className="size-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

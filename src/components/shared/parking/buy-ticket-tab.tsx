import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ParkingMap } from "@/components/shared/parking-map"
import { useAuth } from "@/lib/auth-context"
import { formatCurrencyFull } from "@/lib/format"
import type { ParkingZone } from "@/data/types"
import { CarIcon, XIcon, ParkingCircleIcon, PrinterIcon } from "lucide-react"
import { toast } from "sonner"

export function BuyTicketTab({ zones }: { zones: ParkingZone[] }) {
  const { country } = useAuth()
  const [selectedZone, setSelectedZone] = useState<ParkingZone | null>(null)
  const [vehicleReg, setVehicleReg] = useState("")
  const [duration, setDuration] = useState("1")
  const [purchased, setPurchased] = useState(false)

  const total = selectedZone ? selectedZone.rate * parseInt(duration) : 0
  const ticketId = `PKT-${Date.now().toString(36).toUpperCase()}`

  const receiptTime = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  const receiptDate = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
  const expiryTime = new Date(Date.now() + parseInt(duration) * 3600000)
  const expiryStr = `${expiryTime.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })} ${expiryTime.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`

  if (purchased && selectedZone) {
    return (
      <div className="mx-auto max-w-xs py-8 space-y-3">
        {/* Thermal receipt */}
        <div className="relative bg-white text-gray-900 shadow-xl rounded-sm overflow-hidden" style={{ fontFamily: "'Courier New', Courier, monospace" }}>
          {/* Torn top edge */}
          <div className="h-3 bg-[repeating-conic-gradient(oklch(0.92_0.01_0)_0%_25%,transparent_0%_50%)_0_0/8px_8px]" />

          <div className="px-5 py-4 space-y-3">
            {/* Header */}
            <div className="text-center space-y-1">
              <img src="/mozambique.png" alt="" className="mx-auto size-12 object-contain" />
              <p className="text-[0.6rem] uppercase tracking-[0.2em] font-bold text-gray-500">Local Government Authority</p>
              <p className="text-sm font-extrabold uppercase tracking-wider">Parking Receipt</p>
              <div className="flex items-center gap-1.5 justify-center">
                <div className="flex-1 h-px bg-gray-300" />
                <div className="size-1 rotate-45 bg-[oklch(0.52_0.17_155)]" />
                <div className="flex-1 h-px bg-gray-300" />
              </div>
            </div>

            {/* Ticket ID */}
            <div className="text-center rounded border border-dashed border-gray-300 py-1.5">
              <p className="text-[0.5rem] text-gray-400 uppercase tracking-wider">Ticket No.</p>
              <p className="text-sm font-extrabold tracking-widest text-[oklch(0.52_0.17_155)]">{ticketId}</p>
            </div>

            {/* Details */}
            <div className="space-y-1.5 text-[0.7rem]">
              <Row label="ZONE" value={selectedZone.name} />
              <Row label="ZONE CODE" value={selectedZone.code} />
              <Row label="VEHICLE" value={vehicleReg} bold />
              <Row label="DURATION" value={`${duration} hour(s)`} />
              <Row label="RATE" value={`${formatCurrencyFull(selectedZone.rate, country)}/hr`} />
              <div className="border-t border-dashed border-gray-300 my-1" />
              <Row label="DATE" value={receiptDate} />
              <Row label="TIME" value={receiptTime} />
              <Row label="EXPIRES" value={expiryStr} bold />
              <div className="border-t border-dashed border-gray-300 my-1" />
              <div className="flex justify-between items-baseline">
                <span className="text-gray-500 uppercase tracking-wider">TOTAL PAID</span>
                <span className="text-base font-extrabold">{formatCurrencyFull(total, country)}</span>
              </div>
            </div>

            {/* QR */}
            <div className="flex flex-col items-center gap-1 pt-1">
              <DummyQR seed={ticketId} size={64} />
              <p className="text-[0.5rem] text-gray-400">Scan for verification</p>
            </div>

            {/* Footer */}
            <div className="text-center space-y-0.5 pt-1">
              <div className="flex items-center gap-1.5 justify-center">
                <div className="flex-1 h-px bg-gray-300" />
                <div className="size-1 rotate-45 bg-[oklch(0.52_0.17_155)]" />
                <div className="flex-1 h-px bg-gray-300" />
              </div>
              <p className="text-[0.5rem] text-gray-400 uppercase tracking-wider">Display on dashboard</p>
              <p className="text-[0.5rem] text-gray-400">Powered by ILGARS</p>
            </div>
          </div>

          {/* Torn bottom edge */}
          <div className="h-3 bg-[repeating-conic-gradient(oklch(0.92_0.01_0)_0%_25%,transparent_0%_50%)_0_0/8px_8px] rotate-180" />
        </div>

        {/* Actions */}
        <div className="flex gap-2 justify-center">
          <Button variant="outline" size="sm" className="gap-1.5 text-xs border-portal-primary/25 text-portal-primary hover:bg-portal-primary/5">
            <PrinterIcon className="size-3" /> Print
          </Button>
          <Button className="gap-1.5 text-xs bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover" size="sm" onClick={() => { setPurchased(false); setSelectedZone(null); setVehicleReg(""); setDuration("1") }}>
            Buy Another
          </Button>
        </div>
      </div>
    )
  }

  const hasMap = zones.some((z) => z.coordinates)

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Map / Zone list */}
      <div className="lg:col-span-2 space-y-4">
        {hasMap ? (
          <div className="h-[450px] rounded-xl overflow-hidden border">
            <ParkingMap zones={zones} selectedZoneId={selectedZone?.id ?? null} onSelectZone={setSelectedZone} />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {zones.map((z) => (
              <Card
                key={z.id}
                className={`cursor-pointer transition-all hover:shadow-md ${selectedZone?.id === z.id ? "ring-2 ring-portal-primary" : ""}`}
                onClick={() => setSelectedZone(z)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-portal-primary/10 p-2"><ParkingCircleIcon className="size-5 text-portal-primary" /></div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{z.name}</p>
                      <p className="text-muted-foreground text-xs">{z.code}</p>
                    </div>
                    <Badge variant="outline">{formatCurrencyFull(z.rate, country)}/hr</Badge>
                  </div>
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1"><span>Occupancy</span><span>{z.occupied}/{z.capacity}</span></div>
                    <Progress value={(z.occupied / z.capacity) * 100} className="h-1.5" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Zone info strip below map */}
        {hasMap && (
          <div className="flex gap-2 flex-wrap">
            {zones.filter((z) => z.coordinates).map((z) => (
              <button
                key={z.id}
                onClick={() => setSelectedZone(z)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs transition-all ${selectedZone?.id === z.id ? "border-portal-primary bg-portal-primary/5 text-portal-primary font-semibold" : "hover:border-portal-primary/30"}`}
              >
                <ParkingCircleIcon className="size-3.5" />
                {z.name}
                <span className="text-muted-foreground">{formatCurrencyFull(z.rate, country)}/hr</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Purchase panel */}
      <div>
        <Card className={`transition-all ${selectedZone ? "border-portal-primary/30 shadow-md" : ""}`}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center justify-between">
              Buy Ticket
              {selectedZone && (
                <button onClick={() => setSelectedZone(null)} className="text-muted-foreground hover:text-foreground">
                  <XIcon className="size-4" />
                </button>
              )}
            </CardTitle>
            <CardDescription>{selectedZone ? selectedZone.name : "Select a zone on the map"}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedZone && (
              <div className="flex items-center justify-between rounded-lg bg-portal-primary/5 px-3 py-2 text-sm">
                <span className="text-muted-foreground">Available spots</span>
                <span className="font-semibold">{selectedZone.capacity - selectedZone.occupied} / {selectedZone.capacity}</span>
              </div>
            )}
            <div>
              <Label htmlFor="vehicle">Vehicle Registration</Label>
              <Input id="vehicle" placeholder="e.g. UAX 123A" value={vehicleReg} onChange={(e) => setVehicleReg(e.target.value)} />
            </div>
            <div>
              <Label>Duration</Label>
              <div className="grid grid-cols-4 gap-2 mt-1.5">
                {[
                  { value: "1", label: "1 Hour" },
                  { value: "2", label: "2 Hours" },
                  { value: "4", label: "4 Hours" },
                  { value: "8", label: "Full Day" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setDuration(opt.value)}
                    className={`rounded-lg border py-2 text-xs font-medium transition-all ${
                      duration === opt.value
                        ? "border-portal-primary bg-portal-primary text-white"
                        : "border-border hover:border-portal-primary/40 hover:bg-portal-primary/5 hover:text-portal-primary"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            {selectedZone && (
              <div className="rounded-lg bg-muted p-3 text-sm space-y-1">
                <div className="flex justify-between"><span>Rate</span><span>{formatCurrencyFull(selectedZone.rate, country)}/hr</span></div>
                <div className="flex justify-between font-bold text-base"><span>Total</span><span>{formatCurrencyFull(total, country)}</span></div>
              </div>
            )}
            <Button
              className="w-full bg-portal-primary hover:bg-portal-primary-hover text-white"
              disabled={!selectedZone || !vehicleReg.trim()}
              onClick={() => { toast.success("Ticket purchased!"); setPurchased(true) }}
            >
              <CarIcon className="mr-1.5 size-4" />
              {selectedZone ? `Buy — ${formatCurrencyFull(total, country)}` : "Select a zone"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500 uppercase tracking-wider">{label}</span>
      <span className={bold ? "font-extrabold" : "font-bold"}>{value}</span>
    </div>
  )
}

function DummyQR({ seed, size = 48 }: { seed: string; size?: number }) {
  const grid = 21
  const cell = size / grid
  let h = 0
  for (let i = 0; i < seed.length; i++) h = ((h << 5) - h + seed.charCodeAt(i)) | 0
  const cells: { x: number; y: number }[] = []
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      const inFinder = (r < 7 && c < 7) || (r < 7 && c >= grid - 7) || (r >= grid - 7 && c < 7)
      if (inFinder) {
        const or2 = r < 7 ? 0 : grid - 7
        const oc = c < 7 ? 0 : grid - 7
        const lr = r - or2
        const lc = c - oc
        if (lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4)) cells.push({ x: c, y: r })
      } else {
        h = ((h << 5) - h + r * grid + c) | 0
        if ((h >>> 0) % 3 !== 0) cells.push({ x: c, y: r })
      }
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {cells.map((p, i) => (
        <rect key={i} x={p.x * cell} y={p.y * cell} width={cell} height={cell} fill="#1a1a1a" />
      ))}
    </svg>
  )
}

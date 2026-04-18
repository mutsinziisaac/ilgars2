import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { DownloadIcon, PrinterIcon } from "lucide-react"

export interface TransportStickerProps {
  licenseNumber: string
  vehicleReg: string
  expiryDate: string
}

const KENTE = `repeating-linear-gradient(90deg, oklch(0.55 0.20 145) 0px, oklch(0.55 0.20 145) 6px, oklch(0.55 0.22 30) 6px, oklch(0.55 0.22 30) 12px, oklch(0.72 0.16 85) 12px, oklch(0.72 0.16 85) 18px, transparent 18px, transparent 21px)`

export function TransportSticker({ licenseNumber, vehicleReg, expiryDate }: TransportStickerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const formattedExpiry = new Date(expiryDate).toLocaleDateString("en-GB", { month: "short", year: "numeric" })

  function handlePrint() {
    const el = ref.current
    if (!el) return
    const w = window.open("", "_blank")
    if (!w) return
    w.document.write(`<html><head><title>${licenseNumber}</title><style>
      body{margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;font-family:system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      @media print{body{padding:0}}
    </style></head><body>${el.outerHTML}</body></html>`)
    w.document.close()
    w.focus()
    w.print()
  }

  return (
    <div className="space-y-3">
      <div ref={ref} className="mx-auto relative size-72 rounded-full bg-white text-gray-900 shadow-xl overflow-hidden">
        {/* Kente outer ring */}
        <div className="absolute inset-0 rounded-full" style={{ background: KENTE, opacity: 0.7 }} />
        {/* White inner to create ring effect */}
        <div className="absolute inset-[6px] rounded-full bg-white" />

        {/* Solid portal-primary ring */}
        <div className="absolute inset-[8px] rounded-full border-[3px] border-[oklch(0.52_0.17_155)]" />

        {/* Inner dashed ring */}
        <div className="absolute inset-[14px] rounded-full border border-dashed border-[oklch(0.52_0.17_155)]/25" />

        {/* Background pattern — radial dot grid */}
        <div
          className="absolute inset-[14px] rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(circle, oklch(0.52 0.17 155) 0.8px, transparent 0.8px)", backgroundSize: "10px 10px" }}
        />

        {/* Watermark logo */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img src="/mozambique.png" alt="" className="size-36 object-contain opacity-[0.05]" draggable={false} />
        </div>

        {/* Conic accent glow behind content */}
        <div
          className="absolute inset-[30%] rounded-full opacity-[0.06] blur-xl"
          style={{ background: "conic-gradient(oklch(0.55 0.20 145), oklch(0.55 0.22 30), oklch(0.72 0.16 85), oklch(0.55 0.20 145))" }}
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-10 text-center">
          <img src="/mozambique.png" alt="" className="size-8 object-contain" />
          <p className="text-[0.5rem] uppercase tracking-[0.25em] text-[oklch(0.52_0.17_155)] font-bold">Transport License</p>
          <p className="font-mono text-[0.6rem] font-bold tracking-wider text-[oklch(0.40_0.14_155)] leading-tight">{licenseNumber}</p>

          {/* Kente mini divider */}
          <div className="w-20 h-[3px] rounded-full my-0.5" style={{ background: KENTE }} />

          <p className="text-base font-extrabold tracking-wide text-gray-900">{vehicleReg}</p>
          <p className="text-[0.55rem] text-gray-400 uppercase tracking-wider">Valid thru</p>
          <p className="text-xs font-bold text-[oklch(0.40_0.14_155)]">{formattedExpiry}</p>
          <DummyQR seed={licenseNumber} size={38} />
        </div>
      </div>

      <div className="flex gap-2 justify-center">
        <Button variant="outline" size="sm" className="gap-1.5 text-xs border-portal-primary/25 text-portal-primary hover:bg-portal-primary/5" onClick={handlePrint}>
          <PrinterIcon className="size-3" /> Print
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5 text-xs border-portal-primary/25 text-portal-primary hover:bg-portal-primary/5" onClick={handlePrint}>
          <DownloadIcon className="size-3" /> Download
        </Button>
      </div>
    </div>
  )
}

function DummyQR({ seed, size = 36 }: { seed: string; size?: number }) {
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
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0">
      {cells.map((p, i) => (
        <rect key={i} x={p.x * cell} y={p.y * cell} width={cell} height={cell} fill="#1a1a1a" />
      ))}
    </svg>
  )
}

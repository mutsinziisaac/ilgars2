import { useRef } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import type { CountryCode } from "@/lib/constants"
import { COUNTRIES, APP_NAME } from "@/lib/constants"
import { formatCurrencyFull } from "@/lib/format"
import { DownloadIcon, PrinterIcon } from "lucide-react"

export interface LicenseCertificateProps {
  licenseNumber: string
  referenceNumber: string
  licenseName: string
  holderName: string
  nationalId: string
  issueDate: string
  expiryDate: string
  amount: number
  country: CountryCode
  frequency: string
  className?: string
}

export function LicenseCertificate({
  licenseNumber,
  referenceNumber,
  licenseName,
  holderName,
  nationalId,
  issueDate,
  expiryDate,
  amount,
  country,
  frequency,
  className,
}: LicenseCertificateProps) {
  const certRef = useRef<HTMLDivElement>(null)
  const config = COUNTRIES[country]
  const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })

  function handlePrint() {
    const el = certRef.current
    if (!el) return
    const w = window.open("", "_blank")
    if (!w) return
    w.document.write(`<html><head><title>${licenseNumber}</title><style>
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Noto+Sans:wght@400;500;600;700&display=swap');
      body{margin:0;display:flex;justify-content:center;padding:40px;font-family:'Noto Sans',system-ui,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      @media print{body{padding:0}}
    </style></head><body>${el.outerHTML}</body></html>`)
    w.document.close()
    w.focus()
    w.print()
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div
        ref={certRef}
        className="relative overflow-hidden bg-white text-gray-900 shadow-xl"
        style={{ aspectRatio: "1/1.3", fontFamily: "'Noto Sans', system-ui, sans-serif" }}
      >
        {/* Outer ornamental border */}
        <div className="absolute inset-3 border-2 border-[oklch(0.52_0.17_155)] rounded-sm" />
        <div className="absolute inset-4 border border-[oklch(0.52_0.17_155)]/30 rounded-sm" />

        {/* Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <img src="/mozambique.png" alt="" className="size-80 object-contain opacity-[0.04]" draggable={false} />
        </div>

        {/* Content */}
        <div className="relative flex flex-col items-center h-full px-12 py-10 text-center">
          {/* Logo */}
          <img src="/mozambique.png" alt="" className="size-20 object-contain" />

          {/* Authority */}
          <p className="mt-3 text-[0.65rem] uppercase tracking-[0.25em] text-gray-500 font-semibold">
            {config.flag} {config.name}
          </p>
          <p className="text-[0.7rem] uppercase tracking-[0.15em] text-gray-700 font-bold mt-0.5">
            Local Government Authority
          </p>

          {/* Title */}
          <h1
            className="mt-4 text-[1.7rem] leading-tight font-black text-[oklch(0.52_0.17_155)]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Certificate of {frequency === "annual" || frequency === "quarterly" || frequency === "monthly" ? "License" : "Permit"}
          </h1>

          <p className="text-[0.6rem] text-gray-400 mt-1 tracking-wide">
            (Issued under the {APP_NAME} Digital Licensing Platform)
          </p>

          {/* Divider */}
          <div className="w-48 mt-4 flex items-center gap-2">
            <div className="flex-1 h-px bg-[oklch(0.52_0.17_155)]/30" />
            <div className="size-1.5 rotate-45 bg-[oklch(0.52_0.17_155)]" />
            <div className="flex-1 h-px bg-[oklch(0.52_0.17_155)]/30" />
          </div>

          {/* Certify statement */}
          <p className="mt-5 text-sm italic text-gray-600" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
            This is to certify that
          </p>

          {/* Holder name */}
          <p className="mt-2 text-xl font-bold uppercase tracking-wide text-gray-900">
            {holderName}
          </p>
          <p className="text-[0.7rem] text-gray-500 mt-0.5">ID: {nationalId}</p>

          {/* Body text */}
          <p className="mt-4 max-w-sm text-[0.75rem] leading-relaxed text-gray-600">
            Having fulfilled all requirements, has been duly granted a
          </p>
          <p className="mt-1 text-sm font-bold uppercase tracking-wider text-[oklch(0.52_0.17_155)]">
            {licenseName}
          </p>
          <p className="mt-1 text-[0.75rem] text-gray-600">
            with effect from {fmtDate(issueDate)}, valid until <span className="font-semibold text-gray-800">{fmtDate(expiryDate)}</span>.
          </p>

          {/* License number */}
          <div className="mt-3 rounded border border-[oklch(0.52_0.17_155)]/20 bg-[oklch(0.52_0.17_155)]/[0.04] px-4 py-1.5">
            <p className="text-[0.6rem] uppercase tracking-wider text-gray-400 font-medium">Registration No.</p>
            <p className="font-mono text-sm font-bold tracking-wider text-[oklch(0.52_0.17_155)]">{licenseNumber}</p>
          </div>

          <p className="mt-1 text-[0.6rem] text-gray-400">
            Fee Paid: <span className="font-semibold text-gray-600">{formatCurrencyFull(amount, country)}</span> · Ref: <span className="font-mono font-semibold text-gray-600">{referenceNumber}</span>
          </p>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Footer: signature + QR */}
          <div className="w-full mt-6 flex items-end justify-between px-2">
            <div className="text-left space-y-0.5">
              <p className="text-[0.65rem] text-gray-500">Date Issued: {fmtDate(issueDate)}</p>
            </div>

            <div className="flex flex-col items-center gap-1">
              <DummyQR seed={licenseNumber} size={52} />
              <p className="text-[0.5rem] text-gray-400">Scan to verify</p>
            </div>

            <div className="text-right space-y-0.5">
              <div className="ml-auto h-px w-28 bg-gray-400" />
              <p className="text-[0.6rem] text-gray-500 font-medium">Authorized Signatory</p>
              <p className="text-[0.5rem] text-gray-400 uppercase tracking-wider">Director of Revenue</p>
            </div>
          </div>

          {/* Bottom accent */}
          <div className="absolute inset-x-3 bottom-3 h-1 bg-gradient-to-r from-transparent via-[oklch(0.52_0.17_155)] to-transparent rounded-full opacity-40" />
        </div>
      </div>

      {/* Actions */}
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
        const or = r < 7 ? 0 : grid - 7
        const oc = c < 7 ? 0 : grid - 7
        const lr = r - or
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

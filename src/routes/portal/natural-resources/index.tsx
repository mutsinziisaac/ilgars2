import { createFileRoute, Link } from "@tanstack/react-router"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BackButton } from "@/components/shared/back-button"
import { useAuth } from "@/lib/auth-context"
import { formatCurrencyFull } from "@/lib/format"
import { MountainIcon, TreesIcon, DropletIcon, FishIcon, PawPrintIcon, FlowerIcon, ArrowRightIcon } from "lucide-react"

export const Route = createFileRoute("/portal/natural-resources/")({ component: NaturalResourcesPortal })

const categories = [
  { id: "mining", title: "Mining & Quarrying", description: "Sand, stone, clay, and mineral extraction permits", icon: MountainIcon, tag: "Permit Required", fee: 500_000 },
  { id: "forestry", title: "Forestry", description: "Timber harvesting and forest product licenses", icon: TreesIcon, tag: "License Required", fee: 350_000 },
  { id: "water", title: "Water Resources", description: "Water extraction and usage permits", icon: DropletIcon, tag: "Permit Required", fee: 400_000 },
  { id: "fisheries", title: "Fisheries", description: "Commercial and artisanal fishing permits", icon: FishIcon, tag: "Permit Required", fee: 250_000 },
  { id: "wildlife", title: "Wildlife", description: "Wildlife utilisation and conservation permits", icon: PawPrintIcon, tag: "License Required", fee: 600_000 },
  { id: "wetlands", title: "Wetlands", description: "Wetland resource access and management permits", icon: FlowerIcon, tag: "Permit Required", fee: 450_000 },
]

const royalties = [
  { resource: "Sand Mining", rate: "5% of output value", type: "Percentage" },
  { resource: "Stone Quarrying", rate: "Per-ton basis", type: "Volume" },
  { resource: "Timber Harvesting", rate: "8% of sales value", type: "Percentage" },
  { resource: "Water Extraction", rate: "Volume-based", type: "Volume" },
  { resource: "Fisheries", rate: "3% of catch value", type: "Percentage" },
  { resource: "Wildlife Utilisation", rate: "Per-permit basis", type: "Fixed" },
]

function NaturalResourcesPortal() {
  const { country } = useAuth()

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
        <div>
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-2xl font-bold tracking-tight">Natural Resources</h1>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Apply for resource extraction permits and view royalty obligations</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to="/portal/natural-resources/apply"
              search={{ type: cat.id }}
              className="group relative flex flex-col rounded-2xl border border-border/50 bg-card shadow-sm overflow-hidden transition-all duration-300 hover:border-portal-primary/30 hover:shadow-xl hover:shadow-portal-primary/5 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-portal-primary/30"
            >
              <div className="h-1 bg-gradient-to-r from-portal-primary/60 via-portal-primary to-portal-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex flex-col flex-1 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-portal-primary/10 transition-colors duration-300 group-hover:bg-portal-primary group-hover:text-white">
                    <cat.icon className="size-5 text-portal-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <Badge variant="outline" className="border-portal-primary/25 text-portal-primary text-[0.6rem] uppercase tracking-wider font-medium">{cat.tag}</Badge>
                </div>
                <h3 className="font-semibold text-sm">{cat.title}</h3>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed flex-1">{cat.description}</p>
                <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                  <div>
                    <p className="text-[0.6rem] uppercase tracking-wider text-muted-foreground font-medium">From</p>
                    <p className="text-sm font-bold text-portal-primary">{formatCurrencyFull(cat.fee, country)}</p>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-xl bg-portal-primary px-3 py-2 text-sm font-medium text-portal-primary-foreground transition-colors group-hover:bg-portal-primary-hover">
                    Apply <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Card className="border-border/50 shadow-sm overflow-hidden">
          <div className="h-1 bg-portal-primary" />
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Royalty Rates</CardTitle>
            <CardDescription>Current royalty rates for natural resource extraction</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border/60">
              {royalties.map((r) => (
                <div key={r.resource} className="flex items-center justify-between py-3 text-sm">
                  <span className="font-medium">{r.resource}</span>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="border-portal-primary/20 text-portal-primary text-[0.6rem] uppercase tracking-wider">{r.type}</Badge>
                    <span className="text-muted-foreground font-medium">{r.rate}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

import { createFileRoute } from "@tanstack/react-router"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TreesIcon, MountainIcon, DropletIcon, ArrowRightIcon, LeafIcon } from "lucide-react"

export const Route = createFileRoute("/portal/natural-resources/")({ component: NaturalResourcesPortal })

const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

const categories = [
  { title: "Mining & Quarrying", description: "Sand, stone, clay, and mineral extraction permits", icon: MountainIcon, tag: "Permit Required" },
  { title: "Forestry", description: "Timber harvesting and forest product licenses", icon: TreesIcon, tag: "License Required" },
  { title: "Water Resources", description: "Water extraction and usage permits", icon: DropletIcon, tag: "Permit Required" },
]

const royalties = [
  { resource: "Sand Mining", rate: "5% of output value", type: "Percentage" },
  { resource: "Stone Quarrying", rate: "Per-ton basis", type: "Volume" },
  { resource: "Timber Harvesting", rate: "8% of sales value", type: "Percentage" },
  { resource: "Water Extraction", rate: "Volume-based", type: "Volume" },
]

function NaturalResourcesPortal() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-portal-primary/10">
            <LeafIcon className="size-5 text-portal-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Natural Resources</h1>
            <p className="text-muted-foreground text-sm">Register for resource extraction permits and view royalty obligations</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {categories.map((cat) => (
          <Card
            key={cat.title}
            className="group relative overflow-hidden border-border/60 hover:border-portal-primary/40 hover:shadow-lg hover:shadow-portal-primary/5 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="absolute inset-x-0 top-0 h-0.5 bg-portal-primary/0 group-hover:bg-portal-primary transition-colors duration-300" />
            <CardContent className="flex flex-col items-center p-6 text-center space-y-3">
              <div className="flex size-12 items-center justify-center rounded-xl bg-portal-primary/10">
                <cat.icon className="size-6 text-portal-primary" />
              </div>
              <div className="space-y-1">
                <h3 className="text-[0.95rem] font-semibold">{cat.title}</h3>
                <Badge variant="outline" className="border-portal-primary/25 text-portal-primary text-[0.65rem] uppercase tracking-wider font-medium">{cat.tag}</Badge>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">{cat.description}</p>
              <Button className={`w-full gap-1.5 ${BTN}`}>
                Apply <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-border/60 shadow-sm overflow-hidden">
        <div className="h-0.5 bg-portal-primary" />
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
  )
}

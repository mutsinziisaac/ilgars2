import { createFileRoute, Link } from "@tanstack/react-router"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getLicenseTypes } from "@/data/licenses"
import { useAuth } from "@/lib/auth-context"
import { formatCurrencyFull } from "@/lib/format"
import { ArrowRightIcon, ShieldCheckIcon } from "lucide-react"

export const Route = createFileRoute("/portal/licenses/")({ component: LicenseCatalog })

function LicenseCatalog() {
  const { country } = useAuth()
  const types = getLicenseTypes().filter((t) => t.category === "license")

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 space-y-8">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-portal-primary/10">
            <ShieldCheckIcon className="size-5 text-portal-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Available Licenses</h1>
            <p className="text-muted-foreground text-sm">Browse and apply for business licenses — no login required</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {types.map((type) => (
          <Card
            key={type.id}
            className="group relative overflow-hidden border-border/60 hover:border-portal-primary/40 hover:shadow-lg hover:shadow-portal-primary/5 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="absolute inset-x-0 top-0 h-0.5 bg-portal-primary/0 group-hover:bg-portal-primary transition-colors duration-300" />
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-[0.95rem] font-semibold">{type.name}</CardTitle>
                <Badge variant="outline" className="shrink-0 border-portal-primary/25 text-portal-primary text-[0.65rem] uppercase tracking-wider font-medium">{type.frequency}</Badge>
              </div>
              <CardDescription className="text-sm">
                {type.feeType === "fixed"
                  ? `Fee: ${formatCurrencyFull(type.fixedFee ?? 0, country)}`
                  : "Fee: Based on turnover"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-xs leading-relaxed">
                Required: {type.attachments.slice(0, 2).join(", ")}{type.attachments.length > 2 ? ` +${type.attachments.length - 2} more` : ""}
              </p>
              <Button className="w-full gap-1.5 bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover [a]:hover:!bg-portal-primary-hover" asChild>
                <Link to="/portal/licenses/apply" search={{ typeId: type.id }}>
                  Apply Now <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

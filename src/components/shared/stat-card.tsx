import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string
  trend?: number
  trendLabel?: string
  className?: string
  accentColor?: "primary" | "accent" | "destructive" | "chart-1"
}

export function StatCard({
  icon: Icon,
  label,
  value,
  trend,
  trendLabel = "vs last month",
  className,
  accentColor = "primary",
}: StatCardProps) {
  const isPositive = trend && trend > 0
  const colorMap = {
    primary: "text-primary bg-primary/10",
    accent: "text-accent-foreground bg-accent/20",
    destructive: "text-destructive bg-destructive/10",
    "chart-1": "text-chart-1 bg-chart-1/10",
  }

  return (
    <Card className={cn("transition-all hover:-translate-y-0.5 hover:shadow-md", className)}>
      <CardContent className="flex items-start gap-4 p-4">
        <div className={cn("rounded-lg p-2.5", colorMap[accentColor])}>
          <Icon className="size-5" />
        </div>
        <div className="flex-1 space-y-1">
          <p className="text-muted-foreground text-xs font-medium">{label}</p>
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          {trend !== undefined && (
            <div className="flex items-center gap-1 text-xs">
              {isPositive ? (
                <TrendingUp className="size-3 text-emerald-500" />
              ) : (
                <TrendingDown className="size-3 text-red-500" />
              )}
              <span className={isPositive ? "text-emerald-500" : "text-red-500"}>
                {isPositive ? "+" : ""}
                {trend}%
              </span>
              <span className="text-muted-foreground">{trendLabel}</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

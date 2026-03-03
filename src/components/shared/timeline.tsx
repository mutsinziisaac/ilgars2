import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface TimelineItem {
  id: string
  icon?: LucideIcon
  title: string
  description?: string
  timestamp: string
  actor?: string
  status?: "complete" | "active" | "pending"
}

interface TimelineProps {
  items: TimelineItem[]
  className?: string
}

export function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn("space-y-0", className)}>
      {items.map((item, i) => {
        const Icon = item.icon
        const isLast = i === items.length - 1
        const status = item.status ?? "complete"
        return (
          <div key={item.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border-2",
                  status === "complete" && "border-primary bg-primary/10 text-primary",
                  status === "active" && "border-accent bg-accent/10 text-accent-foreground",
                  status === "pending" && "border-muted bg-muted text-muted-foreground"
                )}
              >
                {Icon ? <Icon className="size-4" /> : <div className="size-2 rounded-full bg-current" />}
              </div>
              {!isLast && <div className="bg-border w-0.5 flex-1 min-h-6" />}
            </div>
            <div className={cn("pb-6", isLast && "pb-0")}>
              <p className="text-sm font-medium">{item.title}</p>
              {item.description && <p className="text-muted-foreground text-xs mt-0.5">{item.description}</p>}
              <div className="text-muted-foreground mt-1 flex items-center gap-2 text-xs">
                {item.actor && <span>{item.actor}</span>}
                {item.actor && <span>&middot;</span>}
                <span>{item.timestamp}</span>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

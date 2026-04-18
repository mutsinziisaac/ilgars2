import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

interface Step {
  label: string
  description?: string
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  className?: string
  activeClassName?: { border: string; bg: string; text: string; line: string }
}

const defaultActive = {
  border: "border-portal-primary",
  bg: "bg-portal-primary",
  text: "text-portal-primary",
  line: "bg-portal-primary",
}

export function Stepper({ steps, currentStep, className, activeClassName }: StepperProps) {
  const a = activeClassName ?? defaultActive

  return (
    <div className={cn("flex flex-col", className)}>
      {steps.map((step, i) => {
        const isComplete = i < currentStep
        const isActive = i === currentStep
        const isLast = i === steps.length - 1

        return (
          <div key={step.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-all duration-300",
                  isComplete && `${a.border} ${a.bg} text-white`,
                  isActive && `${a.border} ${a.text} bg-background ring-4 ring-portal-primary/10`,
                  !isComplete && !isActive && "border-muted-foreground/20 text-muted-foreground/40 bg-muted/30",
                )}
              >
                {isComplete ? <CheckIcon className="size-3.5" strokeWidth={3} /> : <span>{i + 1}</span>}
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "w-0.5 flex-1 min-h-4 my-0.5 rounded-full transition-colors duration-300",
                    isComplete ? a.line : "bg-muted-foreground/15",
                  )}
                />
              )}
            </div>
            <div className={cn("pb-4 pt-1", isLast && "pb-0")}>
              <p
                className={cn(
                  "text-sm font-semibold leading-tight transition-colors duration-200",
                  isComplete && "text-foreground",
                  isActive && a.text,
                  !isComplete && !isActive && "text-muted-foreground/50",
                )}
              >
                {step.label}
              </p>
              {step.description && (
                <p
                  className={cn(
                    "text-xs mt-0.5 transition-colors duration-200",
                    isActive ? "text-muted-foreground" : "text-muted-foreground/40",
                  )}
                >
                  {step.description}
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

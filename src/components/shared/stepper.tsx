import { cn } from "@/lib/utils"
import { CheckIcon } from "lucide-react"

interface Step {
  label: string
  description?: string
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  orientation?: "horizontal" | "vertical"
  className?: string
  activeClassName?: { border: string; bg: string; text: string; line: string }
}

const defaultActive = {
  border: "border-primary",
  bg: "bg-primary",
  text: "text-primary",
  line: "bg-primary",
}

export function Stepper({ steps, currentStep, orientation = "horizontal", className, activeClassName }: StepperProps) {
  const isHorizontal = orientation === "horizontal"
  const a = activeClassName ?? defaultActive

  return (
    <div className={cn(isHorizontal ? "flex items-center gap-2" : "flex flex-col gap-0", className)}>
      {steps.map((step, i) => {
        const isComplete = i < currentStep
        const isActive = i === currentStep
        const isPending = i > currentStep

        return (
          <div key={step.label} className={cn(isHorizontal ? "flex flex-1 items-center gap-2" : "flex gap-3")}>
            <div className={cn(isHorizontal ? "flex flex-col items-center gap-1" : "flex flex-col items-center")}>
              <div
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors",
                  isComplete && `${a.border} ${a.bg} text-primary-foreground`,
                  isActive && `${a.border} ${a.text}`,
                  isPending && "border-muted-foreground/30 text-muted-foreground/50"
                )}
              >
                {isComplete ? <CheckIcon className="size-4" /> : i + 1}
              </div>
              {!isHorizontal && i < steps.length - 1 && (
                <div className={cn("w-0.5 flex-1 min-h-8", isComplete ? a.line : "bg-muted-foreground/20")} />
              )}
            </div>
            <div className={cn(isHorizontal ? "text-center" : "pb-6")}>
              <p className={cn("text-sm font-medium", isPending && "text-muted-foreground/50")}>
                {step.label}
              </p>
              {step.description && (
                <p className="text-muted-foreground text-xs">{step.description}</p>
              )}
            </div>
            {isHorizontal && i < steps.length - 1 && (
              <div className={cn("h-0.5 flex-1", isComplete ? a.line : "bg-muted-foreground/20")} />
            )}
          </div>
        )
      })}
    </div>
  )
}

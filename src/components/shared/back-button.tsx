import { useRouter } from "@tanstack/react-router"
import { ArrowLeftIcon } from "lucide-react"

export function BackButton() {
  const router = useRouter()
  return (
    <button
      onClick={() => router.history.back()}
      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted/60 text-muted-foreground transition-all duration-200 hover:bg-portal-primary/10 hover:text-portal-primary active:scale-90"
    >
      <ArrowLeftIcon className="size-5" strokeWidth={1.8} />
    </button>
  )
}

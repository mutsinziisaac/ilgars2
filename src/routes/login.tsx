import { createFileRoute, useNavigate, Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { ShieldIcon, UserIcon, ArrowLeftIcon } from "lucide-react"

export const Route = createFileRoute("/login")({ component: LoginPage })

const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

function LoginPage() {
  const { login, country } = useAuth()
  const navigate = useNavigate()

  const handleLogin = (role: "admin" | "citizen") => {
    login(role, country)
    navigate({ to: role === "admin" ? "/admin" : "/portal" })
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 overflow-hidden bg-muted/40">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 size-[500px] translate-x-1/3 -translate-y-1/3 rounded-full bg-portal-primary/[0.06] blur-3xl" />
      <div className="absolute bottom-0 left-0 size-[400px] -translate-x-1/3 translate-y-1/3 rounded-full bg-portal-primary/[0.04] blur-3xl" />

      <Link to="/" className="absolute top-6 left-6 z-10 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeftIcon className="size-3.5" /> Back
      </Link>

      <div className="relative z-10 w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <img src="/logo2.png" alt="ILGARS logo" className="size-14 object-contain dark:brightness-150" />
          <h1 className="text-2xl font-bold tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS</h1>
          <p className="text-muted-foreground text-sm">Sign in to continue</p>
        </div>

        {/* Login card */}
        <div className="rounded-2xl border border-border/50 bg-card shadow-sm overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-portal-primary/60 via-portal-primary to-portal-primary/60" />
          <div className="p-6 space-y-5">
            <div className="grid gap-3">
              <Button size="lg" className={`w-full gap-2 rounded-xl ${BTN}`} onClick={() => handleLogin("admin")}>
                <ShieldIcon className="size-4" />
                Login as Admin
              </Button>
              <Button size="lg" variant="outline" className="w-full gap-2 rounded-xl border-portal-primary/25 text-portal-primary hover:bg-portal-primary/5" onClick={() => handleLogin("citizen")}>
                <UserIcon className="size-4" />
                Login as Citizen
              </Button>
            </div>

            <div className="rounded-xl bg-portal-primary/[0.04] border border-portal-primary/10 p-3 text-xs text-muted-foreground">
              <p className="font-medium mb-1 text-foreground">Demo Credentials</p>
              <p>Admin: sarah.nakamya@ilgars.gov</p>
              <p>Citizen: james.ochieng@email.com</p>
              <p className="mt-1 italic">No password required — prototype mode</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

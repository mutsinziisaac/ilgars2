import { createFileRoute, useNavigate, Link } from "@tanstack/react-router"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import { COUNTRIES, type CountryCode } from "@/lib/constants"
import { ShieldIcon, UserIcon, ArrowLeftIcon } from "lucide-react"

export const Route = createFileRoute("/login")({ component: LoginPage })

const BTN = "bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover"

function LoginPage() {
  const { login, country, setCountry } = useAuth()
  const navigate = useNavigate()

  const handleLogin = (role: "admin" | "citizen") => {
    login(role, country)
    navigate({ to: role === "admin" ? "/admin" : "/portal" })
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-portal-primary/5 via-background to-portal-primary/[0.02]" />
      <div className="absolute top-0 right-0 size-[600px] translate-x-1/3 -translate-y-1/3 rounded-full bg-portal-primary/[0.04] blur-3xl" />
      <div className="absolute bottom-0 left-0 size-[400px] -translate-x-1/3 translate-y-1/3 rounded-full bg-portal-primary/[0.03] blur-3xl" />

      {/* Back link */}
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

        <Card className="border-border/60 shadow-lg shadow-portal-primary/[0.03] overflow-hidden">
          <div className="h-0.5 bg-portal-primary" />
          <CardContent className="p-6 space-y-5">
            <div className="space-y-1.5">
              <Label>Country</Label>
              <Select value={country} onValueChange={(v) => setCountry(v as CountryCode)}>
                <SelectTrigger className="focus-visible:ring-portal-primary/40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(COUNTRIES).map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      {c.flag} {c.name} ({c.currency})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <Button size="lg" className={`w-full gap-2 ${BTN}`} onClick={() => handleLogin("admin")}>
                <ShieldIcon className="size-4" />
                Login as Admin
              </Button>
              <Button size="lg" variant="outline" className="w-full gap-2 border-portal-primary/25 text-portal-primary hover:bg-portal-primary/5" onClick={() => handleLogin("citizen")}>
                <UserIcon className="size-4" />
                Login as Citizen
              </Button>
            </div>

            <div className="rounded-lg bg-portal-primary/[0.03] border border-portal-primary/10 p-3 text-xs text-muted-foreground">
              <p className="font-medium mb-1 text-foreground">Demo Credentials</p>
              <p>Admin: sarah.nakamya@ilgars.gov</p>
              <p>Citizen: james.ochieng@email.com</p>
              <p className="mt-1 italic">No password required — prototype mode</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

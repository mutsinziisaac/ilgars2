import { createFileRoute, Link } from "@tanstack/react-router"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { BackButton } from "@/components/shared/back-button"
import { UserIcon, MailIcon, ShieldIcon, ArrowRightIcon } from "lucide-react"

export const Route = createFileRoute("/portal/profile/")({ component: ProfilePage })

function ProfilePage() {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-muted/40">
        <div className="mx-auto max-w-md px-4 py-20 text-center space-y-6">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-portal-primary/10">
            <UserIcon className="size-8 text-portal-primary" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight">Sign in to view profile</h1>
            <p className="text-muted-foreground text-sm">You need to be signed in to view your profile and manage your account.</p>
          </div>
          <Button className="gap-2 rounded-xl bg-portal-primary text-portal-primary-foreground hover:!bg-portal-primary-hover" asChild>
            <Link to="/login">
              Sign In <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-2xl px-4 py-8 space-y-6">
        <div className="flex items-center gap-3">
          <BackButton />
          <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
        </div>
        <Card className="border-border/50 shadow-sm overflow-hidden rounded-2xl">
          <div className="h-1 bg-portal-primary" />
          <CardContent className="flex items-center gap-4 p-6">
            <Avatar className="size-16">
              <AvatarFallback className="text-lg bg-portal-primary/10 text-portal-primary">{user?.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold">{user?.name}</h2>
              <p className="text-muted-foreground text-sm flex items-center gap-1"><MailIcon className="size-3" /> {user?.email}</p>
              <p className="text-muted-foreground text-sm flex items-center gap-1 mt-0.5"><ShieldIcon className="size-3" /> {user?.role}</p>
            </div>
          </CardContent>
        </Card>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="border-border/50 shadow-sm rounded-2xl"><CardHeader><CardTitle className="text-sm text-muted-foreground">Active Licenses</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">3</p></CardContent></Card>
          <Card className="border-border/50 shadow-sm rounded-2xl"><CardHeader><CardTitle className="text-sm text-muted-foreground">Properties</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">1</p></CardContent></Card>
          <Card className="border-border/50 shadow-sm rounded-2xl"><CardHeader><CardTitle className="text-sm text-muted-foreground">Total Payments</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">12</p></CardContent></Card>
        </div>
      </div>
    </div>
  )
}

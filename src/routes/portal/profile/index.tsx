import { createFileRoute } from "@tanstack/react-router"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useAuth } from "@/lib/auth-context"
import { EmptyState } from "@/components/shared/empty-state"
import { UserIcon, MailIcon, ShieldIcon } from "lucide-react"

export const Route = createFileRoute("/portal/profile/")({ component: ProfilePage })

function ProfilePage() {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <EmptyState icon={UserIcon} title="Sign in to view profile" description="You need to be signed in to view your profile" actionLabel="Sign In" onAction={() => window.location.href = "/login"} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">My Profile</h1>
      <Card>
        <CardContent className="flex items-center gap-4 p-6">
          <Avatar className="size-16">
            <AvatarFallback className="text-lg">{user?.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-muted-foreground text-sm flex items-center gap-1"><MailIcon className="size-3" /> {user?.email}</p>
            <p className="text-muted-foreground text-sm flex items-center gap-1 mt-0.5"><ShieldIcon className="size-3" /> {user?.role}</p>
          </div>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card><CardHeader><CardTitle className="text-sm text-muted-foreground">Active Licenses</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">3</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm text-muted-foreground">Properties</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">1</p></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm text-muted-foreground">Total Payments</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">12</p></CardContent></Card>
      </div>
    </div>
  )
}

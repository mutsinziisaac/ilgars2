import { useState } from "react"
import { Link, useMatches } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useAuth } from "@/lib/auth-context"
import { getApplications } from "@/data/licenses"
import {
  MenuIcon,
  UserIcon,
  LogOutIcon,
  LogInIcon,
  BellIcon,
} from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { cn } from "@/lib/utils"

const navLinks = [
  { title: "Services", href: "/portal" },
  { title: "My Applications", href: "/portal/applications" },
  { title: "Payments", href: "/portal/payments" },
]

export function PortalNavbar() {
  const { isAuthenticated, user, country, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const matches = useMatches()
  const currentPath = matches[matches.length - 1]?.fullPath ?? ""

  const allApps = isAuthenticated ? getApplications({ country }) : []
  const pendingCount = allApps.filter((a) => a.status === "submitted" || a.status === "under_review").length
  const notificationCount = 3 // placeholder

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Link to="/portal" className="flex items-center gap-1.5 font-bold">
          <img src="/logo2.png" alt="ILGARS logo" className="size-8 object-contain dark:brightness-150" />
          <span className="hidden sm:inline tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 flex-1 ml-6">
          {navLinks.map((link) => {
            const isActive = link.href === "/portal"
              ? currentPath === "/portal/" || currentPath === "/portal"
              : currentPath === link.href || currentPath.startsWith(link.href + "/")
            return (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "relative px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "text-portal-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.title}
                {isActive && (
                  <span className="absolute inset-x-1 -bottom-[13px] h-0.5 rounded-full bg-portal-primary" />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="flex-1 md:flex-none" />

        {/* Notifications */}
        {isAuthenticated && (
          <Link to="/portal/notifications" className="relative flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <BellIcon className="size-[18px]" />
            {notificationCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-background">{notificationCount}</span>
            )}
          </Link>
        )}

        <ThemeToggle />

        {isAuthenticated ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 transition-colors hover:bg-muted">
                <Avatar className="size-7">
                  <AvatarFallback className="text-[10px] bg-portal-primary text-white">
                    {user?.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline text-sm font-medium">{user?.name.split(" ")[0]}</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to="/portal/profile"><UserIcon className="mr-2 size-4" /> Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-red-600 focus:text-red-600">
                <LogOutIcon className="mr-2 size-4" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button size="sm" asChild className="bg-portal-primary text-white hover:bg-portal-primary-hover px-5">
            <Link to="/login"><LogInIcon className="mr-1.5 size-3.5" /> Sign in</Link>
          </Button>
        )}

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon-sm">
              <MenuIcon className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <nav className="flex flex-col gap-2 pt-6">
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  variant="ghost"
                  className="justify-start"
                  asChild
                  onClick={() => setMobileOpen(false)}
                >
                  <Link to={link.href}>{link.title}</Link>
                </Button>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

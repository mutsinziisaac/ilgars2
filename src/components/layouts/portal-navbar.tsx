import { useState } from "react"
import { Link, useMatches } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useAuth } from "@/lib/auth-context"
import { COUNTRIES, type CountryCode } from "@/lib/constants"
import {
  MenuIcon,
  UserIcon,
  LogOutIcon,
  LogInIcon,
  XIcon,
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
  const { isAuthenticated, user, country, setCountry, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const matches = useMatches()
  const currentPath = matches[matches.length - 1]?.fullPath ?? ""

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Link to="/portal" className="flex items-center gap-1 font-bold">
          <img src="/logo2.png" alt="ILGARS logo" className="size-8 object-contain dark:brightness-150" />
          <span className="hidden sm:inline tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 flex-1 ml-6">
          {navLinks.map((link) => {
            const isActive = currentPath === link.href || currentPath.startsWith(link.href + "/")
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

        <Select value={country} onValueChange={(v) => setCountry(v as CountryCode)}>
          <SelectTrigger className="h-8 w-auto gap-1 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.values(COUNTRIES).map((c) => (
              <SelectItem key={c.code} value={c.code}>
                {c.flag} {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <ThemeToggle />

        {isAuthenticated ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2">
                <Avatar className="size-6">
                  <AvatarFallback className="text-[10px]">
                    {user?.name.split(" ").map((n) => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline text-sm">{user?.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link to="/portal/profile"><UserIcon className="mr-2 size-4" /> Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout}>
                <LogOutIcon className="mr-2 size-4" /> Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button size="sm" asChild>
            <Link to="/login"><LogInIcon className="mr-1 size-3" /> Sign in</Link>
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

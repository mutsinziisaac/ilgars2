import type { ReactNode } from "react"
import { PortalNavbar } from "./portal-navbar"

export function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PortalNavbar />
      <main className="flex-1">{children}</main>
    </div>
  )
}

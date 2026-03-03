import type { ReactNode } from "react"
import { PortalNavbar } from "./portal-navbar"
import { Link } from "@tanstack/react-router"

export function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PortalNavbar />
      <main className="flex-1">{children}</main>
      <footer className="border-t bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <div className="flex items-center gap-1 font-bold">
                <img src="/logo2.png" alt="ILGARS logo" className="size-7 object-contain dark:brightness-150" />
                <span className="tracking-wide" style={{ fontFamily: "'Rajdhani', sans-serif" }}>ILGARS</span>
              </div>
              <p className="text-muted-foreground mt-2 text-sm">
                Integrated Local Government Administration and Revenue Mobilisation Solution
              </p>
            </div>
            <div>
              <h4 className="mb-3 font-semibold text-sm">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/portal/licenses" className="hover:text-foreground transition-colors">Licenses</Link></li>
                <li><Link to="/portal/permits" className="hover:text-foreground transition-colors">Permits</Link></li>
                <li><Link to="/portal/parking" className="hover:text-foreground transition-colors">Parking</Link></li>
                <li><Link to="/portal/payments" className="hover:text-foreground transition-colors">Payments</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 font-semibold text-sm">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><span className="hover:text-foreground cursor-pointer transition-colors">Help Center</span></li>
                <li><span className="hover:text-foreground cursor-pointer transition-colors">Contact Us</span></li>
                <li><span className="hover:text-foreground cursor-pointer transition-colors">Privacy Policy</span></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t pt-4 text-center text-xs text-muted-foreground">
            &copy; 2026 ILGARS. Digital Government Services Platform.
          </div>
        </div>
      </footer>
    </div>
  )
}

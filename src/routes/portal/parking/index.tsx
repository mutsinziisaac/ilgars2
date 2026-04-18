import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { BackButton } from "@/components/shared/back-button"
import { useAuth } from "@/lib/auth-context"
import { getParkingZones } from "@/data/transport"
import { getBusTaxiParks } from "@/data/parking"
import { BusFrontIcon, MapIcon, TicketIcon } from "lucide-react"
import { BuyTicketTab } from "@/components/shared/parking/buy-ticket-tab"
import { MyTicketsTab } from "@/components/shared/parking/my-tickets-tab"
import { BusTaxiSubscriptionSection } from "@/components/shared/parking/bus-taxi-subscription-section"

export const Route = createFileRoute("/portal/parking/")({ component: ParkingPage })

const sections = [
  { id: "street", label: "Street Parking", icon: MapIcon },
  { id: "park-subscription", label: "Bus/Taxi Park Subscription", icon: BusFrontIcon },
] as const

const tabs = [
  { id: "buy", label: "Buy Ticket", icon: MapIcon },
  { id: "tickets", label: "My Tickets", icon: TicketIcon },
] as const

function ParkingPage() {
  const { country } = useAuth()
  const zones = getParkingZones(country)
  const parks = getBusTaxiParks(country)
  const [section, setSection] = useState<string>("street")
  const [tab, setTab] = useState<string>("buy")

  return (
    <div className="min-h-screen bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <div>
          <div className="flex items-center gap-3">
            <BackButton />
            <h1 className="text-2xl font-bold tracking-tight">Parking</h1>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Manage street parking tickets or subscribe to bus and taxi parks in Maputo by month.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {sections.map((item) => {
            const active = section === item.id
            return (
              <button key={item.id} onClick={() => setSection(item.id)} className={`rounded-2xl border p-4 text-left transition-all ${active ? "border-portal-primary bg-portal-primary/5 shadow-sm" : "hover:border-portal-primary/30 bg-background"}`}>
                <div className="flex items-center gap-3">
                  <div className={`rounded-xl p-2 ${active ? "bg-portal-primary text-white" : "bg-muted text-muted-foreground"}`}>
                    <item.icon className="size-4" />
                  </div>
                  <div>
                    <p className="font-semibold">{item.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.id === "street" ? "Hourly street tickets and issued ticket management." : "Monthly bus and taxi park subscriptions with map selection."}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {section === "street" ? (
          <div className="space-y-5">
            <div className="flex border-b border-border">
              {tabs.map((t) => {
                const active = tab === t.id
                return (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`relative flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "text-portal-primary bg-portal-primary/5"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <t.icon className="size-4" />
                    {t.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-portal-primary rounded-full" />
                    )}
                  </button>
                )
              })}
            </div>
            <div>
              {tab === "buy" && <BuyTicketTab zones={zones} />}
              {tab === "tickets" && <MyTicketsTab />}
            </div>
          </div>
        ) : (
          <BusTaxiSubscriptionSection parks={parks} />
        )}
      </div>
    </div>
  )
}

import { createFileRoute } from "@tanstack/react-router"
import { useState } from "react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { getParkingZones } from "@/data/transport"
import { MapIcon, TicketIcon, WalletIcon } from "lucide-react"
import { BuyTicketTab } from "@/components/shared/parking/buy-ticket-tab"
import { MyTicketsTab } from "@/components/shared/parking/my-tickets-tab"
import { WalletTab } from "@/components/shared/parking/wallet-tab"

export const Route = createFileRoute("/portal/parking/")({ component: ParkingPage })

function ParkingPage() {
  const { country } = useAuth()
  const zones = getParkingZones(country)
  const [tab, setTab] = useState("buy")

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Smart Parking</h1>
        <p className="text-muted-foreground text-sm mt-1">Buy tickets from the map, manage issued tickets, or prepay with your wallet</p>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList variant="line" className="w-full justify-start border-b pb-0">
          <TabsTrigger value="buy" className="gap-1.5"><MapIcon className="size-4" /> Buy Ticket</TabsTrigger>
          <TabsTrigger value="tickets" className="gap-1.5"><TicketIcon className="size-4" /> My Tickets</TabsTrigger>
          <TabsTrigger value="wallet" className="gap-1.5"><WalletIcon className="size-4" /> Wallet</TabsTrigger>
        </TabsList>

        <TabsContent value="buy" className="pt-4">
          <BuyTicketTab zones={zones} />
        </TabsContent>

        <TabsContent value="tickets" className="pt-4">
          <MyTicketsTab />
        </TabsContent>

        <TabsContent value="wallet" className="pt-4">
          <WalletTab zones={zones} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

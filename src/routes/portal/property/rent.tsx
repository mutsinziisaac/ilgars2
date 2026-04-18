import { createFileRoute } from "@tanstack/react-router"
import { PropertyPaymentPage } from "@/components/shared/property-payment-page"

export const Route = createFileRoute("/portal/property/rent")({
  component: () => (
    <PropertyPaymentPage
      title="Property Rent"
      subtitle="Look up a property and pay rent — no login required"
      feeLabel="Monthly Rent"
      feeField="rentAmount"
      backHref="/portal/property"
    />
  ),
})

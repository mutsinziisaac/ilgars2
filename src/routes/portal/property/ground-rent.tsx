import { createFileRoute } from "@tanstack/react-router"
import { PropertyPaymentPage } from "@/components/shared/property-payment-page"

export const Route = createFileRoute("/portal/property/ground-rent")({
  component: () => (
    <PropertyPaymentPage
      title="Ground Rent"
      subtitle="Look up and pay annual ground rent — no login required"
      feeLabel="Annual Ground Rent"
      feeField="groundRent"
      backHref="/portal/property"
    />
  ),
})

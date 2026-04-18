import { createFileRoute } from "@tanstack/react-router"
import { PropertyPaymentPage } from "@/components/shared/property-payment-page"

export const Route = createFileRoute("/portal/property/garbage")({
  component: () => (
    <PropertyPaymentPage
      title="Pay Garbage Fees"
      subtitle="Pay waste collection fees for your property — no login required"
      feeLabel="Monthly Garbage Fee"
      feeField="garbageFee"
      backHref="/portal/property"
    />
  ),
})

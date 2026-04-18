export type OffenseModule = "licensing" | "property" | "transport" | "natural_resources" | "sanitation"

export interface Offense {
  id: string
  module: OffenseModule
  label: string
  description: string
  defaultAmount?: number
}

export const MODULE_LABELS: Record<OffenseModule, string> = {
  licensing: "Licensing",
  property: "Property",
  transport: "Transport",
  natural_resources: "Natural Resources",
  sanitation: "Sanitation",
}

const offenses: Offense[] = [
  // Licensing
  { id: "off-lic-001", module: "licensing", label: "Operating without trade license", description: "Business operating without a valid trade license", defaultAmount: 500_000 },
  { id: "off-lic-002", module: "licensing", label: "Expired business permit", description: "Continuing operations with an expired business permit", defaultAmount: 300_000 },
  { id: "off-lic-003", module: "licensing", label: "Operating outside licensed scope", description: "Conducting activities beyond the scope of the issued license", defaultAmount: 400_000 },
  // Property
  { id: "off-prop-001", module: "property", label: "Unauthorized construction", description: "Construction without an approved building permit", defaultAmount: 1_000_000 },
  { id: "off-prop-002", module: "property", label: "Unapproved property modification", description: "Structural modifications without approval", defaultAmount: 750_000 },
  { id: "off-prop-003", module: "property", label: "Unpaid ground rent", description: "Failure to pay ground rent by the due date", defaultAmount: 200_000 },
  // Transport
  { id: "off-trn-001", module: "transport", label: "Operating without transport license", description: "Public transport vehicle operating without a valid municipal license", defaultAmount: 600_000 },
  { id: "off-trn-002", module: "transport", label: "Expired vehicle permit", description: "Operating a vehicle with an expired transport permit", defaultAmount: 350_000 },
  { id: "off-trn-003", module: "transport", label: "Unauthorized route operation", description: "Operating on a route not covered by the issued permit", defaultAmount: 450_000 },
  // Natural Resources
  { id: "off-nr-001", module: "natural_resources", label: "Illegal resource extraction", description: "Extracting natural resources without authorization", defaultAmount: 2_000_000 },
  { id: "off-nr-002", module: "natural_resources", label: "Unauthorized land clearing", description: "Clearing land without environmental approval", defaultAmount: 1_500_000 },
  // Sanitation
  { id: "off-san-001", module: "sanitation", label: "Illegal waste dumping", description: "Dumping waste in unauthorized locations", defaultAmount: 800_000 },
  { id: "off-san-002", module: "sanitation", label: "Failure to maintain sanitation standards", description: "Premises not meeting required sanitation standards", defaultAmount: 400_000 },
]

export function getOffensesByModule(module: OffenseModule): Offense[] {
  return offenses.filter((o) => o.module === module)
}

export function getOffenseById(id: string): Offense | undefined {
  return offenses.find((o) => o.id === id)
}

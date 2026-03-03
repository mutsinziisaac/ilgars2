import type { Property } from "@/data/types"

export interface PropertyMapProps {
  properties: Property[]
  selectedId: string | null
  onSelect: (property: Property) => void
}

import type { CountryCode } from "@/lib/constants"

export interface AdminUnit {
  id: string
  name: string
  code: string
  parentId: string | null
  level: number
  effectiveDate: string
  country: CountryCode
  childrenCount: number
}

export interface RevenueStation {
  id: string
  code: string
  name: string
  effectiveDate: string
  adminUnitIds: string[]
  staffIds: string[]
  country: CountryCode
}

export interface TurnoverRange {
  min: number
  max: number | null
  fee: number
}

export interface LicenseType {
  id: string
  code: string
  name: string
  category: "license" | "permit"
  feeType: "fixed" | "turnover"
  fixedFee?: number
  turnoverRanges?: TurnoverRange[]
  frequency: "annual" | "quarterly" | "monthly" | "one-time" | "event"
  processingSteps: string[]
  attachments: string[]
  active: boolean
}

export type ApplicationStatus =
  | "draft"
  | "submitted"
  | "under_review"
  | "inspection_scheduled"
  | "inspection_complete"
  | "approved"
  | "rejected"
  | "payment_pending"
  | "issued"
  | "expired"
  | "revoked"

export interface Application {
  id: string
  referenceNumber: string
  typeId: string
  typeName: string
  applicantName: string
  applicantPhone: string
  applicantEmail: string
  applicantId: string
  status: ApplicationStatus
  submittedDate: string
  assignedTo: string | null
  country: CountryCode
  notes: string
  workflowHistory: WorkflowStep[]
}

export interface WorkflowStep {
  id: string
  title: string
  actor: string
  date: string
  notes: string
  status: "completed" | "in_progress" | "pending" | "rejected"
}

export type PropertyType = "residential" | "commercial" | "industrial" | "mixed_use" | "agricultural"
export type PropertyStatus = "active" | "inactive" | "disputed" | "under_review"

export interface Property {
  id: string
  titleNumber: string
  ownerName: string
  address: string
  type: PropertyType
  valuation: number
  rentAmount: number
  groundRent: number
  garbageFee: number
  status: PropertyStatus
  country: CountryCode
  lat: number
  lng: number
}

export type PaymentType = "license" | "property_rent" | "ground_rent" | "parking" | "transport"
export type PaymentMethod = "mobile_money" | "bank_transfer" | "card" | "cash"
export type PaymentStatus = "completed" | "pending" | "failed" | "refunded"

export interface Payment {
  id: string
  referenceNumber: string
  payerName: string
  amount: number
  type: PaymentType
  method: PaymentMethod
  status: PaymentStatus
  date: string
  receiptNumber: string | null
  country: CountryCode
}

export type StaffRole = "Admin" | "Supervisor" | "Officer" | "Inspector"

export interface StaffUser {
  id: string
  name: string
  email: string
  role: StaffRole
  station: string
  lastLogin: string
  status: "active" | "inactive" | "suspended"
  country: CountryCode
  permissions: string[]
}

export interface Citizen {
  id: string
  name: string
  email: string
  phone: string
  nationalId: string
  country: CountryCode
}

export type EnforcementType = "unlicensed_business" | "illegal_construction" | "tax_evasion" | "zoning_violation" | "environmental" | "noise_complaint" | "unauthorized_parking"
export type EnforcementStatus = "reported" | "investigating" | "notice_issued" | "resolved" | "escalated" | "closed"
export type EnforcementPriority = "low" | "medium" | "high" | "critical"

export interface EnforcementTimeline {
  date: string
  action: string
  officer: string
  notes: string
}

export interface EnforcementCase {
  id: string
  caseNumber: string
  type: EnforcementType
  location: string
  officer: string
  status: EnforcementStatus
  priority: EnforcementPriority
  date: string
  description: string
  timeline: EnforcementTimeline[]
  country: CountryCode
  coordinates?: [number, number]
}

export type IntegrationType = "identity" | "payment" | "banking" | "geospatial" | "tax"
export type IntegrationStatus = "active" | "inactive" | "error" | "maintenance"

export interface Integration {
  id: string
  name: string
  type: IntegrationType
  status: IntegrationStatus
  lastSync: string
  endpoint: string
  country: CountryCode
}

export interface RevenueTarget {
  id: string
  stationId: string
  stationName: string
  source: PaymentType
  targetAmount: number
  actualAmount: number
  month: string
  country: CountryCode
}

export type TransportLicenseStatus = "active" | "expired" | "suspended" | "pending"

export interface TransportLicense {
  id: string
  licenseName: string
  vehicleReg: string
  ownerName: string
  route: string
  status: TransportLicenseStatus
  expiryDate: string
  country: CountryCode
}

export interface ParkingZone {
  id: string
  name: string
  code: string
  rate: number
  currency: string
  capacity: number
  occupied: number
  country: CountryCode
  coordinates?: [number, number][]
}

export interface ParkingTicket {
  id: string
  zone: string
  vehicleReg: string
  duration: number
  amount: number
  startTime: string
  status: "active" | "expired" | "cancelled"
  country: CountryCode
}

export type IssuedTicketStatus = "unpaid" | "paid" | "auto_paid" | "overdue" | "subscription_covered"

export interface IssuedTicket {
  id: string
  ticketNumber: string
  vehicleReg: string
  zoneId: string
  zoneName: string
  issueDate: string
  amount: number
  status: IssuedTicketStatus
  officerName: string
  reason: string
  country: CountryCode
}

export type WalletTransactionType = "top_up" | "ticket_payment" | "subscription" | "auto_payment" | "service_payment"

export interface WalletTransaction {
  id: string
  type: WalletTransactionType
  amount: number
  date: string
  description: string
}

export interface ParkingSubscription {
  id: string
  zoneId: string
  zoneName: string
  plan: "weekly" | "monthly"
  amount: number
  startDate: string
  endDate: string
  status: "active" | "expired" | "cancelled"
}

export interface BusTaxiPark {
  id: string
  name: string
  code: string
  type: "bus" | "taxi" | "mixed"
  monthlyRate: number
  currency: string
  capacity: number
  occupied: number
  district: string
  country: CountryCode
  coordinates?: [number, number][]
}

export interface BusTaxiParkSubscription {
  id: string
  parkId: string
  parkName: string
  parkType: "bus" | "taxi" | "mixed"
  months: number
  amount: number
  startDate: string
  endDate: string
  status: "active" | "expired" | "cancelled"
}

export interface RevenueTrend {
  month: string
  amount: number
}

export interface DashboardStats {
  totalRevenue: number
  activeApplications: number
  pendingApplications: number
  registeredProperties: number
  activeLicenses: number
  complianceRate: number
  revenueTrend: RevenueTrend[]
  country: CountryCode
}

export type TransportLicenseCategory = "psv" | "other"

export interface TransportTonnageRate {
  min: number
  max: number | null
  fee: number
}

export interface TransportLicenseType {
  id: string
  code: string
  name: string
  description: string
  category: TransportLicenseCategory
  fixedFee: number
  tonnageRates?: TransportTonnageRate[]
  frequency: "annual"
  icon: string
  attachments: string[]
  country: CountryCode
}

export interface TransportRoute {
  id: string
  name: string
  from: string
  to: string
  coordinates: [number, number][]
  country: CountryCode
}

export type IssuedDocumentType = "license" | "title_deed" | "occupation_permit" | "transport_license" | "property_transfer"
export type IssuedDocumentStatus = "valid" | "expired" | "revoked" | "suspended" | "pending_verification"

export interface IssuedDocument {
  id: string
  documentNumber: string
  type: IssuedDocumentType
  holderName: string
  holderId: string
  issuedDate: string
  expiryDate: string | null
  status: IssuedDocumentStatus
  description: string
  issuingOfficer: string
  country: CountryCode
}

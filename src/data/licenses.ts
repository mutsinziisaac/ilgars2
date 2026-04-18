import type { CountryCode } from "@/lib/constants"
import type { Application, ApplicationStatus, LicenseType, WorkflowStep } from "./types"

// ── License Types ───────────────────────────────────────────────────

const licenseTypes: LicenseType[] = [
  {
    id: "lt-001",
    code: "TL",
    name: "Trade License",
    category: "license",
    feeType: "turnover",
    turnoverRanges: [
      { min: 0, max: 200_000, fee: 5_000 },
      { min: 200_001, max: 1_000_000, fee: 15_000 },
      { min: 1_000_001, max: 5_000_000, fee: 35_000 },
      { min: 5_000_001, max: null, fee: 75_000 },
    ],
    frequency: "annual",
    processingSteps: ["Application Submission", "Document Verification", "Premises Inspection", "Fee Assessment", "Approval", "License Issuance"],
    attachments: ["Business Registration Certificate", "Tax Clearance Certificate", "Premises Photos", "National ID"],
    active: true,
  },
  {
    id: "lt-002",
    code: "CL",
    name: "Concert License",
    category: "license",
    feeType: "fixed",
    fixedFee: 25_000,
    frequency: "event",
    processingSteps: ["Application Submission", "Security Assessment", "Venue Inspection", "Noise Assessment", "Approval"],
    attachments: ["Event Plan", "Venue Booking Confirmation", "Security Plan", "Insurance Certificate"],
    active: true,
  },
  {
    id: "lt-003",
    code: "FL",
    name: "Festive License",
    category: "license",
    feeType: "fixed",
    fixedFee: 15_000,
    frequency: "event",
    processingSteps: ["Application Submission", "Public Safety Review", "Approval"],
    attachments: ["Event Description", "Venue Details", "Public Safety Plan"],
    active: true,
  },
  {
    id: "lt-004",
    code: "PP",
    name: "Parade Permit",
    category: "permit",
    feeType: "fixed",
    fixedFee: 10_000,
    frequency: "event",
    processingSteps: ["Application Submission", "Route Assessment", "Police Clearance", "Approval"],
    attachments: ["Route Map", "Purpose Statement", "Organization Registration"],
    active: true,
  },
  {
    id: "lt-005",
    code: "SEP",
    name: "Special Events Permit",
    category: "permit",
    feeType: "fixed",
    fixedFee: 35_000,
    frequency: "event",
    processingSteps: ["Application Submission", "Venue Inspection", "Safety Assessment", "Environmental Review", "Approval"],
    attachments: ["Event Plan", "Insurance Certificate", "Environmental Impact Statement", "Emergency Plan"],
    active: true,
  },
  {
    id: "lt-006",
    code: "SP",
    name: "Sign Permit",
    category: "permit",
    feeType: "fixed",
    fixedFee: 7_000,
    frequency: "annual",
    processingSteps: ["Application Submission", "Design Review", "Location Assessment", "Approval"],
    attachments: ["Sign Design Mockup", "Location Photos", "Property Owner Consent"],
    active: true,
  },
  {
    id: "lt-007",
    code: "MTL",
    name: "Market Trade License",
    category: "license",
    feeType: "fixed",
    fixedFee: 3_500,
    frequency: "quarterly",
    processingSteps: ["Application Submission", "Stall Allocation", "Health Inspection", "Approval"],
    attachments: ["National ID", "Health Certificate", "Passport Photo"],
    active: true,
  },
  {
    id: "lt-008",
    code: "FDL",
    name: "Food Handling License",
    category: "license",
    feeType: "fixed",
    fixedFee: 12_000,
    frequency: "annual",
    processingSteps: ["Application Submission", "Premises Inspection", "Health & Hygiene Assessment", "Staff Health Checks", "Approval"],
    attachments: ["Health Certificates for Staff", "Premises Photos", "Food Safety Plan", "Business Registration"],
    active: true,
  },
  {
    id: "lt-009",
    code: "RP",
    name: "Residential Planning Permit",
    category: "permit",
    feeType: "fixed",
    fixedFee: 20_000,
    frequency: "one-time",
    processingSteps: ["Application Submission", "Plan Review", "Site Inspection", "Environmental Assessment", "Planning Committee Review", "Approval"],
    attachments: ["Architectural Plans", "Land Title", "Environmental Assessment Report", "Survey Plan"],
    active: true,
  },
  {
    id: "lt-010",
    code: "BP",
    name: "Building Permit",
    category: "permit",
    feeType: "turnover",
    turnoverRanges: [
      { min: 0, max: 2_500_000, fee: 25_000 },
      { min: 2_500_001, max: 10_000_000, fee: 65_000 },
      { min: 10_000_001, max: null, fee: 130_000 },
    ],
    frequency: "one-time",
    processingSteps: ["Application Submission", "Structural Review", "Site Inspection", "Fire Safety Review", "Planning Approval", "Permit Issuance"],
    attachments: ["Structural Engineering Report", "Architectural Plans", "Land Title", "Builder Registration", "Fire Safety Plan"],
    active: true,
  },
  {
    id: "lt-011",
    code: "TRL",
    name: "Transport License",
    category: "license",
    feeType: "fixed",
    fixedFee: 16_000,
    frequency: "annual",
    processingSteps: ["Application Submission", "Vehicle Inspection", "Route Assessment", "Insurance Verification", "Approval"],
    attachments: ["Vehicle Registration", "Driver License", "Insurance Certificate", "Route Proposal", "Vehicle Photos"],
    active: true,
  },
  {
    id: "lt-012",
    code: "PKP",
    name: "Parking Permit",
    category: "permit",
    feeType: "fixed",
    fixedFee: 5_500,
    frequency: "monthly",
    processingSteps: ["Application Submission", "Zone Verification", "Payment", "Permit Issuance"],
    attachments: ["Vehicle Registration", "National ID"],
    active: true,
  },
  {
    id: "lt-013",
    code: "SWL",
    name: "License to Operate Sewage Works",
    category: "license",
    feeType: "fixed",
    fixedFee: 45_000,
    frequency: "annual",
    processingSteps: ["Application Submission", "Technical Review", "Site Inspection", "Environmental Health Review", "Approval", "License Issuance"],
    attachments: ["Engineering Drawings", "Environmental Compliance Certificate", "Site Layout Plan", "Operator Identification"],
    active: true,
  },
  {
    id: "lt-014",
    code: "STL",
    name: "License to Construct a Septic Tank",
    category: "license",
    feeType: "fixed",
    fixedFee: 18_000,
    frequency: "one-time",
    processingSteps: ["Application Submission", "Plan Review", "Site Verification", "Public Health Review", "Approval", "License Issuance"],
    attachments: ["Septic Tank Design", "Site Plan", "Property Ownership Proof", "National ID"],
    active: true,
  },
]

// ── Applications ────────────────────────────────────────────────────

function makeStep(id: string, title: string, actor: string, date: string, notes: string, status: WorkflowStep["status"]): WorkflowStep {
  return { id, title, actor, date, notes, status }
}

const applications: Application[] = [
  {
    id: "app-001", referenceNumber: "MZ-TL-2025-00142", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Maputo Investimentos Lda", applicantPhone: "+258841234567", applicantEmail: "info@maputoinvest.co.mz", applicantId: "cit-mz-001",
    status: "issued", submittedDate: "2025-08-15", assignedTo: "staff-mz-003", country: "MZ",
    notes: "Large wholesale distributor in Mercado Central de Maputo",
    workflowHistory: [
      makeStep("ws-001", "Application Submitted", "Maputo Investimentos Lda", "2025-08-15", "Online submission with all documents", "completed"),
      makeStep("ws-002", "Document Verification", "Ana Machel", "2025-08-17", "All documents verified and in order", "completed"),
      makeStep("ws-003", "Premises Inspection", "Fernando Guebuza", "2025-08-20", "Premises inspected. Meets all requirements", "completed"),
      makeStep("ws-004", "Fee Assessment", "Ana Machel", "2025-08-21", "Annual turnover MZN 3.5M. Fee: MZN 35,000", "completed"),
      makeStep("ws-005", "Approval", "José Craveirinha", "2025-08-23", "Approved. License valid for 12 months", "completed"),
      makeStep("ws-006", "License Issued", "System", "2025-08-23", "Digital license generated: TL-MPT-2025-0142", "completed"),
    ],
  },
  {
    id: "app-002", referenceNumber: "MZ-CL-2025-00078", typeId: "lt-002", typeName: "Concert License",
    applicantName: "Carlos Mondlane", applicantPhone: "+258842345678", applicantEmail: "carlos.mondlane@gmail.com", applicantId: "cit-mz-002",
    status: "approved", submittedDate: "2025-11-01", assignedTo: "staff-mz-006", country: "MZ",
    notes: "New Year concert at Praça da Independência, expected 15,000 attendees",
    workflowHistory: [
      makeStep("ws-007", "Application Submitted", "Carlos Mondlane", "2025-11-01", "Event planned for 31 Dec 2025", "completed"),
      makeStep("ws-008", "Security Assessment", "Fernando Guebuza", "2025-11-05", "Security plan adequate. Police coordination confirmed", "completed"),
      makeStep("ws-009", "Venue Inspection", "Fátima Nhaca", "2025-11-08", "Venue capacity confirmed at 20,000", "completed"),
      makeStep("ws-010", "Noise Assessment", "Environmental Officer", "2025-11-10", "Within acceptable levels. Sound curfew at 2am", "completed"),
      makeStep("ws-011", "Approval", "José Craveirinha", "2025-11-12", "Approved with conditions", "completed"),
    ],
  },
  {
    id: "app-003", referenceNumber: "MZ-BP-2025-00234", typeId: "lt-010", typeName: "Building Permit",
    applicantName: "Xai-Xai Empreendimentos Lda", applicantPhone: "+258844567890", applicantEmail: "projectos@xaixaiempre.co.mz", applicantId: "cit-mz-003",
    status: "under_review", submittedDate: "2025-10-20", assignedTo: "staff-mz-004", country: "MZ",
    notes: "12-storey mixed-use development in Polana. High-value application",
    workflowHistory: [
      makeStep("ws-012", "Application Submitted", "Xai-Xai Empreendimentos Lda", "2025-10-20", "Major commercial development", "completed"),
      makeStep("ws-013", "Structural Review", "Eng. Fernando Guebuza", "2025-10-28", "Structural plans reviewed. Minor revisions requested", "completed"),
      makeStep("ws-014", "Site Inspection", "Fátima Nhaca", "2025-11-02", "Site cleared. Existing structures documented", "completed"),
      makeStep("ws-015", "Fire Safety Review", "Fire Department", "2025-11-15", "Under review — awaiting fire escape plan revision", "in_progress"),
      makeStep("ws-016", "Planning Approval", "Planning Committee", "2025-11-20", "Pending committee session", "pending"),
    ],
  },
  {
    id: "app-004", referenceNumber: "MZ-TL-2025-00198", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Maria Tembe", applicantPhone: "+258856789012", applicantEmail: "maria.tembe@gmail.com", applicantId: "cit-mz-004",
    status: "payment_pending", submittedDate: "2025-09-10", assignedTo: "staff-mz-003", country: "MZ",
    notes: "Fresh produce distributor at Mercado do Peixe",
    workflowHistory: [
      makeStep("ws-017", "Application Submitted", "Maria Tembe", "2025-09-10", "Renewal application", "completed"),
      makeStep("ws-018", "Document Verification", "Ana Machel", "2025-09-12", "Documents verified", "completed"),
      makeStep("ws-019", "Fee Assessment", "Ana Machel", "2025-09-13", "Turnover MZN 500K. Fee: MZN 15,000", "completed"),
      makeStep("ws-020", "Payment Pending", "System", "2025-09-13", "Invoice generated. Awaiting M-Pesa payment", "in_progress"),
    ],
  },
  {
    id: "app-005", referenceNumber: "MZ-FDL-2025-00067", typeId: "lt-008", typeName: "Food Handling License",
    applicantName: "António Sitoe", applicantPhone: "+258840112233", applicantEmail: "antonio.sitoe@outlook.com", applicantId: "cit-mz-005",
    status: "inspection_scheduled", submittedDate: "2025-11-05", assignedTo: "staff-mz-011", country: "MZ",
    notes: "Annual renewal. Previous inspection passed with commendation",
    workflowHistory: [
      makeStep("ws-021", "Application Submitted", "António Sitoe", "2025-11-05", "Renewal of food handling license", "completed"),
      makeStep("ws-022", "Document Verification", "Fátima Nhaca", "2025-11-07", "Staff health certificates updated", "completed"),
      makeStep("ws-023", "Premises Inspection", "Health Inspector", "2025-11-18", "Inspection scheduled for 18 Nov", "in_progress"),
    ],
  },
  {
    id: "app-006", referenceNumber: "MZ-SP-2025-00089", typeId: "lt-006", typeName: "Sign Permit",
    applicantName: "Rosa Cossa", applicantPhone: "+258852123456", applicantEmail: "rosa.cossa@gmail.com", applicantId: "cit-mz-006",
    status: "rejected", submittedDate: "2025-07-20", assignedTo: "staff-mz-003", country: "MZ",
    notes: "Billboard application on Av. Julius Nyerere — rejected due to proximity to school",
    workflowHistory: [
      makeStep("ws-024", "Application Submitted", "Rosa Cossa", "2025-07-20", "Large LED billboard, 12m x 6m", "completed"),
      makeStep("ws-025", "Design Review", "Urban Planning", "2025-07-25", "Design acceptable but location questioned", "completed"),
      makeStep("ws-026", "Location Assessment", "Fernando Guebuza", "2025-07-28", "Location within 200m of primary school. Violates signage policy", "completed"),
      makeStep("ws-027", "Rejection", "José Craveirinha", "2025-08-01", "Rejected: Location violates Policy 4.2.1 — minimum distance from educational institutions", "rejected"),
    ],
  },
  {
    id: "app-007", referenceNumber: "MZ-MTL-2025-00312", typeId: "lt-007", typeName: "Market Trade License",
    applicantName: "João Mabjaia", applicantPhone: "+258845432100", applicantEmail: "joao.mabjaia@gmail.com", applicantId: "cit-mz-007",
    status: "issued", submittedDate: "2025-10-01", assignedTo: "staff-mz-005", country: "MZ",
    notes: "Mercado de Xipamanine stall — textiles and clothing",
    workflowHistory: [
      makeStep("ws-028", "Application Submitted", "João Mabjaia", "2025-10-01", "New market trader application", "completed"),
      makeStep("ws-029", "Stall Allocation", "Market Master", "2025-10-03", "Stall B-14 allocated", "completed"),
      makeStep("ws-030", "Health Inspection", "Health Officer", "2025-10-04", "Passed — textiles, no health concerns", "completed"),
      makeStep("ws-031", "License Issued", "System", "2025-10-05", "Quarterly license issued. Expires 31 Dec 2025", "completed"),
    ],
  },
  {
    id: "app-008", referenceNumber: "MZ-TRL-2025-00156", typeId: "lt-011", typeName: "Transport License",
    applicantName: "Maputo Investimentos Lda", applicantPhone: "+258843456789", applicantEmail: "frota@maputoinvest.co.mz", applicantId: "cit-mz-008",
    status: "issued", submittedDate: "2025-06-12", assignedTo: "staff-mz-007", country: "MZ",
    notes: "Route: Maputo — Matola Express. 14-seater minibus",
    workflowHistory: [
      makeStep("ws-032", "Application Submitted", "Maputo Investimentos Lda", "2025-06-12", "New route license application", "completed"),
      makeStep("ws-033", "Vehicle Inspection", "Transport Inspector", "2025-06-15", "Vehicle MAE 234K passed inspection", "completed"),
      makeStep("ws-034", "Route Assessment", "Transport Officer", "2025-06-18", "Route viable. No conflicts", "completed"),
      makeStep("ws-035", "Insurance Verification", "Ana Machel", "2025-06-19", "Comprehensive insurance verified", "completed"),
      makeStep("ws-036", "License Issued", "System", "2025-06-20", "Annual license issued", "completed"),
    ],
  },
  {
    id: "app-009", referenceNumber: "MZ-PP-2025-00023", typeId: "lt-004", typeName: "Parade Permit",
    applicantName: "Carlos Mondlane", applicantPhone: "+258844321000", applicantEmail: "carlos.mondlane@cultura.org.mz", applicantId: "cit-mz-009",
    status: "submitted", submittedDate: "2025-11-10", assignedTo: null, country: "MZ",
    notes: "Cultural parade through Baixa de Maputo. Expected 5,000 participants",
    workflowHistory: [
      makeStep("ws-037", "Application Submitted", "Carlos Mondlane", "2025-11-10", "Cultural celebration parade, 2 Jan 2026", "completed"),
    ],
  },
  {
    id: "app-010", referenceNumber: "MZ-RP-2025-00045", typeId: "lt-009", typeName: "Residential Planning Permit",
    applicantName: "Xai-Xai Empreendimentos Lda", applicantPhone: "+258841999888", applicantEmail: "habitacao@xaixaiempre.co.mz", applicantId: "cit-mz-010",
    status: "inspection_complete", submittedDate: "2025-09-25", assignedTo: "staff-mz-004", country: "MZ",
    notes: "50-unit affordable housing estate in Matola",
    workflowHistory: [
      makeStep("ws-038", "Application Submitted", "Xai-Xai Empreendimentos Lda", "2025-09-25", "Affordable housing project", "completed"),
      makeStep("ws-039", "Plan Review", "Urban Planning Dept", "2025-10-05", "Plans meet zoning requirements", "completed"),
      makeStep("ws-040", "Site Inspection", "Fernando Guebuza", "2025-10-12", "Site suitable. Drainage adequate", "completed"),
      makeStep("ws-041", "Environmental Assessment", "MICOA Liaison", "2025-10-20", "EIA approved. Low environmental impact", "completed"),
      makeStep("ws-042", "Planning Committee Review", "Committee", "2025-11-01", "Pending next committee meeting", "in_progress"),
    ],
  },
  {
    id: "app-011", referenceNumber: "MZ-TL-2025-00567", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Rosa Cossa", applicantPhone: "+258842345678", applicantEmail: "rosa.cossa@comercio.co.mz", applicantId: "cit-mz-011",
    status: "issued", submittedDate: "2025-07-10", assignedTo: "staff-mz-003", country: "MZ",
    notes: "Major retail complex on Av. 25 de Setembro. Annual renewal",
    workflowHistory: [
      makeStep("ws-043", "Application Submitted", "Rosa Cossa", "2025-07-10", "Annual renewal", "completed"),
      makeStep("ws-044", "Document Verification", "Ana Machel", "2025-07-12", "AT compliance verified", "completed"),
      makeStep("ws-045", "Premises Inspection", "Municipal Inspector", "2025-07-15", "All fire exits clear, signage adequate", "completed"),
      makeStep("ws-046", "Fee Assessment", "Ana Machel", "2025-07-16", "Annual turnover MZN 8M. Fee: MZN 75,000", "completed"),
      makeStep("ws-047", "License Issued", "System", "2025-07-18", "Trade license issued", "completed"),
    ],
  },
  {
    id: "app-012", referenceNumber: "MZ-FDL-2025-00234", typeId: "lt-008", typeName: "Food Handling License",
    applicantName: "António Sitoe", applicantPhone: "+258843456789", applicantEmail: "antonio.sitoe@restaurante.co.mz", applicantId: "cit-mz-012",
    status: "issued", submittedDate: "2025-08-01", assignedTo: "staff-mz-010", country: "MZ",
    notes: "Premium restaurant in Polana. Exemplary compliance record",
    workflowHistory: [
      makeStep("ws-048", "Application Submitted", "António Sitoe", "2025-08-01", "Annual renewal — Polana branch", "completed"),
      makeStep("ws-049", "Premises Inspection", "Health Inspector Fátima Nhaca", "2025-08-05", "Kitchen hygiene rating: A. All staff certified", "completed"),
      makeStep("ws-050", "License Issued", "System", "2025-08-06", "Food license renewed", "completed"),
    ],
  },
  {
    id: "app-013", referenceNumber: "MZ-BP-2025-00189", typeId: "lt-010", typeName: "Building Permit",
    applicantName: "Maputo Investimentos Lda", applicantPhone: "+258840111222", applicantEmail: "projectos@maputoinvest.co.mz", applicantId: "cit-mz-013",
    status: "under_review", submittedDate: "2025-10-05", assignedTo: "staff-mz-004", country: "MZ",
    notes: "Costa do Sol Phase 3 — 25-storey office tower",
    workflowHistory: [
      makeStep("ws-051", "Application Submitted", "Maputo Investimentos Lda", "2025-10-05", "Major commercial development", "completed"),
      makeStep("ws-052", "Structural Review", "Municipal Engineer", "2025-10-15", "Structural plans under review", "in_progress"),
      makeStep("ws-053", "Site Inspection", "Municipal Inspector", "2025-10-20", "Pending", "pending"),
    ],
  },
  {
    id: "app-014", referenceNumber: "MZ-SEP-2025-00034", typeId: "lt-005", typeName: "Special Events Permit",
    applicantName: "Carlos Mondlane", applicantPhone: "+258842000000", applicantEmail: "carlos.mondlane@eventos.co.mz", applicantId: "cit-mz-014",
    status: "approved", submittedDate: "2025-10-25", assignedTo: "staff-mz-002", country: "MZ",
    notes: "Maputo Tech Summit 2026 — FACIM, 3-day event, 5,000 delegates",
    workflowHistory: [
      makeStep("ws-054", "Application Submitted", "Carlos Mondlane", "2025-10-25", "Corporate tech conference", "completed"),
      makeStep("ws-055", "Venue Inspection", "Municipal Inspector", "2025-10-30", "FACIM facilities confirmed adequate", "completed"),
      makeStep("ws-056", "Safety Assessment", "Fire & Safety Dept", "2025-11-02", "All safety requirements met", "completed"),
      makeStep("ws-057", "Approval", "José Craveirinha", "2025-11-05", "Approved", "completed"),
    ],
  },
  {
    id: "app-015", referenceNumber: "MZ-TL-2025-00601", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Maria Tembe", applicantPhone: "+258841222333", applicantEmail: "maria.tembe@comercio.co.mz", applicantId: "cit-mz-015",
    status: "payment_pending", submittedDate: "2025-10-30", assignedTo: "staff-mz-004", country: "MZ",
    notes: "Wholesale textile traders cooperative in Beira",
    workflowHistory: [
      makeStep("ws-058", "Application Submitted", "Maria Tembe", "2025-10-30", "Group trade license application", "completed"),
      makeStep("ws-059", "Document Verification", "Fernando Guebuza", "2025-11-01", "Cooperative registration verified", "completed"),
      makeStep("ws-060", "Fee Assessment", "Fernando Guebuza", "2025-11-03", "Combined turnover MZN 4M. Fee: MZN 35,000", "completed"),
      makeStep("ws-061", "Payment Notice", "System", "2025-11-03", "M-Pesa payment link sent", "in_progress"),
    ],
  },
  {
    id: "app-016", referenceNumber: "MZ-MTL-2025-00890", typeId: "lt-007", typeName: "Market Trade License",
    applicantName: "Rosa Cossa", applicantPhone: "+258845678901", applicantEmail: "rosa.cossa@yahoo.com", applicantId: "cit-mz-016",
    status: "issued", submittedDate: "2025-09-15", assignedTo: "staff-mz-005", country: "MZ",
    notes: "Food vendor at Mercado de Xipamanine, Maputo",
    workflowHistory: [
      makeStep("ws-062", "Application Submitted", "Rosa Cossa", "2025-09-15", "Market stall food vendor", "completed"),
      makeStep("ws-063", "Health Inspection", "Health Officer Maputo", "2025-09-17", "Food handling standards met", "completed"),
      makeStep("ws-064", "License Issued", "System", "2025-09-18", "Quarterly market license issued", "completed"),
    ],
  },
  {
    id: "app-017", referenceNumber: "MZ-TRL-2025-00445", typeId: "lt-011", typeName: "Transport License",
    applicantName: "João Mabjaia", applicantPhone: "+258840444555", applicantEmail: "joao.mabjaia@transportes.co.mz", applicantId: "cit-mz-017",
    status: "issued", submittedDate: "2025-05-20", assignedTo: "staff-mz-006", country: "MZ",
    notes: "Route: Maputo — Beira. 33-seater coach",
    workflowHistory: [
      makeStep("ws-065", "Application Submitted", "João Mabjaia", "2025-05-20", "Inter-provincial route license", "completed"),
      makeStep("ws-066", "Vehicle Inspection", "INATTER Liaison", "2025-05-25", "Vehicle MAE 456B passed inspection", "completed"),
      makeStep("ws-067", "License Issued", "System", "2025-05-28", "Annual transport license issued", "completed"),
    ],
  },
  {
    id: "app-018", referenceNumber: "MZ-SP-2025-00112", typeId: "lt-006", typeName: "Sign Permit",
    applicantName: "Maputo Investimentos Lda", applicantPhone: "+258843000111", applicantEmail: "sinaletica@maputoinvest.co.mz", applicantId: "cit-mz-018",
    status: "submitted", submittedDate: "2025-11-08", assignedTo: null, country: "MZ",
    notes: "New branch signage at Av. Eduardo Mondlane, Maputo",
    workflowHistory: [
      makeStep("ws-068", "Application Submitted", "Maputo Investimentos Lda", "2025-11-08", "External branch signage — illuminated", "completed"),
    ],
  },
  {
    id: "app-019", referenceNumber: "MZ-RP-2025-00067", typeId: "lt-009", typeName: "Residential Planning Permit",
    applicantName: "Xai-Xai Empreendimentos Lda", applicantPhone: "+258842888999", applicantEmail: "projectos@xaixaiempre.co.mz", applicantId: "cit-mz-019",
    status: "inspection_scheduled", submittedDate: "2025-10-15", assignedTo: "staff-mz-003", country: "MZ",
    notes: "Gated community — 120 townhouses in Sommerschield",
    workflowHistory: [
      makeStep("ws-069", "Application Submitted", "Xai-Xai Empreendimentos Lda", "2025-10-15", "Major residential development", "completed"),
      makeStep("ws-070", "Plan Review", "Municipal Planning", "2025-10-25", "Plans reviewed. Density within limits", "completed"),
      makeStep("ws-071", "Site Inspection", "Municipal Inspector", "2025-11-12", "Inspection date scheduled", "in_progress"),
    ],
  },
  {
    id: "app-020", referenceNumber: "MZ-PKP-2025-00789", typeId: "lt-012", typeName: "Parking Permit",
    applicantName: "António Sitoe", applicantPhone: "+258840123456", applicantEmail: "antonio.sitoe@gmail.com", applicantId: "cit-mz-020",
    status: "issued", submittedDate: "2025-11-01", assignedTo: "staff-mz-004", country: "MZ",
    notes: "Monthly Baixa parking permit — Zone A",
    workflowHistory: [
      makeStep("ws-072", "Application Submitted", "António Sitoe", "2025-11-01", "Monthly parking permit", "completed"),
      makeStep("ws-073", "Permit Issued", "System", "2025-11-01", "Automated issuance — Zone A", "completed"),
    ],
  },
  {
    id: "app-021", referenceNumber: "MZ-TL-2025-00234", typeId: "lt-001", typeName: "Trade License",
    applicantName: "João Mabjaia", applicantPhone: "+258844567890", applicantEmail: "joao.mabjaia@comercio.co.mz", applicantId: "cit-mz-021",
    status: "issued", submittedDate: "2025-06-20", assignedTo: "staff-mz-002", country: "MZ",
    notes: "Major retail chain — Nampula branch. Annual renewal",
    workflowHistory: [
      makeStep("ws-074", "Application Submitted", "João Mabjaia", "2025-06-20", "Annual renewal — Nampula branch", "completed"),
      makeStep("ws-075", "Document Verification", "Ana Machel", "2025-06-22", "AT clearance verified", "completed"),
      makeStep("ws-076", "Premises Inspection", "Municipal Inspector", "2025-06-25", "Premises in good condition", "completed"),
      makeStep("ws-077", "License Issued", "System", "2025-06-27", "Trade license renewed", "completed"),
    ],
  },
  {
    id: "app-022", referenceNumber: "MZ-FDL-2025-00156", typeId: "lt-008", typeName: "Food Handling License",
    applicantName: "Maria Tembe", applicantPhone: "+258842345678", applicantEmail: "maria.tembe@restaurante.co.mz", applicantId: "cit-mz-022",
    status: "issued", submittedDate: "2025-07-15", assignedTo: "staff-mz-010", country: "MZ",
    notes: "Popular restaurant chain in Beira. Consistent compliance",
    workflowHistory: [
      makeStep("ws-078", "Application Submitted", "Maria Tembe", "2025-07-15", "Annual food license renewal", "completed"),
      makeStep("ws-079", "Premises Inspection", "Health Authority", "2025-07-18", "Grade A hygiene rating", "completed"),
      makeStep("ws-080", "License Issued", "System", "2025-07-19", "Food handling license issued", "completed"),
    ],
  },
  {
    id: "app-023", referenceNumber: "MZ-BP-2025-00098", typeId: "lt-010", typeName: "Building Permit",
    applicantName: "Xai-Xai Empreendimentos Lda", applicantPhone: "+258842678901", applicantEmail: "construcao@xaixaiempre.co.mz", applicantId: "cit-mz-023",
    status: "under_review", submittedDate: "2025-09-28", assignedTo: "staff-mz-004", country: "MZ",
    notes: "Polana Executive Residences — 8-storey luxury apartments",
    workflowHistory: [
      makeStep("ws-081", "Application Submitted", "Xai-Xai Empreendimentos Lda", "2025-09-28", "Luxury residential development", "completed"),
      makeStep("ws-082", "Structural Review", "Municipal Engineer", "2025-10-08", "Structural plans approved with minor modifications", "completed"),
      makeStep("ws-083", "Environmental Review", "MICOA Liaison", "2025-10-20", "Environmental assessment in progress", "in_progress"),
    ],
  },
  {
    id: "app-024", referenceNumber: "MZ-SEP-2025-00019", typeId: "lt-005", typeName: "Special Events Permit",
    applicantName: "Carlos Mondlane", applicantPhone: "+258844111222", applicantEmail: "carlos.mondlane@festival.co.mz", applicantId: "cit-mz-024",
    status: "approved", submittedDate: "2025-10-10", assignedTo: "staff-mz-001", country: "MZ",
    notes: "Festival de Marrabenta 2025 — Estádio da Machava, 2-day music festival, 30,000 capacity",
    workflowHistory: [
      makeStep("ws-084", "Application Submitted", "Carlos Mondlane", "2025-10-10", "Annual music festival", "completed"),
      makeStep("ws-085", "Venue Inspection", "Municipal Inspector", "2025-10-15", "Estádio da Machava cleared for event", "completed"),
      makeStep("ws-086", "Safety Assessment", "Fire Service", "2025-10-18", "Fire safety measures approved", "completed"),
      makeStep("ws-087", "Environmental Review", "MICOA", "2025-10-20", "Noise and waste management plans approved", "completed"),
      makeStep("ws-088", "Approval", "José Craveirinha", "2025-10-22", "Approved with standard conditions", "completed"),
    ],
  },
  {
    id: "app-025", referenceNumber: "MZ-TL-2025-00278", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Rosa Cossa", applicantPhone: "+258849876543", applicantEmail: "rosa.cossa@mercado.org.mz", applicantId: "cit-mz-025",
    status: "inspection_scheduled", submittedDate: "2025-11-01", assignedTo: "staff-mz-002", country: "MZ",
    notes: "Collective trade license for Mercado Central traders",
    workflowHistory: [
      makeStep("ws-089", "Application Submitted", "Rosa Cossa", "2025-11-01", "Collective license — 45 traders", "completed"),
      makeStep("ws-090", "Document Verification", "Ana Machel", "2025-11-04", "Association registration verified", "completed"),
      makeStep("ws-091", "Premises Inspection", "Municipal Inspector", "2025-11-15", "Scheduled for market-wide inspection", "in_progress"),
    ],
  },
  {
    id: "app-026", referenceNumber: "MZ-CL-2025-00045", typeId: "lt-002", typeName: "Concert License",
    applicantName: "João Mabjaia", applicantPhone: "+258844333444", applicantEmail: "joao.mabjaia@musica.co.mz", applicantId: "cit-mz-026",
    status: "payment_pending", submittedDate: "2025-10-28", assignedTo: "staff-mz-005", country: "MZ",
    notes: "Marrabenta Concert 2025 — Estádio de Nampula",
    workflowHistory: [
      makeStep("ws-092", "Application Submitted", "João Mabjaia", "2025-10-28", "Annual concert event", "completed"),
      makeStep("ws-093", "Security Assessment", "Police Liaison", "2025-11-02", "Security requirements documented", "completed"),
      makeStep("ws-094", "Venue Inspection", "Municipal Inspector", "2025-11-04", "Stadium capacity verified", "completed"),
      makeStep("ws-095", "Fee Notice", "System", "2025-11-05", "MZN 25,000 — payment via M-Pesa", "in_progress"),
    ],
  },
  {
    id: "app-027", referenceNumber: "MZ-MTL-2025-00678", typeId: "lt-007", typeName: "Market Trade License",
    applicantName: "Maria Tembe", applicantPhone: "+258848765432", applicantEmail: "maria.tembe@yahoo.com", applicantId: "cit-mz-027",
    status: "issued", submittedDate: "2025-10-05", assignedTo: "staff-mz-003", country: "MZ",
    notes: "Mercado de Matola — household goods vendor",
    workflowHistory: [
      makeStep("ws-096", "Application Submitted", "Maria Tembe", "2025-10-05", "New market trader", "completed"),
      makeStep("ws-097", "Stall Allocation", "Market Manager", "2025-10-07", "Stall TM-22 allocated", "completed"),
      makeStep("ws-098", "License Issued", "System", "2025-10-08", "Quarterly license issued", "completed"),
    ],
  },
  {
    id: "app-028", referenceNumber: "MZ-FL-2025-00012", typeId: "lt-003", typeName: "Festive License",
    applicantName: "Carlos Mondlane", applicantPhone: "+258842111222", applicantEmail: "carlos.mondlane@turismo.gov.mz", applicantId: "cit-mz-028",
    status: "approved", submittedDate: "2025-11-05", assignedTo: "staff-mz-006", country: "MZ",
    notes: "Festival da Ilha de Moçambique celebration",
    workflowHistory: [
      makeStep("ws-099", "Application Submitted", "Carlos Mondlane", "2025-11-05", "Annual cultural festival", "completed"),
      makeStep("ws-100", "Public Safety Review", "Police & Fire Service", "2025-11-08", "Safety plans adequate", "completed"),
      makeStep("ws-101", "Approval", "José Craveirinha", "2025-11-10", "Approved — annual cultural event", "completed"),
    ],
  },
  {
    id: "app-029", referenceNumber: "MZ-TRL-2025-00234", typeId: "lt-011", typeName: "Transport License",
    applicantName: "Maputo Investimentos Lda", applicantPhone: "+258842555666", applicantEmail: "frota@maputoinvest.co.mz", applicantId: "cit-mz-029",
    status: "issued", submittedDate: "2025-04-15", assignedTo: "staff-mz-007", country: "MZ",
    notes: "Route: Maputo — Nampula Express. 45-seater coach",
    workflowHistory: [
      makeStep("ws-102", "Application Submitted", "Maputo Investimentos Lda", "2025-04-15", "Inter-city route license", "completed"),
      makeStep("ws-103", "Vehicle Inspection", "INATTER Liaison", "2025-04-20", "Vehicle MAE 8891-20 passed inspection", "completed"),
      makeStep("ws-104", "License Issued", "System", "2025-04-22", "Annual transport license issued", "completed"),
    ],
  },
  {
    id: "app-030", referenceNumber: "MZ-RP-2025-00034", typeId: "lt-009", typeName: "Residential Planning Permit",
    applicantName: "Xai-Xai Empreendimentos Lda", applicantPhone: "+258842777888", applicantEmail: "planeamento@xaixaiempre.co.mz", applicantId: "cit-mz-030",
    status: "submitted", submittedDate: "2025-11-12", assignedTo: null, country: "MZ",
    notes: "Luxury estate development — Costa do Sol, Maputo",
    workflowHistory: [
      makeStep("ws-105", "Application Submitted", "Xai-Xai Empreendimentos Lda", "2025-11-12", "70-unit gated community", "completed"),
    ],
  },
]

export function getLicenseTypes(): LicenseType[] {
  return licenseTypes
}

export function getLicenseTypeById(id: string): LicenseType | undefined {
  return licenseTypes.find((type) => type.id === id)
}

export function getApplications(filters?: {
  country?: CountryCode
  status?: ApplicationStatus
  typeId?: string
  search?: string
}): Application[] {
  let result = applications

  if (filters?.country) result = result.filter((app) => app.country === filters.country)
  if (filters?.status) result = result.filter((app) => app.status === filters.status)
  if (filters?.typeId) result = result.filter((app) => app.typeId === filters.typeId)

  if (filters?.search) {
    const search = filters.search.toLowerCase()
    result = result.filter((app) =>
      app.referenceNumber.toLowerCase().includes(search)
      || app.applicantName.toLowerCase().includes(search)
      || app.typeName.toLowerCase().includes(search)
    )
  }

  return result
}

export function getApplicationById(id: string): Application | undefined {
  return applications.find((app) => app.id === id)
}

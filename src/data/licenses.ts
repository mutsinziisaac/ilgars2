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
      { min: 0, max: 5_000_000, fee: 100_000 },
      { min: 5_000_001, max: 20_000_000, fee: 350_000 },
      { min: 20_000_001, max: 100_000_000, fee: 750_000 },
      { min: 100_000_001, max: null, fee: 1_500_000 },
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
    fixedFee: 500_000,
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
    fixedFee: 300_000,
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
    fixedFee: 200_000,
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
    fixedFee: 750_000,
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
    fixedFee: 150_000,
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
    fixedFee: 80_000,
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
    fixedFee: 250_000,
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
    fixedFee: 450_000,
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
      { min: 0, max: 50_000_000, fee: 500_000 },
      { min: 50_000_001, max: 200_000_000, fee: 1_500_000 },
      { min: 200_000_001, max: null, fee: 3_000_000 },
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
    fixedFee: 350_000,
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
    fixedFee: 120_000,
    frequency: "monthly",
    processingSteps: ["Application Submission", "Zone Verification", "Payment", "Permit Issuance"],
    attachments: ["Vehicle Registration", "National ID"],
    active: true,
  },
]

// ── Applications ────────────────────────────────────────────────────

function makeStep(id: string, title: string, actor: string, date: string, notes: string, status: WorkflowStep["status"]): WorkflowStep {
  return { id, title, actor, date, notes, status }
}

const applications: Application[] = [
  // ── Uganda Applications ──
  {
    id: "app-001", referenceNumber: "UG-TL-2025-00142", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Mukasa Trading Enterprises", applicantPhone: "+256701234567", applicantEmail: "info@mukasatrading.co.ug", applicantId: "cit-ug-001",
    status: "issued", submittedDate: "2025-08-15", assignedTo: "staff-ug-003", country: "UG",
    notes: "Large wholesale distributor in Nakasero market",
    workflowHistory: [
      makeStep("ws-001", "Application Submitted", "Mukasa Trading", "2025-08-15", "Online submission with all documents", "completed"),
      makeStep("ws-002", "Document Verification", "Grace Namulondo", "2025-08-17", "All documents verified and in order", "completed"),
      makeStep("ws-003", "Premises Inspection", "James Ssemakula", "2025-08-20", "Premises inspected. Meets all requirements", "completed"),
      makeStep("ws-004", "Fee Assessment", "Grace Namulondo", "2025-08-21", "Annual turnover UGX 85M. Fee: UGX 750,000", "completed"),
      makeStep("ws-005", "Approval", "Robert Kizza", "2025-08-23", "Approved. License valid for 12 months", "completed"),
      makeStep("ws-006", "License Issued", "System", "2025-08-23", "Digital license generated: TL-KLA-2025-0142", "completed"),
    ],
  },
  {
    id: "app-002", referenceNumber: "UG-CL-2025-00078", typeId: "lt-002", typeName: "Concert License",
    applicantName: "Kampala Events Ltd", applicantPhone: "+256772345678", applicantEmail: "events@kampalaevents.ug", applicantId: "cit-ug-002",
    status: "approved", submittedDate: "2025-11-01", assignedTo: "staff-ug-006", country: "UG",
    notes: "New Year concert at Lugogo Cricket Oval, expected 15,000 attendees",
    workflowHistory: [
      makeStep("ws-007", "Application Submitted", "Kampala Events Ltd", "2025-11-01", "Event planned for 31 Dec 2025", "completed"),
      makeStep("ws-008", "Security Assessment", "Inspector David Ochen", "2025-11-05", "Security plan adequate. Police coordination confirmed", "completed"),
      makeStep("ws-009", "Venue Inspection", "James Ssemakula", "2025-11-08", "Venue capacity confirmed at 20,000", "completed"),
      makeStep("ws-010", "Noise Assessment", "Environmental Officer", "2025-11-10", "Within acceptable levels. Sound curfew at 2am", "completed"),
      makeStep("ws-011", "Approval", "Robert Kizza", "2025-11-12", "Approved with conditions", "completed"),
    ],
  },
  {
    id: "app-003", referenceNumber: "UG-BP-2025-00234", typeId: "lt-010", typeName: "Building Permit",
    applicantName: "Nakasero Heights Development", applicantPhone: "+256704567890", applicantEmail: "projects@nakaseroheights.com", applicantId: "cit-ug-003",
    status: "under_review", submittedDate: "2025-10-20", assignedTo: "staff-ug-004", country: "UG",
    notes: "12-storey mixed-use development on Nakasero Hill. High-value application",
    workflowHistory: [
      makeStep("ws-012", "Application Submitted", "Nakasero Heights Development", "2025-10-20", "Major commercial development", "completed"),
      makeStep("ws-013", "Structural Review", "Eng. Patrick Musoke", "2025-10-28", "Structural plans reviewed. Minor revisions requested", "completed"),
      makeStep("ws-014", "Site Inspection", "Inspector David Ochen", "2025-11-02", "Site cleared. Existing structures documented", "completed"),
      makeStep("ws-015", "Fire Safety Review", "Fire Department", "2025-11-15", "Under review — awaiting fire escape plan revision", "in_progress"),
      makeStep("ws-016", "Planning Approval", "Planning Committee", "2025-11-20", "Pending committee session", "pending"),
    ],
  },
  {
    id: "app-004", referenceNumber: "UG-TL-2025-00198", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Owino Fresh Foods", applicantPhone: "+256756789012", applicantEmail: "fresh@owinofresh.co.ug", applicantId: "cit-ug-004",
    status: "payment_pending", submittedDate: "2025-09-10", assignedTo: "staff-ug-003", country: "UG",
    notes: "Fresh produce distributor at Owino Market",
    workflowHistory: [
      makeStep("ws-017", "Application Submitted", "Owino Fresh Foods", "2025-09-10", "Renewal application", "completed"),
      makeStep("ws-018", "Document Verification", "Grace Namulondo", "2025-09-12", "Documents verified", "completed"),
      makeStep("ws-019", "Fee Assessment", "Grace Namulondo", "2025-09-13", "Turnover UGX 12M. Fee: UGX 350,000", "completed"),
      makeStep("ws-020", "Payment Pending", "System", "2025-09-13", "Invoice generated. Awaiting mobile money payment", "in_progress"),
    ],
  },
  {
    id: "app-005", referenceNumber: "UG-FDL-2025-00067", typeId: "lt-008", typeName: "Food Handling License",
    applicantName: "Cafe Javas — Acacia Mall", applicantPhone: "+256700112233", applicantEmail: "licensing@cafejavas.co.ug", applicantId: "cit-ug-005",
    status: "inspection_scheduled", submittedDate: "2025-11-05", assignedTo: "staff-ug-011", country: "UG",
    notes: "Annual renewal. Previous inspection passed with commendation",
    workflowHistory: [
      makeStep("ws-021", "Application Submitted", "Cafe Javas", "2025-11-05", "Renewal of food handling license", "completed"),
      makeStep("ws-022", "Document Verification", "Mary Kabanda", "2025-11-07", "Staff health certificates updated", "completed"),
      makeStep("ws-023", "Premises Inspection", "Health Inspector", "2025-11-18", "Inspection scheduled for 18 Nov", "in_progress"),
    ],
  },
  {
    id: "app-006", referenceNumber: "UG-SP-2025-00089", typeId: "lt-006", typeName: "Sign Permit",
    applicantName: "MTN Uganda", applicantPhone: "+256312123456", applicantEmail: "permits@mtn.co.ug", applicantId: "cit-ug-006",
    status: "rejected", submittedDate: "2025-07-20", assignedTo: "staff-ug-003", country: "UG",
    notes: "Billboard application on Jinja Road — rejected due to proximity to school",
    workflowHistory: [
      makeStep("ws-024", "Application Submitted", "MTN Uganda", "2025-07-20", "Large LED billboard, 12m x 6m", "completed"),
      makeStep("ws-025", "Design Review", "Urban Planning", "2025-07-25", "Design acceptable but location questioned", "completed"),
      makeStep("ws-026", "Location Assessment", "Inspector David Ochen", "2025-07-28", "Location within 200m of primary school. Violates signage policy", "completed"),
      makeStep("ws-027", "Rejection", "Robert Kizza", "2025-08-01", "Rejected: Location violates Policy 4.2.1 — minimum distance from educational institutions", "rejected"),
    ],
  },
  {
    id: "app-007", referenceNumber: "UG-MTL-2025-00312", typeId: "lt-007", typeName: "Market Trade License",
    applicantName: "Sarah Nansubuga", applicantPhone: "+256785432100", applicantEmail: "sarah.n@gmail.com", applicantId: "cit-ug-007",
    status: "issued", submittedDate: "2025-10-01", assignedTo: "staff-ug-005", country: "UG",
    notes: "Nansana market stall — textiles and clothing",
    workflowHistory: [
      makeStep("ws-028", "Application Submitted", "Sarah Nansubuga", "2025-10-01", "New market trader application", "completed"),
      makeStep("ws-029", "Stall Allocation", "Market Master", "2025-10-03", "Stall B-14 allocated", "completed"),
      makeStep("ws-030", "Health Inspection", "Health Officer", "2025-10-04", "Passed — textiles, no health concerns", "completed"),
      makeStep("ws-031", "License Issued", "System", "2025-10-05", "Quarterly license issued. Expires 31 Dec 2025", "completed"),
    ],
  },
  {
    id: "app-008", referenceNumber: "UG-TRL-2025-00156", typeId: "lt-011", typeName: "Transport License",
    applicantName: "Pioneer Easy Bus", applicantPhone: "+256703456789", applicantEmail: "fleet@pioneereasy.co.ug", applicantId: "cit-ug-008",
    status: "issued", submittedDate: "2025-06-12", assignedTo: "staff-ug-007", country: "UG",
    notes: "Route: Kampala — Entebbe Express. 14-seater minibus",
    workflowHistory: [
      makeStep("ws-032", "Application Submitted", "Pioneer Easy Bus", "2025-06-12", "New route license application", "completed"),
      makeStep("ws-033", "Vehicle Inspection", "Transport Inspector", "2025-06-15", "Vehicle UBE 234K passed inspection", "completed"),
      makeStep("ws-034", "Route Assessment", "Transport Officer", "2025-06-18", "Route viable. No conflicts", "completed"),
      makeStep("ws-035", "Insurance Verification", "Grace Namulondo", "2025-06-19", "Comprehensive insurance verified", "completed"),
      makeStep("ws-036", "License Issued", "System", "2025-06-20", "Annual license issued", "completed"),
    ],
  },
  {
    id: "app-009", referenceNumber: "UG-PP-2025-00023", typeId: "lt-004", typeName: "Parade Permit",
    applicantName: "Kampala Pride Foundation", applicantPhone: "+256774321000", applicantEmail: "events@kampalacultural.org", applicantId: "cit-ug-009",
    status: "submitted", submittedDate: "2025-11-10", assignedTo: null, country: "UG",
    notes: "Cultural parade through Central Division. Expected 5,000 participants",
    workflowHistory: [
      makeStep("ws-037", "Application Submitted", "Kampala Pride Foundation", "2025-11-10", "Cultural celebration parade, 2 Jan 2026", "completed"),
    ],
  },
  {
    id: "app-010", referenceNumber: "UG-RP-2025-00045", typeId: "lt-009", typeName: "Residential Planning Permit",
    applicantName: "Buganda Royal Housing Cooperative", applicantPhone: "+256701999888", applicantEmail: "housing@bugandaroyal.org", applicantId: "cit-ug-010",
    status: "inspection_complete", submittedDate: "2025-09-25", assignedTo: "staff-ug-004", country: "UG",
    notes: "50-unit affordable housing estate in Nansana",
    workflowHistory: [
      makeStep("ws-038", "Application Submitted", "Buganda Royal Housing", "2025-09-25", "Affordable housing project", "completed"),
      makeStep("ws-039", "Plan Review", "Urban Planning Dept", "2025-10-05", "Plans meet zoning requirements", "completed"),
      makeStep("ws-040", "Site Inspection", "Inspector David Ochen", "2025-10-12", "Site suitable. Drainage adequate", "completed"),
      makeStep("ws-041", "Environmental Assessment", "NEMA Liaison", "2025-10-20", "EIA approved. Low environmental impact", "completed"),
      makeStep("ws-042", "Planning Committee Review", "Committee", "2025-11-01", "Pending next committee meeting", "in_progress"),
    ],
  },

  // ── Kenya Applications ──
  {
    id: "app-011", referenceNumber: "KE-TL-2025-00567", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Westlands Shopping Centre Ltd", applicantPhone: "+254722345678", applicantEmail: "admin@westlandssc.co.ke", applicantId: "cit-ke-001",
    status: "issued", submittedDate: "2025-07-10", assignedTo: "staff-ke-003", country: "KE",
    notes: "Major retail complex on Waiyaki Way. Annual renewal",
    workflowHistory: [
      makeStep("ws-043", "Application Submitted", "Westlands Shopping Centre", "2025-07-10", "Annual renewal", "completed"),
      makeStep("ws-044", "Document Verification", "Faith Wanjiku", "2025-07-12", "KRA compliance verified", "completed"),
      makeStep("ws-045", "Premises Inspection", "County Inspector", "2025-07-15", "All fire exits clear, signage adequate", "completed"),
      makeStep("ws-046", "Fee Assessment", "Faith Wanjiku", "2025-07-16", "Annual turnover KES 450M. Fee: KES 120,000", "completed"),
      makeStep("ws-047", "License Issued", "System", "2025-07-18", "Trade license issued", "completed"),
    ],
  },
  {
    id: "app-012", referenceNumber: "KE-FDL-2025-00234", typeId: "lt-008", typeName: "Food Handling License",
    applicantName: "Java House — Karen", applicantPhone: "+254733456789", applicantEmail: "compliance@javahouseafrica.com", applicantId: "cit-ke-002",
    status: "issued", submittedDate: "2025-08-01", assignedTo: "staff-ke-010", country: "KE",
    notes: "Premium restaurant chain. Exemplary compliance record",
    workflowHistory: [
      makeStep("ws-048", "Application Submitted", "Java House", "2025-08-01", "Annual renewal — Karen branch", "completed"),
      makeStep("ws-049", "Premises Inspection", "Health Inspector Otieno", "2025-08-05", "Kitchen hygiene rating: A. All staff certified", "completed"),
      makeStep("ws-050", "License Issued", "System", "2025-08-06", "Food license renewed", "completed"),
    ],
  },
  {
    id: "app-013", referenceNumber: "KE-BP-2025-00189", typeId: "lt-010", typeName: "Building Permit",
    applicantName: "Centum Real Estate", applicantPhone: "+254720111222", applicantEmail: "permits@centumre.co.ke", applicantId: "cit-ke-003",
    status: "under_review", submittedDate: "2025-10-05", assignedTo: "staff-ke-004", country: "KE",
    notes: "Two Rivers Phase 3 — 25-storey office tower",
    workflowHistory: [
      makeStep("ws-051", "Application Submitted", "Centum Real Estate", "2025-10-05", "Major commercial development", "completed"),
      makeStep("ws-052", "Structural Review", "County Engineer", "2025-10-15", "Structural plans under review", "in_progress"),
      makeStep("ws-053", "Site Inspection", "County Inspector", "2025-10-20", "Pending", "pending"),
    ],
  },
  {
    id: "app-014", referenceNumber: "KE-SEP-2025-00034", typeId: "lt-005", typeName: "Special Events Permit",
    applicantName: "Safaricom PLC", applicantPhone: "+254722000000", applicantEmail: "events@safaricom.co.ke", applicantId: "cit-ke-004",
    status: "approved", submittedDate: "2025-10-25", assignedTo: "staff-ke-002", country: "KE",
    notes: "Safaricom Tech Summit 2026 — KICC, 3-day event, 5,000 delegates",
    workflowHistory: [
      makeStep("ws-054", "Application Submitted", "Safaricom PLC", "2025-10-25", "Corporate tech conference", "completed"),
      makeStep("ws-055", "Venue Inspection", "County Inspector", "2025-10-30", "KICC facilities confirmed adequate", "completed"),
      makeStep("ws-056", "Safety Assessment", "Fire & Safety Dept", "2025-11-02", "All safety requirements met", "completed"),
      makeStep("ws-057", "Approval", "County Director", "2025-11-05", "Approved", "completed"),
    ],
  },
  {
    id: "app-015", referenceNumber: "KE-TL-2025-00601", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Gikomba Wholesale Traders", applicantPhone: "+254711222333", applicantEmail: "traders@gikomba.co.ke", applicantId: "cit-ke-005",
    status: "payment_pending", submittedDate: "2025-10-30", assignedTo: "staff-ke-004", country: "KE",
    notes: "Wholesale textile traders cooperative",
    workflowHistory: [
      makeStep("ws-058", "Application Submitted", "Gikomba Traders", "2025-10-30", "Group trade license application", "completed"),
      makeStep("ws-059", "Document Verification", "James Kimani", "2025-11-01", "Cooperative registration verified", "completed"),
      makeStep("ws-060", "Fee Assessment", "James Kimani", "2025-11-03", "Combined turnover KES 180M. Fee: KES 85,000", "completed"),
      makeStep("ws-061", "Payment Notice", "System", "2025-11-03", "M-Pesa payment link sent", "in_progress"),
    ],
  },
  {
    id: "app-016", referenceNumber: "KE-MTL-2025-00890", typeId: "lt-007", typeName: "Market Trade License",
    applicantName: "Mama Njeri's Kitchen", applicantPhone: "+254745678901", applicantEmail: "mama.njeri@yahoo.com", applicantId: "cit-ke-006",
    status: "issued", submittedDate: "2025-09-15", assignedTo: "staff-ke-005", country: "KE",
    notes: "Food vendor at Kongowea Market, Mombasa",
    workflowHistory: [
      makeStep("ws-062", "Application Submitted", "Mama Njeri", "2025-09-15", "Market stall food vendor", "completed"),
      makeStep("ws-063", "Health Inspection", "Health Officer Mombasa", "2025-09-17", "Food handling standards met", "completed"),
      makeStep("ws-064", "License Issued", "System", "2025-09-18", "Quarterly market license issued", "completed"),
    ],
  },
  {
    id: "app-017", referenceNumber: "KE-TRL-2025-00445", typeId: "lt-011", typeName: "Transport License",
    applicantName: "Super Metro Ltd", applicantPhone: "+254720444555", applicantEmail: "fleet@supermetro.co.ke", applicantId: "cit-ke-007",
    status: "issued", submittedDate: "2025-05-20", assignedTo: "staff-ke-006", country: "KE",
    notes: "PSV route: Nairobi CBD — Kisumu. 33-seater coach",
    workflowHistory: [
      makeStep("ws-065", "Application Submitted", "Super Metro Ltd", "2025-05-20", "Inter-county route license", "completed"),
      makeStep("ws-066", "Vehicle Inspection", "NTSA Liaison", "2025-05-25", "Vehicle KCC 456B passed NTSA inspection", "completed"),
      makeStep("ws-067", "License Issued", "System", "2025-05-28", "Annual transport license issued", "completed"),
    ],
  },
  {
    id: "app-018", referenceNumber: "KE-SP-2025-00112", typeId: "lt-006", typeName: "Sign Permit",
    applicantName: "Equity Bank Kenya", applicantPhone: "+254763000111", applicantEmail: "premises@equitybank.co.ke", applicantId: "cit-ke-008",
    status: "submitted", submittedDate: "2025-11-08", assignedTo: null, country: "KE",
    notes: "New branch signage at Mombasa Road, Nairobi",
    workflowHistory: [
      makeStep("ws-068", "Application Submitted", "Equity Bank", "2025-11-08", "External branch signage — illuminated", "completed"),
    ],
  },
  {
    id: "app-019", referenceNumber: "KE-RP-2025-00067", typeId: "lt-009", typeName: "Residential Planning Permit",
    applicantName: "Hass Consult Ltd", applicantPhone: "+254722888999", applicantEmail: "projects@hassconsult.co.ke", applicantId: "cit-ke-009",
    status: "inspection_scheduled", submittedDate: "2025-10-15", assignedTo: "staff-ke-003", country: "KE",
    notes: "Gated community — 120 townhouses in Karen",
    workflowHistory: [
      makeStep("ws-069", "Application Submitted", "Hass Consult", "2025-10-15", "Major residential development", "completed"),
      makeStep("ws-070", "Plan Review", "County Planning", "2025-10-25", "Plans reviewed. Density within limits", "completed"),
      makeStep("ws-071", "Site Inspection", "County Inspector", "2025-11-12", "Inspection date scheduled", "in_progress"),
    ],
  },
  {
    id: "app-020", referenceNumber: "KE-PKP-2025-00789", typeId: "lt-012", typeName: "Parking Permit",
    applicantName: "John Mwangi Kariuki", applicantPhone: "+254700123456", applicantEmail: "jmk@gmail.com", applicantId: "cit-ke-010",
    status: "issued", submittedDate: "2025-11-01", assignedTo: "staff-ke-004", country: "KE",
    notes: "Monthly CBD parking permit — Zone A",
    workflowHistory: [
      makeStep("ws-072", "Application Submitted", "John Mwangi", "2025-11-01", "Monthly parking permit", "completed"),
      makeStep("ws-073", "Permit Issued", "System", "2025-11-01", "Automated issuance — Zone A", "completed"),
    ],
  },

  // ── Ghana Applications ──
  {
    id: "app-021", referenceNumber: "GH-TL-2025-00234", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Melcom Group Ltd", applicantPhone: "+233244567890", applicantEmail: "compliance@melcomgroup.com", applicantId: "cit-gh-001",
    status: "issued", submittedDate: "2025-06-20", assignedTo: "staff-gh-002", country: "GH",
    notes: "Major retail chain — Osu branch. Annual renewal",
    workflowHistory: [
      makeStep("ws-074", "Application Submitted", "Melcom Group", "2025-06-20", "Annual renewal — Osu branch", "completed"),
      makeStep("ws-075", "Document Verification", "Kwame Mensah", "2025-06-22", "GRA clearance verified", "completed"),
      makeStep("ws-076", "Premises Inspection", "AMA Inspector", "2025-06-25", "Premises in good condition", "completed"),
      makeStep("ws-077", "License Issued", "System", "2025-06-27", "Trade license renewed", "completed"),
    ],
  },
  {
    id: "app-022", referenceNumber: "GH-FDL-2025-00156", typeId: "lt-008", typeName: "Food Handling License",
    applicantName: "Papaye Fast Food — Accra Mall", applicantPhone: "+233202345678", applicantEmail: "licensing@papaye.com.gh", applicantId: "cit-gh-002",
    status: "issued", submittedDate: "2025-07-15", assignedTo: "staff-gh-010", country: "GH",
    notes: "Popular fast food chain. Consistent compliance",
    workflowHistory: [
      makeStep("ws-078", "Application Submitted", "Papaye Fast Food", "2025-07-15", "Annual food license renewal", "completed"),
      makeStep("ws-079", "Premises Inspection", "Food & Drugs Authority", "2025-07-18", "Grade A hygiene rating", "completed"),
      makeStep("ws-080", "License Issued", "System", "2025-07-19", "Food handling license issued", "completed"),
    ],
  },
  {
    id: "app-023", referenceNumber: "GH-BP-2025-00098", typeId: "lt-010", typeName: "Building Permit",
    applicantName: "Regimanuel Gray Ltd", applicantPhone: "+233302678901", applicantEmail: "projects@regimanuelgray.com", applicantId: "cit-gh-003",
    status: "under_review", submittedDate: "2025-09-28", assignedTo: "staff-gh-004", country: "GH",
    notes: "Ridge Executive Residences — 8-storey luxury apartments",
    workflowHistory: [
      makeStep("ws-081", "Application Submitted", "Regimanuel Gray", "2025-09-28", "Luxury residential development", "completed"),
      makeStep("ws-082", "Structural Review", "KMA Engineer", "2025-10-08", "Structural plans approved with minor modifications", "completed"),
      makeStep("ws-083", "Environmental Review", "EPA Liaison", "2025-10-20", "Environmental assessment in progress", "in_progress"),
    ],
  },
  {
    id: "app-024", referenceNumber: "GH-SEP-2025-00019", typeId: "lt-005", typeName: "Special Events Permit",
    applicantName: "Afrochella Events", applicantPhone: "+233244111222", applicantEmail: "permits@afrochella.com", applicantId: "cit-gh-004",
    status: "approved", submittedDate: "2025-10-10", assignedTo: "staff-gh-001", country: "GH",
    notes: "Afrochella 2025 — El Wak Stadium, 2-day music festival, 30,000 capacity",
    workflowHistory: [
      makeStep("ws-084", "Application Submitted", "Afrochella Events", "2025-10-10", "Annual music festival", "completed"),
      makeStep("ws-085", "Venue Inspection", "AMA Inspector", "2025-10-15", "El Wak Stadium cleared for event", "completed"),
      makeStep("ws-086", "Safety Assessment", "Fire Service", "2025-10-18", "Fire safety measures approved", "completed"),
      makeStep("ws-087", "Environmental Review", "EPA", "2025-10-20", "Noise and waste management plans approved", "completed"),
      makeStep("ws-088", "Approval", "AMA Director", "2025-10-22", "Approved with standard conditions", "completed"),
    ],
  },
  {
    id: "app-025", referenceNumber: "GH-TL-2025-00278", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Kantamanto Traders Association", applicantPhone: "+233209876543", applicantEmail: "traders@kantamanto.org", applicantId: "cit-gh-005",
    status: "inspection_scheduled", submittedDate: "2025-11-01", assignedTo: "staff-gh-002", country: "GH",
    notes: "Collective trade license for Kantamanto Market traders",
    workflowHistory: [
      makeStep("ws-089", "Application Submitted", "Kantamanto Traders", "2025-11-01", "Collective license — 45 traders", "completed"),
      makeStep("ws-090", "Document Verification", "Kwame Mensah", "2025-11-04", "Association registration verified", "completed"),
      makeStep("ws-091", "Premises Inspection", "AMA Inspector", "2025-11-15", "Scheduled for market-wide inspection", "in_progress"),
    ],
  },
  {
    id: "app-026", referenceNumber: "GH-CL-2025-00045", typeId: "lt-002", typeName: "Concert License",
    applicantName: "Stonebwoy Live Entertainment", applicantPhone: "+233244333444", applicantEmail: "events@stonebwoy.com", applicantId: "cit-gh-006",
    status: "payment_pending", submittedDate: "2025-10-28", assignedTo: "staff-gh-005", country: "GH",
    notes: "BHIM Concert 2025 — Tamale Sports Stadium",
    workflowHistory: [
      makeStep("ws-092", "Application Submitted", "Stonebwoy Live", "2025-10-28", "Annual concert event", "completed"),
      makeStep("ws-093", "Security Assessment", "Police Liaison", "2025-11-02", "Security requirements documented", "completed"),
      makeStep("ws-094", "Venue Inspection", "TMA Inspector", "2025-11-04", "Stadium capacity verified", "completed"),
      makeStep("ws-095", "Fee Notice", "System", "2025-11-05", "GHS 3,500 — payment via mobile money", "in_progress"),
    ],
  },
  {
    id: "app-027", referenceNumber: "GH-MTL-2025-00678", typeId: "lt-007", typeName: "Market Trade License",
    applicantName: "Ama Serwaa Adjei", applicantPhone: "+233248765432", applicantEmail: "ama.serwaa@gmail.com", applicantId: "cit-gh-007",
    status: "issued", submittedDate: "2025-10-05", assignedTo: "staff-gh-003", country: "GH",
    notes: "Tema New Town Market — household goods vendor",
    workflowHistory: [
      makeStep("ws-096", "Application Submitted", "Ama Serwaa Adjei", "2025-10-05", "New market trader", "completed"),
      makeStep("ws-097", "Stall Allocation", "Market Manager", "2025-10-07", "Stall TM-22 allocated", "completed"),
      makeStep("ws-098", "License Issued", "System", "2025-10-08", "Quarterly license issued", "completed"),
    ],
  },
  {
    id: "app-028", referenceNumber: "GH-FL-2025-00012", typeId: "lt-003", typeName: "Festive License",
    applicantName: "Ghana Tourism Authority — Cape Coast", applicantPhone: "+233302111222", applicantEmail: "events@gta.gov.gh", applicantId: "cit-gh-008",
    status: "approved", submittedDate: "2025-11-05", assignedTo: "staff-gh-006", country: "GH",
    notes: "Fetu Afahye Festival celebration, Cape Coast",
    workflowHistory: [
      makeStep("ws-099", "Application Submitted", "Ghana Tourism Authority", "2025-11-05", "Annual cultural festival", "completed"),
      makeStep("ws-100", "Public Safety Review", "Police & Fire Service", "2025-11-08", "Safety plans adequate", "completed"),
      makeStep("ws-101", "Approval", "CCMA Director", "2025-11-10", "Approved — annual cultural event", "completed"),
    ],
  },
  {
    id: "app-029", referenceNumber: "GH-TRL-2025-00234", typeId: "lt-011", typeName: "Transport License",
    applicantName: "VIP Jeoun Transport", applicantPhone: "+233302555666", applicantEmail: "fleet@vipjeoun.com.gh", applicantId: "cit-gh-009",
    status: "issued", submittedDate: "2025-04-15", assignedTo: "staff-gh-007", country: "GH",
    notes: "Route: Accra — Kumasi Express. 45-seater coach",
    workflowHistory: [
      makeStep("ws-102", "Application Submitted", "VIP Jeoun Transport", "2025-04-15", "Inter-city route license", "completed"),
      makeStep("ws-103", "Vehicle Inspection", "DVLA Liaison", "2025-04-20", "Vehicle GR 8891-20 passed inspection", "completed"),
      makeStep("ws-104", "License Issued", "System", "2025-04-22", "Annual transport license issued", "completed"),
    ],
  },
  {
    id: "app-030", referenceNumber: "GH-RP-2025-00034", typeId: "lt-009", typeName: "Residential Planning Permit",
    applicantName: "Devtraco Plus Ghana", applicantPhone: "+233302777888", applicantEmail: "planning@devtracoplus.com", applicantId: "cit-gh-010",
    status: "submitted", submittedDate: "2025-11-12", assignedTo: null, country: "GH",
    notes: "Luxury estate development — Tema Community 25",
    workflowHistory: [
      makeStep("ws-105", "Application Submitted", "Devtraco Plus", "2025-11-12", "70-unit gated community", "completed"),
    ],
  },

  // ── Additional diverse-status applications ──
  {
    id: "app-031", referenceNumber: "UG-TL-2025-00201", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Jinja Steel Works Ltd", applicantPhone: "+256704111222", applicantEmail: "admin@jinjasteelworks.co.ug", applicantId: "cit-ug-011",
    status: "expired", submittedDate: "2024-11-15", assignedTo: "staff-ug-009", country: "UG",
    notes: "License expired. Renewal application not yet submitted",
    workflowHistory: [
      makeStep("ws-106", "License Issued", "System", "2024-11-20", "Annual trade license issued. Expires Nov 2025", "completed"),
      makeStep("ws-107", "Expiry Notice", "System", "2025-10-20", "30-day renewal notice sent", "completed"),
      makeStep("ws-108", "Expired", "System", "2025-11-20", "License expired — no renewal received", "completed"),
    ],
  },
  {
    id: "app-032", referenceNumber: "KE-TL-2025-00612", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Tuskys Supermarket — Mombasa", applicantPhone: "+254733222111", applicantEmail: "licensing@tuskys.co.ke", applicantId: "cit-ke-011",
    status: "revoked", submittedDate: "2025-03-10", assignedTo: "staff-ke-005", country: "KE",
    notes: "License revoked due to unpaid county levies and health violations",
    workflowHistory: [
      makeStep("ws-109", "License Issued", "System", "2025-03-15", "Annual trade license issued", "completed"),
      makeStep("ws-110", "Compliance Notice", "Inspector Otieno", "2025-07-10", "Health violations observed during routine check", "completed"),
      makeStep("ws-111", "Second Notice", "County Director", "2025-08-15", "Final warning issued. 30 days to comply", "completed"),
      makeStep("ws-112", "License Revoked", "County Director", "2025-09-20", "License revoked: non-compliance with health regulations and outstanding levies of KES 2.4M", "rejected"),
    ],
  },
  {
    id: "app-033", referenceNumber: "GH-TL-2025-00290", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Kumasi Craft Brewers", applicantPhone: "+233244888999", applicantEmail: "hello@kumasicraftbrew.com", applicantId: "cit-gh-011",
    status: "draft", submittedDate: "2025-11-14", assignedTo: null, country: "GH",
    notes: "Draft application — not yet submitted",
    workflowHistory: [],
  },
  {
    id: "app-034", referenceNumber: "UG-FDL-2025-00072", typeId: "lt-008", typeName: "Food Handling License",
    applicantName: "Rolex King — Wandegeya", applicantPhone: "+256786543210", applicantEmail: "rolexking.wand@gmail.com", applicantId: "cit-ug-012",
    status: "issued", submittedDate: "2025-10-10", assignedTo: "staff-ug-004", country: "UG",
    notes: "Popular street food vendor. First-time formal licensing",
    workflowHistory: [
      makeStep("ws-113", "Application Submitted", "Rolex King", "2025-10-10", "Street food vendor license", "completed"),
      makeStep("ws-114", "Health Inspection", "Health Officer", "2025-10-13", "Basic hygiene standards met. Recommendations for improvement given", "completed"),
      makeStep("ws-115", "License Issued", "System", "2025-10-14", "Food handling license — quarterly", "completed"),
    ],
  },
  {
    id: "app-035", referenceNumber: "KE-PKP-2025-00801", typeId: "lt-012", typeName: "Parking Permit",
    applicantName: "Grace Akinyi Odhiambo", applicantPhone: "+254711555666", applicantEmail: "grace.odhiambo@gmail.com", applicantId: "cit-ke-012",
    status: "issued", submittedDate: "2025-10-28", assignedTo: "staff-ke-006", country: "KE",
    notes: "Monthly parking — Kisumu CBD Zone B",
    workflowHistory: [
      makeStep("ws-116", "Application Submitted", "Grace Odhiambo", "2025-10-28", "Monthly parking permit", "completed"),
      makeStep("ws-117", "Permit Issued", "System", "2025-10-28", "Automated issuance", "completed"),
    ],
  },
  {
    id: "app-036", referenceNumber: "GH-SP-2025-00067", typeId: "lt-006", typeName: "Sign Permit",
    applicantName: "MTN Ghana", applicantPhone: "+233244000111", applicantEmail: "infrastructure@mtn.com.gh", applicantId: "cit-gh-012",
    status: "under_review", submittedDate: "2025-11-02", assignedTo: "staff-gh-002", country: "GH",
    notes: "LED billboard at Kwame Nkrumah Circle",
    workflowHistory: [
      makeStep("ws-118", "Application Submitted", "MTN Ghana", "2025-11-02", "Large LED billboard application", "completed"),
      makeStep("ws-119", "Design Review", "AMA Planning", "2025-11-06", "Design acceptable. Structural assessment needed", "completed"),
      makeStep("ws-120", "Location Assessment", "AMA Inspector", "2025-11-12", "Assessment in progress", "in_progress"),
    ],
  },
  {
    id: "app-037", referenceNumber: "UG-SEP-2025-00011", typeId: "lt-005", typeName: "Special Events Permit",
    applicantName: "Nyege Nyege Festival", applicantPhone: "+256774555666", applicantEmail: "permits@nyegenyege.com", applicantId: "cit-ug-013",
    status: "approved", submittedDate: "2025-08-05", assignedTo: "staff-ug-009", country: "UG",
    notes: "Annual music festival at Jinja. 4-day event, international attendance",
    workflowHistory: [
      makeStep("ws-121", "Application Submitted", "Nyege Nyege", "2025-08-05", "Annual international music festival", "completed"),
      makeStep("ws-122", "Venue Inspection", "Jinja Inspector", "2025-08-12", "Source of the Nile venue cleared", "completed"),
      makeStep("ws-123", "Safety Assessment", "Police & Fire", "2025-08-15", "Safety plans comprehensive", "completed"),
      makeStep("ws-124", "Environmental Review", "NEMA", "2025-08-18", "Environmental safeguards approved", "completed"),
      makeStep("ws-125", "Approval", "Jinja City Council", "2025-08-20", "Approved with standard conditions", "completed"),
    ],
  },
  {
    id: "app-038", referenceNumber: "KE-FL-2025-00023", typeId: "lt-003", typeName: "Festive License",
    applicantName: "Lamu Cultural Festival", applicantPhone: "+254712333444", applicantEmail: "info@lamufestival.co.ke", applicantId: "cit-ke-013",
    status: "issued", submittedDate: "2025-09-05", assignedTo: "staff-ke-005", country: "KE",
    notes: "Annual Lamu Cultural Festival — donkey race and dhow regatta",
    workflowHistory: [
      makeStep("ws-126", "Application Submitted", "Lamu Cultural Festival", "2025-09-05", "Annual cultural event", "completed"),
      makeStep("ws-127", "Safety Review", "County Security", "2025-09-10", "Security coordination complete", "completed"),
      makeStep("ws-128", "License Issued", "System", "2025-09-12", "Festive license issued", "completed"),
    ],
  },
  {
    id: "app-039", referenceNumber: "GH-PKP-2025-00345", typeId: "lt-012", typeName: "Parking Permit",
    applicantName: "Kofi Asante Boateng", applicantPhone: "+233209991111", applicantEmail: "kofi.asante@outlook.com", applicantId: "cit-gh-013",
    status: "issued", submittedDate: "2025-11-05", assignedTo: "staff-gh-001", country: "GH",
    notes: "Monthly parking — Accra CBD Zone 1",
    workflowHistory: [
      makeStep("ws-129", "Application Submitted", "Kofi Asante", "2025-11-05", "Monthly parking permit", "completed"),
      makeStep("ws-130", "Permit Issued", "System", "2025-11-05", "Automated issuance", "completed"),
    ],
  },
  {
    id: "app-040", referenceNumber: "UG-TL-2025-00215", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Quality Supermarket — Entebbe", applicantPhone: "+256703222111", applicantEmail: "admin@qualitysupermarket.co.ug", applicantId: "cit-ug-014",
    status: "under_review", submittedDate: "2025-11-08", assignedTo: "staff-ug-010", country: "UG",
    notes: "New supermarket on Airport Road",
    workflowHistory: [
      makeStep("ws-131", "Application Submitted", "Quality Supermarket", "2025-11-08", "New trade license application", "completed"),
      makeStep("ws-132", "Document Verification", "Entebbe Revenue Office", "2025-11-10", "Documents under review", "in_progress"),
    ],
  },
  {
    id: "app-041", referenceNumber: "KE-BP-2025-00201", typeId: "lt-010", typeName: "Building Permit",
    applicantName: "Tilisi Developments", applicantPhone: "+254720666777", applicantEmail: "permits@tilisi.co.ke", applicantId: "cit-ke-014",
    status: "approved", submittedDate: "2025-08-20", assignedTo: "staff-ke-007", country: "KE",
    notes: "Mixed-use development — Nakuru Town East, 6 storeys",
    workflowHistory: [
      makeStep("ws-133", "Application Submitted", "Tilisi Developments", "2025-08-20", "Mixed-use development", "completed"),
      makeStep("ws-134", "Structural Review", "County Engineer", "2025-08-30", "Structural plans approved", "completed"),
      makeStep("ws-135", "Site Inspection", "County Inspector", "2025-09-05", "Site cleared", "completed"),
      makeStep("ws-136", "Approval", "County Director", "2025-09-10", "Building permit approved", "completed"),
    ],
  },
  {
    id: "app-042", referenceNumber: "GH-TL-2025-00301", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Takoradi Fishing Co-operative", applicantPhone: "+233244777888", applicantEmail: "coop@takoradifishing.org", applicantId: "cit-gh-014",
    status: "issued", submittedDate: "2025-07-01", assignedTo: "staff-gh-007", country: "GH",
    notes: "Fishing cooperative — fish processing and wholesale",
    workflowHistory: [
      makeStep("ws-137", "Application Submitted", "Takoradi Fishing Co-op", "2025-07-01", "Annual trade license", "completed"),
      makeStep("ws-138", "Document Verification", "STMA Officer", "2025-07-03", "Co-op registration verified", "completed"),
      makeStep("ws-139", "Premises Inspection", "STMA Inspector", "2025-07-07", "Processing facility in good condition", "completed"),
      makeStep("ws-140", "License Issued", "System", "2025-07-09", "Trade license issued", "completed"),
    ],
  },
  {
    id: "app-043", referenceNumber: "UG-PKP-2025-00456", typeId: "lt-012", typeName: "Parking Permit",
    applicantName: "Agnes Akello", applicantPhone: "+256789123456", applicantEmail: "agnes.akello@outlook.com", applicantId: "cit-ug-015",
    status: "issued", submittedDate: "2025-11-01", assignedTo: "staff-ug-002", country: "UG",
    notes: "Monthly parking — Kampala CBD Zone 1",
    workflowHistory: [
      makeStep("ws-141", "Application Submitted", "Agnes Akello", "2025-11-01", "Monthly parking permit", "completed"),
      makeStep("ws-142", "Permit Issued", "System", "2025-11-01", "Automated issuance", "completed"),
    ],
  },
  {
    id: "app-044", referenceNumber: "KE-TL-2025-00625", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Eldoret Grain Millers", applicantPhone: "+254723111222", applicantEmail: "admin@eldoretgrain.co.ke", applicantId: "cit-ke-015",
    status: "issued", submittedDate: "2025-06-01", assignedTo: "staff-ke-008", country: "KE",
    notes: "Industrial grain milling operation. Major employer in Eldoret",
    workflowHistory: [
      makeStep("ws-143", "Application Submitted", "Eldoret Grain Millers", "2025-06-01", "Annual trade license renewal", "completed"),
      makeStep("ws-144", "Document Verification", "Officer Chelimo", "2025-06-03", "All documents in order", "completed"),
      makeStep("ws-145", "Premises Inspection", "County Inspector", "2025-06-06", "Factory premises inspected — compliant", "completed"),
      makeStep("ws-146", "License Issued", "System", "2025-06-08", "Industrial trade license issued", "completed"),
    ],
  },
  {
    id: "app-045", referenceNumber: "GH-FDL-2025-00178", typeId: "lt-008", typeName: "Food Handling License",
    applicantName: "Buka Restaurant — Tamale", applicantPhone: "+233244222333", applicantEmail: "buka.tamale@gmail.com", applicantId: "cit-gh-015",
    status: "inspection_complete", submittedDate: "2025-10-20", assignedTo: "staff-gh-005", country: "GH",
    notes: "Local restaurant — awaiting final approval",
    workflowHistory: [
      makeStep("ws-147", "Application Submitted", "Buka Restaurant", "2025-10-20", "Food handling license application", "completed"),
      makeStep("ws-148", "Premises Inspection", "TMA Health Inspector", "2025-10-25", "Minor issues noted — corrective actions taken", "completed"),
      makeStep("ws-149", "Follow-up Inspection", "TMA Health Inspector", "2025-11-01", "All issues resolved. Recommending approval", "completed"),
      makeStep("ws-150", "Final Approval", "TMA Director", "2025-11-05", "Awaiting director sign-off", "in_progress"),
    ],
  },

  // More variety
  {
    id: "app-046", referenceNumber: "UG-TL-2025-00220", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Makerere Bookshop Ltd", applicantPhone: "+256702888999", applicantEmail: "info@makererebookshop.co.ug", applicantId: "cit-ug-003",
    status: "issued", submittedDate: "2025-09-01", assignedTo: "staff-ug-004", country: "UG",
    notes: "Academic bookshop near Makerere University",
    workflowHistory: [
      makeStep("ws-151", "Application Submitted", "Makerere Bookshop", "2025-09-01", "Trade license renewal", "completed"),
      makeStep("ws-152", "Verification & Inspection", "Officer Kawempe", "2025-09-04", "Documents verified, premises inspected", "completed"),
      makeStep("ws-153", "License Issued", "System", "2025-09-05", "Annual trade license issued", "completed"),
    ],
  },
  {
    id: "app-047", referenceNumber: "KE-TL-2025-00640", typeId: "lt-001", typeName: "Trade License",
    applicantName: "Nakumatt — Nakuru", applicantPhone: "+254720333444", applicantEmail: "licensing@nakumatt.co.ke", applicantId: "cit-ke-003",
    status: "rejected", submittedDate: "2025-09-15", assignedTo: "staff-ke-007", country: "KE",
    notes: "Application rejected — outstanding tax arrears with KRA",
    workflowHistory: [
      makeStep("ws-154", "Application Submitted", "Nakumatt", "2025-09-15", "Annual trade license renewal", "completed"),
      makeStep("ws-155", "Document Verification", "Revenue Officer", "2025-09-18", "KRA clearance certificate expired. Outstanding arrears detected", "completed"),
      makeStep("ws-156", "Rejection", "County Director", "2025-09-22", "Rejected: Must clear KES 8.5M in outstanding county levies first", "rejected"),
    ],
  },
  {
    id: "app-048", referenceNumber: "GH-PP-2025-00008", typeId: "lt-004", typeName: "Parade Permit",
    applicantName: "Ga Homowo Festival Committee", applicantPhone: "+233244666777", applicantEmail: "homowo@gafestival.org", applicantId: "cit-gh-001",
    status: "issued", submittedDate: "2025-08-10", assignedTo: "staff-gh-001", country: "GH",
    notes: "Annual Homowo Festival parade through Accra",
    workflowHistory: [
      makeStep("ws-157", "Application Submitted", "Homowo Committee", "2025-08-10", "Traditional cultural parade", "completed"),
      makeStep("ws-158", "Route Assessment", "AMA & Police", "2025-08-14", "Route approved — James Town to Independence Square", "completed"),
      makeStep("ws-159", "Permit Issued", "System", "2025-08-16", "Parade permit issued", "completed"),
    ],
  },
  {
    id: "app-049", referenceNumber: "UG-FDL-2025-00080", typeId: "lt-008", typeName: "Food Handling License",
    applicantName: "Endiro Coffee — Kisementi", applicantPhone: "+256704999000", applicantEmail: "ops@endirocoffee.com", applicantId: "cit-ug-005",
    status: "issued", submittedDate: "2025-10-25", assignedTo: "staff-ug-011", country: "UG",
    notes: "Specialty coffee shop. Annual renewal",
    workflowHistory: [
      makeStep("ws-160", "Application Submitted", "Endiro Coffee", "2025-10-25", "Annual renewal", "completed"),
      makeStep("ws-161", "Inspection", "Health Inspector", "2025-10-28", "Excellent hygiene standards", "completed"),
      makeStep("ws-162", "License Issued", "System", "2025-10-29", "Food handling license renewed", "completed"),
    ],
  },
  {
    id: "app-050", referenceNumber: "GH-TRL-2025-00256", typeId: "lt-011", typeName: "Transport License",
    applicantName: "STC Intercity", applicantPhone: "+233302444555", applicantEmail: "fleet@stc.com.gh", applicantId: "cit-gh-009",
    status: "issued", submittedDate: "2025-05-10", assignedTo: "staff-gh-007", country: "GH",
    notes: "Route: Accra — Takoradi Express. 52-seater coach",
    workflowHistory: [
      makeStep("ws-163", "Application Submitted", "STC Intercity", "2025-05-10", "New route license", "completed"),
      makeStep("ws-164", "Vehicle Inspection", "DVLA", "2025-05-15", "Vehicle passed roadworthiness", "completed"),
      makeStep("ws-165", "License Issued", "System", "2025-05-18", "Transport license issued", "completed"),
    ],
  },
]

// ── Helper Functions ────────────────────────────────────────────────

export function getLicenseTypes(): LicenseType[] {
  return licenseTypes
}

export function getLicenseTypeById(id: string): LicenseType | undefined {
  return licenseTypes.find((lt) => lt.id === id)
}

export interface ApplicationFilters {
  country?: CountryCode
  status?: ApplicationStatus
  typeId?: string
  search?: string
}

export function getApplications(filters?: ApplicationFilters): Application[] {
  let result = applications
  if (filters?.country) {
    result = result.filter((a) => a.country === filters.country)
  }
  if (filters?.status) {
    result = result.filter((a) => a.status === filters.status)
  }
  if (filters?.typeId) {
    result = result.filter((a) => a.typeId === filters.typeId)
  }
  if (filters?.search) {
    const term = filters.search.toLowerCase()
    result = result.filter(
      (a) =>
        a.applicantName.toLowerCase().includes(term) ||
        a.referenceNumber.toLowerCase().includes(term) ||
        a.typeName.toLowerCase().includes(term)
    )
  }
  return result
}

export function getApplicationById(id: string): Application | undefined {
  return applications.find((a) => a.id === id)
}

export function getApplicationsByCountry(country: CountryCode): Application[] {
  return applications.filter((a) => a.country === country)
}

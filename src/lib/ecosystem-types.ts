export type AdminRoleName =
  | "Super Admin"
  | "Sales Manager"
  | "Sales Executive"
  | "Content Manager"
  | "Project Manager";

export interface BusinessCategoryRecord {
  id: string;
  name: string;
  description: string;
  targetCityFocus: string;
  isDemo: boolean;
}

export type ProjectStatus =
  | "Not started"
  | "Planning"
  | "In progress"
  | "Under review"
  | "Client approval"
  | "Completed"
  | "On hold";

export type TaskStatus = "To do" | "In progress" | "Review" | "Completed";

export type PriorityLevel = "Low" | "Medium" | "High" | "Urgent";

export interface ClientActivityEntry {
  id: string;
  date: string;
  type: "Call" | "Meeting" | "Proposal" | "Quotation" | "Project" | "Note";
  summary: string;
  internalOnly?: boolean;
}

export interface ClientRecord {
  id: string;
  businessName: string;
  contactPerson: string;
  phone: string;
  email: string;
  category: string;
  location: string;
  servicesProvided: string[];
  projectStatus: ProjectStatus;
  startDate: string;
  completionDate: string;
  portfolioLink: string;
  workCompleted: string[];
  workPending: string[];
  internalNotes: string;
  activities: ClientActivityEntry[];
  isDemo: boolean;
}

export interface ServiceCatalogItem {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  features: string[];
  exclusions: string[];
  basePriceApproved: number | null;
  pricingStatus: "Awaiting Owner Approval" | "Custom Quote";
}

export interface PackageTierRecord {
  id: string;
  name: "Basic Website" | "Professional Website" | "E-commerce Website" | string;
  pageScope: string;
  supportWindow: string;
  features: string[];
  approvedPriceInr: number | null;
  isDemoPrice: boolean;
}

export type LeadStatus =
  | "New Enquiry"
  | "Contacted"
  | "Qualified"
  | "Proposal Sent"
  | "Negotiation"
  | "Converted"
  | "Closed";

export interface LeadRecord {
  id: string;
  name: string;
  businessName: string;
  category: string;
  source: string;
  interestedServices: string[];
  budgetLabel: string;
  assignedEmployee: string;
  status: LeadStatus;
  phone: string;
  createdAt: string;
  isDemo: boolean;
}

export interface FollowUpRecord {
  id: string;
  clientOrLead: string;
  owner: string;
  dueDate: string;
  channel: "Call" | "WhatsApp" | "Email" | "Visit";
  state: "Upcoming" | "Overdue" | "Completed";
  notes: string;
  isDemo: boolean;
}

export interface MeetingRecord {
  id: string;
  title: string;
  clientOrLead: string;
  dateTime: string;
  mode: "In-person (Kota)" | "Video Call" | "Phone Call";
  discussionNotes: string;
  nextSteps: string;
  attendees: string[];
  isDemo: boolean;
}

export type DealStage =
  | "Discovery"
  | "Qualification"
  | "Proposal Sent"
  | "Negotiation"
  | "Won"
  | "Lost";

export interface DealRecord {
  id: string;
  title: string;
  clientName: string;
  stage: DealStage;
  estimatedValueInr: number;
  approvalStatus: "Pending Owner Review" | "Approved" | "Draft";
  owner: string;
  expectedClose: string;
  isDemo: boolean;
}

export interface ProjectRecord {
  id: string;
  name: string;
  clientId: string;
  clientName: string;
  serviceLine: string;
  status: ProjectStatus;
  progressPercent: number;
  startDate: string;
  targetDate: string;
  leadOwner: string;
  isDemo: boolean;
}

export interface TaskRecord {
  id: string;
  title: string;
  projectId: string;
  projectName: string;
  assignee: string;
  dueDate: string;
  priority: PriorityLevel;
  status: TaskStatus;
  isDemo: boolean;
}

export interface EmployeeRecord {
  id: string;
  name: string;
  designation: string;
  department:
    | "Leadership"
    | "Sales & Growth"
    | "Web & Tech"
    | "Content & Social"
    | "Local SEO & Ads";
  role: AdminRoleName;
  email: string;
  attendanceToday: "Present" | "Remote" | "Field Visit" | "Leave";
  activeTasksCount: number;
  isRealTeamMember: boolean;
}

export interface QuotationLineItem {
  id: string;
  serviceName: string;
  description: string;
  quantity: number;
  unitPriceInr: number;
}

export interface QuotationRecord {
  id: string;
  quoteNumber: string;
  clientId: string;
  clientName: string;
  createdAt: string;
  validUntil: string;
  items: QuotationLineItem[];
  discountInr: number;
  additionalChargesInr: number;
  gstEnabled: boolean;
  gstPercent: number;
  gstNote: string;
  paymentTerms: string;
  termsText: string;
  internalCostEstimateInr: number;
  status: "Draft" | "Pending Approval" | "Approved";
  isDemo: boolean;
}

export interface ProposalRecord {
  id: string;
  title: string;
  clientId: string;
  clientName: string;
  services: string[];
  summary: string;
  status: "Draft" | "Pending Approval" | "Approved" | "Sent";
  updatedAt: string;
  isDemo: boolean;
}

export type DocumentCategory =
  | "Company profile"
  | "Brochures"
  | "Service documents"
  | "Presentations"
  | "Proposals"
  | "Quotations"
  | "GST documents"
  | "Legal documents"
  | "Brand assets"
  | "Project reports"
  | "Other documents";

export interface DocumentRecord {
  id: string;
  title: string;
  category: DocumentCategory;
  fileType: "PDF" | "PPTX" | "DOCX" | "PNG" | "SVG";
  version: string;
  accessLabel: "Public Marketing" | "Client Shared" | "Internal Only";
  status: "Approved" | "Draft" | "Archived";
  updatedAt: string;
  sizeLabel: string;
  previewExcerpt: string;
  isDemo: boolean;
}

export type PresentationTemplateType =
  | "Company Introduction"
  | "Company Profile"
  | "General Services"
  | "Website Development"
  | "Social Media Marketing"
  | "Google Business Profile"
  | "Google Ads"
  | "Branding"
  | "Industry-specific presentation"
  | "Custom Client Proposal"
  | "Project Presentation";

export type PresentationShareState =
  | "Draft"
  | "Pending approval"
  | "Approved"
  | "Shared"
  | "Expired"
  | "Revoked";

export interface PresentationSlide {
  id: string;
  title: string;
  subtitle: string;
  bullets: string[];
}

export interface PresentationRecord {
  id: string;
  shareId: string;
  title: string;
  clientId: string;
  clientName: string;
  businessInfo: string;
  industry: string;
  selectedServices: string[];
  requirements: string;
  selectedPackage: string;
  approvedPriceLabel: string;
  discountNote: string;
  taxNote: string;
  template: PresentationTemplateType;
  shareState: PresentationShareState;
  passwordProtectedPreview: boolean;
  expiryDate: string;
  slides: PresentationSlide[];
  updatedAt: string;
  isDemo: boolean;
}

export interface CompanyProfileConfig {
  companyName: string;
  tagline: string;
  positioning: string;
  kotaAddress: string;
  indoreAddress: string;
  primaryPhone: string;
  secondaryPhone: string;
  primaryEmail: string;
  secondaryEmail: string;
  gstStatusNote: string;
  internalBankReminder: string;
  notificationsEmailAlerts: boolean;
  notificationsFollowUpDigest: boolean;
}

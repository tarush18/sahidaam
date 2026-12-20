export type Locale = "en" | "hi";

export interface LocalizedText {
  en: string;
  hi: string;
}

export type ConsultationMode = "chat" | "audio" | "video";

export type RequestStatus =
  | "submitted"
  | "under_review"
  | "advisor_assigned"
  | "consultation_scheduled"
  | "report_ready"
  | "completed"
  | "cancelled";

export type ServiceSlug =
  | "buying-advice"
  | "product-comparison"
  | "quotation-verification"
  | "fair-price-guidance"
  | "repair-vs-replace"
  | "warranty-guidance"
  | "expert-consultation"
  | "second-hand-guidance";

export type CategorySlug =
  | "mobile-phones"
  | "laptops"
  | "television"
  | "air-conditioners"
  | "refrigerators"
  | "washing-machines"
  | "ro-water-purifiers"
  | "cars"
  | "bikes"
  | "electrical-services"
  | "other-products";

export interface ServiceItem {
  id: string;
  slug: ServiceSlug;
  icon: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  whoIsItFor: LocalizedText[];
  whatWeCheck: LocalizedText[];
  whatYouReceive: LocalizedText[];
  typicalInputs: LocalizedText[];
  sampleScenario: {
    label: LocalizedText;
    situation: LocalizedText;
    howWeHelp: LocalizedText;
  };
  startingFeeLabel: LocalizedText;
  feeAmount: number;
  turnaroundLabel: LocalizedText;
  active: boolean;
}

export interface CategoryItem {
  id: string;
  slug: CategorySlug;
  icon: string;
  group: "electronics" | "appliances" | "vehicles" | "home";
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  commonSituations: LocalizedText[];
  commonQuestions: LocalizedText[];
  typicalDocuments: LocalizedText[];
  keyChecks: LocalizedText[];
  active: boolean;
}

export interface ArticleItem {
  id: string;
  slug: string;
  type: "buying_guide" | "repair_guide" | "awareness_post" | "reel";
  categorySlug: CategorySlug;
  title: LocalizedText;
  summary: LocalizedText;
  readTime: LocalizedText;
  publishedLabel: LocalizedText;
  authorLabel: LocalizedText;
  image?: string;
  tags: string[];
  featured?: boolean;
  sections: {
    heading: LocalizedText;
    paragraphs: LocalizedText[];
    bullets?: LocalizedText[];
  }[];
  checklist?: LocalizedText[];
}

export interface FAQItem {
  id: string;
  group: "general" | "process" | "pricing" | "trust";
  question: LocalizedText;
  answer: LocalizedText;
}

export interface QuotationLineItem {
  id: string;
  partName: string;
  quantity: number;
  unitPrice: number;
  labourCharge: number;
  additionalCharge: number;
  taxPercent: number;
  notes?: string;
}

export interface QuotationSet {
  id: string;
  vendorLabel: string;
  date: string;
  warrantyNote: string;
  items: QuotationLineItem[];
}

export interface AdviceReport {
  id: string;
  requestId: string;
  status: "draft" | "published";
  updatedAt: string;
  advisorName: string;
  problemSummary: string;
  importantObservations: string[];
  optionComparison: {
    option: string;
    estimatedCost: string;
    pros: string;
    cons: string;
  }[];
  potentialUnnecessaryExpenses: string[];
  recommendedQuestions: string[];
  nextSteps: string[];
  recommendationAndReasoning: string;
  disclaimer: string;
}

export interface CaseMessage {
  id: string;
  senderRole: "customer" | "advisor" | "system";
  senderName: string;
  text: string;
  timestamp: string;
}

export interface CaseDocument {
  id: string;
  name: string;
  type: "image" | "pdf" | "quotation";
  sizeLabel: string;
  uploadedAt: string;
  note?: string;
}

export interface AdvisoryRequest {
  id: string;
  referenceCode: string;
  customerId: string;
  customerName: string;
  customerCity: string;
  advisorId?: string;
  advisorName?: string;
  serviceSlug: ServiceSlug;
  categorySlug: CategorySlug;
  title: string;
  brand?: string;
  model?: string;
  productName?: string;
  budget?: number;
  productAge?: string;
  repairQuotationAmount?: number;
  purchasePrice?: number;
  problemDescription: string;
  productLink?: string;
  consultationMode: ConsultationMode;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
  scheduledSlot?: string;
  priority: "standard" | "urgent";
  documents: CaseDocument[];
  quotationItems?: QuotationLineItem[];
  messages: CaseMessage[];
  timeline: {
    step: string;
    date: string;
    completed: boolean;
    note?: string;
  }[];
  report?: AdviceReport;
  isDemoData: true;
}

export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  city: string;
  preferredLanguage: Locale;
  joinedAt: string;
  totalRequests: number;
  activeRequests: number;
  completedRequests: number;
  status: "active" | "inactive";
  isDemoData: true;
}

export interface AdvisorProfile {
  id: string;
  name: string;
  email: string;
  city: string;
  specialties: CategorySlug[];
  services: ServiceSlug[];
  languages: string[];
  availability: "available" | "busy" | "offline";
  verificationStatus: "verified" | "pending" | "needs_info";
  activeCases: number;
  completedCases: number;
  joinedAt: string;
  bio: string;
  credentialsNote: string;
  isDemoData: true;
}

export interface NotificationItem {
  id: string;
  role: "customer" | "advisor" | "admin";
  title: string;
  description: string;
  timeLabel: string;
  read: boolean;
  href?: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  submittedAt: string;
  status: "new" | "in_progress" | "resolved";
  isDemoData: true;
}

export interface FeedbackItem {
  id: string;
  customerLabel: string;
  serviceSlug: ServiceSlug;
  categorySlug: CategorySlug;
  note: string;
  submittedAt: string;
  status: "open" | "reviewed";
  isDemoData: true;
}

export interface PricingTier {
  id: string;
  serviceSlug: ServiceSlug;
  serviceName: string;
  mode: ConsultationMode;
  demoFee: number;
  turnaround: string;
  active: boolean;
  note: string;
}

export interface UserAttachmentPreview {
  id: string;
  name: string;
  size: number;
  type: string;
  lastModified?: number;
  previewUrl?: string;
  validationStatus?: "verified" | "warning";
  signatureLabel?: string;
  detectedMime?: string;
  resolutionLabel?: string;
  blurScore?: number;
  documentScore?: number;
  metricsLabel?: string;
  aiPredictions?: { className: string; probability: number }[];
  ocrWordCount?: number;
  ocrKeywordsFound?: string[];
  ocrSnippet?: string;
  ocrNumbersFound?: number;
  warnings?: string[];
  checksPassed?: string[];
}

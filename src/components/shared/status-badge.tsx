import { Badge } from "@/components/ui/badge";
import type { AdvisorProfile, ContactEnquiry, RequestStatus } from "@/types";

const requestStatusMap: Record<
  RequestStatus,
  { label: string; variant: "mint" | "gold" | "amber" | "blue" | "green" | "red" | "slate" }
> = {
  submitted: { label: "Submitted", variant: "slate" },
  under_review: { label: "Under Review", variant: "amber" },
  advisor_assigned: { label: "Advisor Assigned", variant: "blue" },
  consultation_scheduled: { label: "Scheduled", variant: "gold" },
  report_ready: { label: "Report Ready", variant: "mint" },
  completed: { label: "Completed", variant: "green" },
  cancelled: { label: "Cancelled", variant: "red" },
};

export function RequestStatusBadge({ status }: { status: RequestStatus }) {
  const config = requestStatusMap[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}

export function VerificationBadge({
  status,
}: {
  status: AdvisorProfile["verificationStatus"];
}) {
  if (status === "verified") return <Badge variant="green">Verified (Demo)</Badge>;
  if (status === "needs_info") return <Badge variant="amber">Needs Info</Badge>;
  return <Badge variant="blue">Pending Review</Badge>;
}

export function AvailabilityBadge({
  availability,
}: {
  availability: AdvisorProfile["availability"];
}) {
  if (availability === "available") return <Badge variant="green">Available</Badge>;
  if (availability === "busy") return <Badge variant="amber">Busy</Badge>;
  return <Badge variant="slate">Offline</Badge>;
}

export function EnquiryStatusBadge({
  status,
}: {
  status: ContactEnquiry["status"];
}) {
  if (status === "resolved") return <Badge variant="green">Resolved</Badge>;
  if (status === "in_progress") return <Badge variant="amber">In Progress</Badge>;
  return <Badge variant="blue">New</Badge>;
}

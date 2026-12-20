"use client";

import {
  Briefcase,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  FilePenLine,
  FileSearch,
  LayoutDashboard,
  MessageSquare,
  User,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";

export default function AdvisorLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      roleLabel="Advisor Dashboard (Demo)"
      userLabel="Ananya Deshmukh (Demo Advisor)"
      accentLabel="Home Appliances · Verified Demo"
      navItems={[
        { label: "Overview", href: "/advisor", icon: <LayoutDashboard className="h-4 w-4" /> },
        { label: "Assigned Cases", href: "/advisor/cases", icon: <Briefcase className="h-4 w-4" /> },
        { label: "Customer Requirements", href: "/advisor/requirements", icon: <ClipboardList className="h-4 w-4" /> },
        { label: "Quotation Review", href: "/advisor/quotations", icon: <FileSearch className="h-4 w-4" /> },
        { label: "Customer Messages", href: "/advisor/messages", icon: <MessageSquare className="h-4 w-4" /> },
        { label: "Upcoming Consultations", href: "/advisor/consultations", icon: <CalendarClock className="h-4 w-4" /> },
        { label: "Advice Report Editor", href: "/advisor/report-editor", icon: <FilePenLine className="h-4 w-4" /> },
        { label: "Completed Cases", href: "/advisor/completed", icon: <CheckCircle2 className="h-4 w-4" /> },
        { label: "Availability Settings", href: "/advisor/availability", icon: <Clock className="h-4 w-4" /> },
        { label: "Profile", href: "/advisor/profile", icon: <User className="h-4 w-4" /> },
      ]}
    >
      {children}
    </DashboardShell>
  );
}

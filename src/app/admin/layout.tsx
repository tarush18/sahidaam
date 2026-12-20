"use client";

import {
  Bell,
  CalendarClock,
  FileText,
  FolderKanban,
  IndianRupee,
  Inbox,
  LayoutDashboard,
  Layers,
  ListChecks,
  MessageSquareHeart,
  Settings,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { advisors, notifications } = useMockStore();
  const pendingVerif = advisors.filter((a) => a.verificationStatus !== "verified").length;
  const unread = notifications.filter((n) => n.role === "admin" && !n.read).length;

  return (
    <DashboardShell
      roleLabel="Admin Panel (Demo)"
      userLabel="Platform Operations (Mock)"
      accentLabel="No live database connected"
      navItems={[
        { label: "Dashboard", href: "/admin", icon: <LayoutDashboard className="h-4 w-4" /> },
        { label: "Customers", href: "/admin/customers", icon: <Users className="h-4 w-4" /> },
        { label: "Advisors", href: "/admin/advisors", icon: <UserCheck className="h-4 w-4" /> },
        {
          label: "Advisor Verification",
          href: "/admin/verification",
          icon: <ShieldCheck className="h-4 w-4" />,
          badge: pendingVerif > 0 ? pendingVerif : undefined,
        },
        { label: "Advisory Requests", href: "/admin/requests", icon: <ListChecks className="h-4 w-4" /> },
        { label: "Consultations", href: "/admin/consultations", icon: <CalendarClock className="h-4 w-4" /> },
        { label: "Categories", href: "/admin/categories", icon: <FolderKanban className="h-4 w-4" /> },
        { label: "Services", href: "/admin/services", icon: <Layers className="h-4 w-4" /> },
        { label: "Content Management", href: "/admin/content", icon: <FileText className="h-4 w-4" /> },
        { label: "Pricing Configuration", href: "/admin/pricing", icon: <IndianRupee className="h-4 w-4" /> },
        { label: "Feedback", href: "/admin/feedback", icon: <MessageSquareHeart className="h-4 w-4" /> },
        { label: "Contact Enquiries", href: "/admin/enquiries", icon: <Inbox className="h-4 w-4" /> },
        {
          label: "Notifications",
          href: "/admin/notifications",
          icon: <Bell className="h-4 w-4" />,
          badge: unread > 0 ? unread : undefined,
        },
        { label: "Settings", href: "/admin/settings", icon: <Settings className="h-4 w-4" /> },
      ]}
    >
      {children}
    </DashboardShell>
  );
}

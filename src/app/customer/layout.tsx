"use client";

import {
  Bell,
  CalendarClock,
  FileCheck2,
  FolderOpen,
  LayoutDashboard,
  ListChecks,
  MessageSquare,
  PlusCircle,
  UserCog,
} from "lucide-react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { useMockStore } from "@/hooks/use-mock-store";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { notifications } = useMockStore();
  const unreadCount = notifications.filter((n) => n.role === "customer" && !n.read).length;

  return (
    <DashboardShell
      roleLabel="Customer Dashboard (Demo)"
      userLabel="Aarav Sharma (Demo)"
      accentLabel="Jaipur · Mock Account"
      navItems={[
        { label: "Overview", href: "/customer", icon: <LayoutDashboard className="h-4 w-4" /> },
        { label: "New Request", href: "/ask", icon: <PlusCircle className="h-4 w-4" /> },
        { label: "My Requests", href: "/customer/requests", icon: <ListChecks className="h-4 w-4" /> },
        { label: "Messages", href: "/customer/messages", icon: <MessageSquare className="h-4 w-4" /> },
        { label: "Documents", href: "/customer/documents", icon: <FolderOpen className="h-4 w-4" /> },
        { label: "Consultations", href: "/customer/consultations", icon: <CalendarClock className="h-4 w-4" /> },
        { label: "Advice Reports", href: "/customer/reports", icon: <FileCheck2 className="h-4 w-4" /> },
        {
          label: "Notifications",
          href: "/customer/notifications",
          icon: <Bell className="h-4 w-4" />,
          badge: unreadCount > 0 ? unreadCount : undefined,
        },
        { label: "Profile Settings", href: "/customer/profile", icon: <UserCog className="h-4 w-4" /> },
      ]}
    >
      {children}
    </DashboardShell>
  );
}

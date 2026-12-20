"use client";

import Link from "next/link";
import { CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdminNotificationsPage() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useMockStore();
  const mine = notifications.filter((n) => n.role === "admin");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#11392F]">Admin Notifications (Demo)</h1>
          <p className="text-sm text-[#54665f]">Operational alerts preview.</p>
        </div>
        <Button size="sm" variant="outline" onClick={() => markAllNotificationsRead("admin")}>
          <CheckCheck className="h-4 w-4" />
          Mark all read
        </Button>
      </div>
      <div className="sd-card divide-y divide-[#eef2ef]">
        {mine.map((n) => (
          <div
            key={n.id}
            className={`flex flex-wrap items-center justify-between gap-3 px-6 py-4 ${
              n.read ? "bg-white" : "bg-[#f2f9f5]"
            }`}
          >
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-[#11392F]">{n.title}</p>
              <p className="text-xs text-[#54665f]">{n.description}</p>
            </div>
            <div className="flex gap-2">
              {!n.read ? (
                <Button size="sm" variant="ghost" onClick={() => markNotificationRead(n.id)}>
                  Mark read
                </Button>
              ) : null}
              {n.href ? (
                <Button asChild size="sm" variant="outline">
                  <Link href={n.href}>Open</Link>
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

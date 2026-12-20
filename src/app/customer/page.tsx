"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarClock, FileCheck2, ListChecks, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { RequestStatusBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";
import { mockServices } from "@/mocks/services";

export default function CustomerOverviewPage() {
  const { requests } = useMockStore();
  const [simulateLoading, setSimulateLoading] = useState(false);

  const myRequests = requests.filter((r) => r.customerId === "cust-101");
  const activeCount = myRequests.filter((r) => !["completed", "cancelled"].includes(r.status)).length;
  const reportsReady = myRequests.filter((r) => r.report?.status === "published").length;
  const scheduled = myRequests.filter((r) => r.status === "consultation_scheduled").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#11392F]">Welcome back, Aarav (Demo)</h1>
          <p className="text-sm text-[#54665f]">
            Track your demonstration requests, consultations and advice reports.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSimulateLoading(true);
              setTimeout(() => setSimulateLoading(false), 750);
            }}
          >
            Preview Loading State
          </Button>
          <Button asChild size="sm">
            <Link href="/ask">
              <PlusCircle className="h-4 w-4" />
              New Advisory Request
            </Link>
          </Button>
        </div>
      </div>

      {simulateLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Demo Requests", value: myRequests.length, icon: ListChecks, tint: "bg-[#EAF6F0]" },
            { label: "Active Cases", value: activeCount, icon: CalendarClock, tint: "bg-[#FDF6DF]" },
            { label: "Scheduled Slots", value: scheduled, icon: CalendarClock, tint: "bg-[#e8f2fd]" },
            { label: "Reports Ready", value: reportsReady, icon: FileCheck2, tint: "bg-[#D4ECE1]" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="sd-card p-5 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#54665f]">{stat.label}</p>
                  <p className="mt-1.5 text-2xl font-bold text-[#11392F]">{stat.value}</p>
                </div>
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-[#11392F] ${stat.tint}`}>
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Recent Requests */}
      <div className="sd-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#e4ebe6] px-6 py-4">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-[#11392F]">Recent Advisory Requests</h2>
            <Badge variant="cream">Demo Data</Badge>
          </div>
          <Link href="/customer/requests" className="text-xs font-semibold text-[#11392F] hover:underline">
            View all →
          </Link>
        </div>
        <div className="divide-y divide-[#eef2ef]">
          {myRequests.slice(0, 4).map((req) => {
            const srv = mockServices.find((s) => s.slug === req.serviceSlug);
            return (
              <div
                key={req.id}
                className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#54665f]">{req.referenceCode}</span>
                    <RequestStatusBadge status={req.status} />
                  </div>
                  <p className="truncate text-sm font-semibold text-[#11392F]">{req.title}</p>
                  <p className="text-xs text-[#54665f]">
                    {srv?.title.en} · Mode: <span className="capitalize">{req.consultationMode}</span>
                  </p>
                </div>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/customer/requests/${req.id}`}>
                    Open Case
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

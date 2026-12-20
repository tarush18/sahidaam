"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, CheckCircle2, FilePenLine, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AvailabilityBadge, RequestStatusBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdvisorOverviewPage() {
  const { requests, advisors } = useMockStore();
  const me = advisors.find((a) => a.id === "adv-201") ?? advisors[0];
  const assigned = requests.filter((r) => r.advisorId === me.id);
  const completed = requests.filter((r) => r.status === "completed");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#11392F]">Advisor Workspace (Demo)</h1>
          <p className="text-sm text-[#54665f]">
            Review assigned household cases, quotations and draft structured advice reports.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <AvailabilityBadge availability={me.availability} />
          <Button asChild size="sm">
            <Link href="/advisor/report-editor">
              <FilePenLine className="h-4 w-4" />
              Open Report Editor
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Assigned Demo Cases", value: assigned.length, icon: Briefcase },
          { label: "Completed (All Demo)", value: completed.length, icon: CheckCircle2 },
          { label: "Reports Published", value: assigned.filter((r) => r.report?.status === "published").length, icon: FilePenLine },
          { label: "Availability", value: me.availability.toUpperCase(), icon: Clock },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="sd-card p-5 flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-[#54665f]">{item.label}</p>
                <p className="mt-1.5 text-2xl font-bold text-[#11392F]">{item.value}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF6F0] text-[#11392F]">
                <Icon className="h-5 w-5" />
              </span>
            </div>
          );
        })}
      </div>

      <div className="sd-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#e4ebe6] px-6 py-4">
          <h2 className="text-base font-bold text-[#11392F]">Assigned Cases Queue</h2>
          <Link href="/advisor/cases" className="text-xs font-semibold text-[#11392F] hover:underline">
            Manage all →
          </Link>
        </div>
        <div className="divide-y divide-[#eef2ef]">
          {assigned.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#54665f]">{c.referenceCode}</span>
                  <RequestStatusBadge status={c.status} />
                </div>
                <p className="text-sm font-semibold text-[#11392F]">{c.title}</p>
                <p className="text-xs text-[#54665f]">
                  {c.customerName} · {c.customerCity}
                </p>
              </div>
              <Button asChild size="sm" variant="outline">
                <Link href={`/advisor/report-editor?case=${c.id}`}>
                  Review / Write Report
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

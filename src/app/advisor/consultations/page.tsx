"use client";

import { RequestStatusBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdvisorConsultationsPage() {
  const { requests } = useMockStore();
  const upcoming = requests.filter((r) => r.advisorId === "adv-201" && r.status !== "completed");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Upcoming Consultations (Demo)</h1>
        <p className="text-sm text-[#54665f]">Mock consultation schedule across chat, audio and video modes.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {upcoming.map((c) => (
          <div key={c.id} className="sd-card p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#54665f]">{c.referenceCode}</span>
              <RequestStatusBadge status={c.status} />
            </div>
            <p className="font-bold text-[#11392F]">{c.title}</p>
            <p className="text-xs text-[#54665f]">
              {c.customerName} · Mode: <span className="capitalize">{c.consultationMode}</span>
            </p>
            <p className="text-xs font-medium text-[#1d5e4d]">
              {c.scheduledSlot ?? "Awaiting slot confirmation (Demo)"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

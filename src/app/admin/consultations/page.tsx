"use client";

import { RequestStatusBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdminConsultationsPage() {
  const { requests } = useMockStore();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Consultations (Demo)</h1>
        <p className="text-sm text-[#54665f]">Schedule overview across chat, audio and video sessions.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {requests.map((r) => (
          <div key={r.id} className="sd-card p-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#54665f]">{r.referenceCode}</span>
              <RequestStatusBadge status={r.status} />
            </div>
            <p className="font-bold text-[#11392F]">{r.title}</p>
            <p className="text-xs text-[#54665f]">
              {r.customerName} ↔ {r.advisorName ?? "Unassigned"} · <span className="capitalize">{r.consultationMode}</span>
            </p>
            <p className="text-xs font-medium text-[#1d5e4d]">
              {r.scheduledSlot ?? "Slot not scheduled yet (Demo)"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

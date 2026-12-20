"use client";

import { RequestStatusBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdvisorCompletedPage() {
  const { requests } = useMockStore();
  const completed = requests.filter((r) => r.status === "completed");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Completed Cases (Demo)</h1>
        <p className="text-sm text-[#54665f]">Archive of completed mock advisory cases.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {completed.map((c) => (
          <div key={c.id} className="sd-card p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#54665f]">{c.referenceCode}</span>
              <RequestStatusBadge status={c.status} />
            </div>
            <p className="font-bold text-[#11392F]">{c.title}</p>
            <p className="text-xs text-[#54665f]">{c.customerName} · Updated {c.updatedAt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

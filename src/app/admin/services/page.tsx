"use client";

import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Badge } from "@/components/ui/badge";
import { mockServices } from "@/mocks/services";

export default function AdminServicesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Services Management (Demo)</h1>
        <p className="text-sm text-[#54665f]">All eight independent advisory services configured in mock data.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {mockServices.map((s) => (
          <div key={s.id} className="sd-card p-5 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4ECE1] text-[#11392F]">
                <DynamicIcon name={s.icon} className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#11392F]">{s.title.en}</p>
                <p className="text-xs text-[#54665f]">{s.title.hi}</p>
                <p className="text-xs text-[#3b4e47]">{s.startingFeeLabel.en}</p>
              </div>
            </div>
            <Badge variant="green">Active</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}

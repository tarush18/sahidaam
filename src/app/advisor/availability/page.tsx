"use client";

import { toast } from "sonner";
import { AvailabilityBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";
import type { AdvisorProfile } from "@/types";
import { cn } from "@/lib/utils";

export default function AdvisorAvailabilityPage() {
  const { advisors, updateAdvisorAvailability } = useMockStore();
  const me = advisors.find((a) => a.id === "adv-201") ?? advisors[0];

  const options: { id: AdvisorProfile["availability"]; label: string; desc: string }[] = [
    { id: "available", label: "Available", desc: "Ready to receive new demo case assignments." },
    { id: "busy", label: "Busy", desc: "Focusing on existing consultations; pause new routing." },
    { id: "offline", label: "Offline", desc: "Unavailable for live consultations today." },
  ];

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#11392F]">Availability Settings (Demo)</h1>
          <p className="text-sm text-[#54665f]">Toggle status to reflect live inside the Admin panel preview.</p>
        </div>
        <AvailabilityBadge availability={me.availability} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => {
              updateAdvisorAvailability(me.id, opt.id);
              toast.success(`Demo availability switched to ${opt.label}.`);
            }}
            className={cn(
              "rounded-2xl border p-5 text-left transition-all cursor-pointer",
              me.availability === opt.id
                ? "border-[#11392F] bg-[#EAF6F0] ring-2 ring-[#11392F]/15"
                : "border-[#dce4de] bg-white hover:border-[#b0c6b9]"
            )}
          >
            <p className="font-bold text-[#11392F]">{opt.label}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#54665f]">{opt.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

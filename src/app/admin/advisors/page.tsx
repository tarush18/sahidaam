"use client";

import { AvailabilityBadge, VerificationBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdminAdvisorsPage() {
  const { advisors } = useMockStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Advisors Directory (Demo)</h1>
        <p className="text-sm text-[#54665f]">Monitor advisor availability and specialty coverage.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {advisors.map((adv) => (
          <div key={adv.id} className="sd-card p-6 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-[#11392F]">{adv.name}</h2>
                <p className="text-xs text-[#54665f]">{adv.city} · {adv.languages.join(", ")}</p>
              </div>
              <div className="flex gap-1.5">
                <AvailabilityBadge availability={adv.availability} />
                <VerificationBadge status={adv.verificationStatus} />
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#465a52]">{adv.bio}</p>
            <div className="flex flex-wrap gap-1.5">
              {adv.specialties.map((s) => (
                <Badge key={s} variant="cream">{s}</Badge>
              ))}
            </div>
            <p className="text-xs text-[#54665f] pt-1">
              Active Cases: <strong>{adv.activeCases}</strong> · Completed: <strong>{adv.completedCases}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { Badge } from "@/components/ui/badge";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdvisorProfilePage() {
  const { advisors } = useMockStore();
  const me = advisors.find((a) => a.id === "adv-201") ?? advisors[0];

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Advisor Profile (Demo)</h1>
        <p className="text-sm text-[#54665f]">Demonstration profile card — mock credentials only.</p>
      </div>
      <div className="sd-card p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#11392F]">{me.name}</h2>
            <p className="text-xs text-[#54665f]">{me.city} · {me.email}</p>
          </div>
          <Badge variant="green">Verified (Demo)</Badge>
        </div>
        <p className="text-sm leading-relaxed text-[#43564f]">{me.bio}</p>
        <div className="space-y-2 border-t border-[#eef2ef] pt-3">
          <p className="text-xs font-bold text-[#11392F]">Specialties</p>
          <div className="flex flex-wrap gap-1.5">
            {me.specialties.map((s) => (
              <Badge key={s} variant="mint">{s}</Badge>
            ))}
          </div>
        </div>
        <p className="rounded-xl bg-[#FDF6DF] p-3 text-xs text-[#11392F]">{me.credentialsNote}</p>
      </div>
    </div>
  );
}

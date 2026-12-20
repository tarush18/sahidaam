"use client";

import { Badge } from "@/components/ui/badge";
import { useMockStore } from "@/hooks/use-mock-store";
import { formatINR } from "@/lib/format";

export default function AdvisorRequirementsPage() {
  const { requests } = useMockStore();
  const cases = requests.filter((r) => r.advisorId === "adv-201");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Customer Requirements (Demo)</h1>
        <p className="text-sm text-[#54665f]">Read product details, ages, budgets and stated concerns.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {cases.map((c) => (
          <div key={c.id} className="sd-card p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#54665f]">{c.referenceCode}</span>
              <Badge variant="mint">{c.categorySlug}</Badge>
            </div>
            <h2 className="text-base font-bold text-[#11392F]">{c.title}</h2>
            <p className="text-sm leading-relaxed text-[#485c54]">{c.problemDescription}</p>
            <div className="grid grid-cols-2 gap-2 border-t border-[#eef2ef] pt-3 text-xs text-[#3b4e47]">
              <span><strong>Age:</strong> {c.productAge ?? "N/A"}</span>
              <span><strong>Quote:</strong> {c.repairQuotationAmount ? formatINR(c.repairQuotationAmount) : "—"}</span>
              <span><strong>City:</strong> {c.customerCity}</span>
              <span><strong>Mode:</strong> {c.consultationMode}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

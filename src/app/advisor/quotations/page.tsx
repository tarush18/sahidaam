"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useMockStore } from "@/hooks/use-mock-store";
import { formatINR } from "@/lib/format";

export default function AdvisorQuotationsPage() {
  const { requests } = useMockStore();
  const quoteCases = requests.filter((r) => r.quotationItems && r.quotationItems.length > 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Quotation Review Workbench (Demo)</h1>
        <p className="text-sm text-[#54665f]">Inspect customer-submitted quotation line items before drafting observations.</p>
      </div>
      {quoteCases.map((c) => {
        const total = (c.quotationItems ?? []).reduce(
          (sum, li) => sum + li.quantity * li.unitPrice + li.labourCharge + li.additionalCharge,
          0
        );
        return (
          <div key={c.id} className="sd-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4ebe6] bg-[#F7F1DF] px-6 py-4">
              <div>
                <p className="text-xs font-bold text-[#54665f]">{c.referenceCode}</p>
                <h2 className="text-base font-bold text-[#11392F]">{c.title}</h2>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-[#11392F] px-3.5 py-1.5 text-sm font-bold text-[#F3C755]">
                  Total: {formatINR(total)}
                </span>
                <Button asChild size="sm">
                  <Link href={`/advisor/report-editor?case=${c.id}`}>Draft Report</Link>
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-xs">
                <thead className="bg-[#f8fbf9] text-[#4c6058]">
                  <tr>
                    <th className="px-5 py-3">Line Item</th>
                    <th className="px-5 py-3">Qty</th>
                    <th className="px-5 py-3">Unit Price</th>
                    <th className="px-5 py-3">Advisor Check Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#edf2ee]">
                  {c.quotationItems?.map((li) => (
                    <tr key={li.id}>
                      <td className="px-5 py-3 font-semibold text-[#11392F]">{li.partName}</td>
                      <td className="px-5 py-3">{li.quantity}</td>
                      <td className="px-5 py-3 font-medium">{formatINR(li.unitPrice)}</td>
                      <td className="px-5 py-3 text-[#8a5d11]">{li.notes ?? "Needs verification"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}

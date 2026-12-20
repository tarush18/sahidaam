"use client";

import Link from "next/link";
import { FileCheck2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useMockStore } from "@/hooks/use-mock-store";

export default function CustomerReportsPage() {
  const { requests } = useMockStore();
  const reports = requests.filter((r) => r.customerId === "cust-101" && r.report);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Advice Reports (Demo)</h1>
        <p className="text-sm text-[#54665f]">
          Illustrative advice reports prepared for frontend preview.
        </p>
      </div>
      {reports.length === 0 ? (
        <div className="sd-card p-10 text-center text-sm text-[#54665f]">
          No published demo reports yet.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {reports.map((r) => (
            <div key={r.id} className="sd-card p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4ECE1] text-[#11392F]">
                  <FileCheck2 className="h-5 w-5" />
                </span>
                <Badge variant="mint">{r.report?.status}</Badge>
              </div>
              <h2 className="text-base font-bold text-[#11392F]">{r.title}</h2>
              <p className="text-xs leading-relaxed text-[#54665f]">
                {r.report?.problemSummary}
              </p>
              <Button asChild size="sm">
                <Link href={`/customer/requests/${r.id}`}>Read Full Report</Link>
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

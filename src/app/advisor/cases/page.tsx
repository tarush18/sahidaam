"use client";

import Link from "next/link";
import { RequestStatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { SelectNative } from "@/components/ui/select-native";
import { useMockStore } from "@/hooks/use-mock-store";
import type { RequestStatus } from "@/types";
import { toast } from "sonner";

export default function AdvisorCasesPage() {
  const { requests, updateRequestStatus } = useMockStore();
  const cases = requests.filter((r) => r.advisorId === "adv-201");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Assigned Cases (Demo)</h1>
        <p className="text-sm text-[#54665f]">Update demo statuses or jump directly to the structured advice report editor.</p>
      </div>
      <div className="sd-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[#e4ebe6] bg-[#f7faf8] text-xs text-[#4f635b]">
              <tr>
                <th className="px-5 py-3.5">Case</th>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Mode</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ee]">
              {cases.map((c) => (
                <tr key={c.id}>
                  <td className="px-5 py-4">
                    <p className="text-xs font-bold text-[#54665f]">{c.referenceCode}</p>
                    <p className="font-semibold text-[#11392F]">{c.title}</p>
                  </td>
                  <td className="px-5 py-4 text-xs text-[#3b4e47]">
                    {c.customerName}
                    <br />
                    <span className="text-[#697c75]">{c.customerCity}</span>
                  </td>
                  <td className="px-5 py-4 text-xs capitalize">{c.consultationMode}</td>
                  <td className="px-5 py-4">
                    <div className="flex flex-col gap-1.5 w-44">
                      <RequestStatusBadge status={c.status} />
                      <SelectNative
                        value={c.status}
                        className="h-8 text-xs"
                        onChange={(e) => {
                          updateRequestStatus(c.id, e.target.value as RequestStatus);
                          toast.success("Case status updated in demo state.");
                        }}
                      >
                        <option value="advisor_assigned">Advisor Assigned</option>
                        <option value="under_review">Under Review</option>
                        <option value="consultation_scheduled">Scheduled</option>
                        <option value="report_ready">Report Ready</option>
                        <option value="completed">Completed</option>
                      </SelectNative>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/advisor/report-editor?case=${c.id}`}>Open Report</Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import { RequestStatusBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";
import type { RequestStatus } from "@/types";

export default function AdminRequestsPage() {
  const { requests, advisors, updateRequestStatus, assignAdvisor } = useMockStore();
  const [query, setQuery] = useState("");
  const verifiedAdvisors = advisors.filter((a) => a.verificationStatus === "verified");

  const filtered = requests.filter((r) =>
    `${r.referenceCode} ${r.title} ${r.customerName} ${r.customerCity}`
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Advisory Requests (Demo)</h1>
        <p className="text-sm text-[#54665f]">
          Preview advisor assignment and status transitions across mock requests.
        </p>
      </div>
      <Input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search requests..."
        className="max-w-md"
      />
      <div className="sd-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-xs">
            <thead className="border-b border-[#e4ebe6] bg-[#f7faf8] text-[#4f635b]">
              <tr>
                <th className="px-4 py-3.5">Request</th>
                <th className="px-4 py-3.5">Customer</th>
                <th className="px-4 py-3.5">Assign Advisor</th>
                <th className="px-4 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ee]">
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-4">
                    <p className="font-bold text-[#54665f]">{r.referenceCode}</p>
                    <p className="text-sm font-semibold text-[#11392F]">{r.title}</p>
                  </td>
                  <td className="px-4 py-4">
                    {r.customerName}
                    <br />
                    <span className="text-[#54665f]">{r.customerCity}</span>
                  </td>
                  <td className="px-4 py-4 w-56">
                    <SelectNative
                      value={r.advisorId ?? ""}
                      className="h-9 text-xs"
                      onChange={(e) => {
                        if (!e.target.value) return;
                        assignAdvisor(r.id, e.target.value);
                        toast.success("Advisor assigned in demo preview.");
                      }}
                    >
                      <option value="">Unassigned</option>
                      {verifiedAdvisors.map((a) => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                      ))}
                    </SelectNative>
                  </td>
                  <td className="px-4 py-4 w-48 space-y-1.5">
                    <RequestStatusBadge status={r.status} />
                    <SelectNative
                      value={r.status}
                      className="h-8 text-xs"
                      onChange={(e) => {
                        updateRequestStatus(r.id, e.target.value as RequestStatus);
                        toast.success("Status updated in demo state.");
                      }}
                    >
                      <option value="submitted">Submitted</option>
                      <option value="under_review">Under Review</option>
                      <option value="advisor_assigned">Advisor Assigned</option>
                      <option value="consultation_scheduled">Scheduled</option>
                      <option value="report_ready">Report Ready</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </SelectNative>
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

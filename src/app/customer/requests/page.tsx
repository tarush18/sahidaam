"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import { RequestStatusBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";
import { mockServices } from "@/mocks/services";
import { formatINR } from "@/lib/format";

export default function CustomerRequestsPage() {
  const { requests } = useMockStore();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = requests
    .filter((r) => r.customerId === "cust-101")
    .filter((r) => (statusFilter === "all" ? true : r.status === statusFilter))
    .filter((r) =>
      `${r.title} ${r.referenceCode} ${r.categorySlug}`
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#11392F]">My Requests (Demo)</h1>
          <p className="text-sm text-[#54665f]">
            Search and filter your mock advisory requests.
          </p>
        </div>
        <Button asChild size="sm">
          <Link href="/ask">New Request</Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7d76]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by code, title or category..."
            className="pl-9"
          />
        </div>
        <div className="sm:w-52">
          <SelectNative value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Statuses</option>
            <option value="submitted">Submitted</option>
            <option value="under_review">Under Review</option>
            <option value="advisor_assigned">Advisor Assigned</option>
            <option value="consultation_scheduled">Scheduled</option>
            <option value="report_ready">Report Ready</option>
            <option value="completed">Completed</option>
          </SelectNative>
        </div>
      </div>

      <div className="sd-card overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-[#11392F]">No matching demo requests</p>
            <p className="text-xs text-[#54665f]">Clear your filter or create a new demo request.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-[#e4ebe6] bg-[#f7faf8] text-xs text-[#4f635b]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Reference</th>
                  <th className="px-5 py-3.5 font-semibold">Title & Service</th>
                  <th className="px-5 py-3.5 font-semibold">Amount</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Updated</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edf2ee]">
                {filtered.map((req) => {
                  const srv = mockServices.find((s) => s.slug === req.serviceSlug);
                  const amount = req.repairQuotationAmount ?? req.budget;
                  return (
                    <tr key={req.id} className="hover:bg-[#fafcf9]">
                      <td className="px-5 py-4 font-semibold text-[#11392F]">{req.referenceCode}</td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#11392F]">{req.title}</p>
                        <p className="text-xs text-[#54665f]">{srv?.title.en}</p>
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-[#3b4e47]">
                        {amount ? formatINR(amount) : "—"}
                      </td>
                      <td className="px-5 py-4">
                        <RequestStatusBadge status={req.status} />
                      </td>
                      <td className="px-5 py-4 text-xs text-[#54665f]">{req.updatedAt}</td>
                      <td className="px-5 py-4 text-right">
                        <Button asChild size="sm" variant="outline">
                          <Link href={`/customer/requests/${req.id}`}>
                            Details
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

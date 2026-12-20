"use client";

import { toast } from "sonner";
import { EnquiryStatusBadge } from "@/components/shared/status-badge";
import { SelectNative } from "@/components/ui/select-native";
import { useMockStore } from "@/hooks/use-mock-store";
import type { ContactEnquiry } from "@/types";

export default function AdminEnquiriesPage() {
  const { enquiries, updateEnquiryStatus } = useMockStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Contact Enquiries (Demo)</h1>
        <p className="text-sm text-[#54665f]">
          Messages submitted via the Contact Us page during this browser session also appear here.
        </p>
      </div>
      <div className="space-y-4">
        {enquiries.map((e) => (
          <div key={e.id} className="sd-card p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-base font-bold text-[#11392F]">{e.name}</p>
                <EnquiryStatusBadge status={e.status} />
                <span className="text-xs text-[#54665f]">{e.topic}</span>
              </div>
              <p className="text-xs text-[#54665f]">{e.email} · {e.submittedAt}</p>
              <p className="text-sm text-[#3c5049]">{e.message}</p>
            </div>
            <div className="w-full md:w-44">
              <SelectNative
                value={e.status}
                className="h-9 text-xs"
                onChange={(ev) => {
                  updateEnquiryStatus(e.id, ev.target.value as ContactEnquiry["status"]);
                  toast.success("Enquiry status updated in demo state.");
                }}
              >
                <option value="new">New</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </SelectNative>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

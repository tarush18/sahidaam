"use client";

import { FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useMockStore } from "@/hooks/use-mock-store";

export default function CustomerDocumentsPage() {
  const { requests } = useMockStore();
  const docs = requests
    .filter((r) => r.customerId === "cust-101")
    .flatMap((r) =>
      r.documents.map((d) => ({ ...d, ref: r.referenceCode, caseTitle: r.title }))
    );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Documents (Mock Previews)</h1>
        <p className="text-sm text-[#54665f]">
          Files shown here are mock entries or session-only previews — never uploaded externally.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {docs.map((doc) => (
          <div key={doc.id} className="sd-card p-5 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F1DF] text-[#11392F]">
                <FileText className="h-5 w-5" />
              </span>
              <Badge variant="outline">{doc.type.toUpperCase()}</Badge>
            </div>
            <p className="truncate text-sm font-bold text-[#11392F]">{doc.name}</p>
            <p className="text-xs text-[#54665f]">{doc.sizeLabel} · {doc.uploadedAt}</p>
            <p className="text-xs text-[#1d5e4d] font-medium">{doc.ref}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { Badge } from "@/components/ui/badge";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdminFeedbackPage() {
  const { feedback } = useMockStore();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Feedback (Mock Notes Only)</h1>
        <p className="text-sm text-[#54665f]">
          Internal placeholder feedback entries — intentionally not presented as public testimonials or ratings.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {feedback.map((f) => (
          <div key={f.id} className="sd-card p-6 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#54665f]">{f.customerLabel}</span>
              <Badge variant={f.status === "reviewed" ? "green" : "amber"}>{f.status}</Badge>
            </div>
            <p className="text-sm text-[#354942]">{f.note}</p>
            <p className="text-xs text-[#697c75]">{f.serviceSlug} · {f.submittedAt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

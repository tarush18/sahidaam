"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { VerificationBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdminVerificationPage() {
  const { advisors, updateAdvisorVerification } = useMockStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Advisor Verification Queue (Demo)</h1>
        <p className="text-sm text-[#54665f]">
          Approve or request additional conflict-of-interest disclosure inside demo state.
        </p>
      </div>

      <div className="space-y-4">
        {advisors.map((adv) => (
          <div key={adv.id} className="sd-card p-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-[#11392F]">{adv.name}</h2>
                <VerificationBadge status={adv.verificationStatus} />
              </div>
              <p className="text-xs text-[#54665f]">{adv.city} · {adv.email}</p>
              <p className="text-sm text-[#43564f]">{adv.credentialsNote}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                onClick={() => {
                  updateAdvisorVerification(adv.id, "verified");
                  toast.success(`${adv.name} marked Verified (demo state only).`);
                }}
              >
                Approve (Demo)
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  updateAdvisorVerification(adv.id, "needs_info");
                  toast.info(`Requested more info from ${adv.name} (demo).`);
                }}
              >
                Request Info
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

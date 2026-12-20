"use client";

import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RequestStatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { useMockStore } from "@/hooks/use-mock-store";

export default function CustomerConsultationsPage() {
  const { requests } = useMockStore();
  const mine = requests.filter((r) => r.customerId === "cust-101");
  const upcoming = mine.filter((r) => r.status !== "completed" && r.status !== "cancelled");
  const completed = mine.filter((r) => r.status === "completed");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Consultations (Demo)</h1>
        <p className="text-sm text-[#54665f]">
          Review upcoming and completed advisory sessions.
        </p>
      </div>
      <Tabs defaultValue="upcoming">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completed.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="space-y-3">
          {upcoming.map((c) => (
            <div key={c.id} className="sd-card p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#54665f]">{c.referenceCode}</span>
                  <RequestStatusBadge status={c.status} />
                </div>
                <p className="font-bold text-[#11392F]">{c.title}</p>
                <p className="text-xs text-[#54665f]">
                  Mode: <span className="capitalize">{c.consultationMode}</span> ·{" "}
                  {c.scheduledSlot ?? "Slot pending (Demo)"}
                </p>
              </div>
              <Button asChild size="sm" variant="outline">
                <Link href={`/customer/requests/${c.id}`}>View Case</Link>
              </Button>
            </div>
          ))}
        </TabsContent>
        <TabsContent value="completed" className="space-y-3">
          {completed.length === 0 ? (
            <div className="sd-card p-8 text-center text-sm text-[#54665f]">
              No completed demo consultations for Aarav yet.
            </div>
          ) : (
            completed.map((c) => (
              <div key={c.id} className="sd-card p-5">{c.title}</div>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

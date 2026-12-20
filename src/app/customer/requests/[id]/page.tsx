"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, FileText, Send, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { RequestStatusBadge } from "@/components/shared/status-badge";
import { useMockStore } from "@/hooks/use-mock-store";
import { formatINR } from "@/lib/format";

export default function CustomerRequestDetailPage() {
  const params = useParams<{ id: string }>();
  const { requests, addCaseMessage } = useMockStore();
  const [reply, setReply] = useState("");

  const req = requests.find((r) => r.id === params.id);
  if (!req) notFound();

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    addCaseMessage(req.id, {
      id: `msg-${crypto.randomUUID()}`,
      senderRole: "customer",
      senderName: req.customerName,
      text: reply.trim(),
      timestamp: "Just now (Demo)",
    });
    setReply("");
  };

  return (
    <div className="space-y-6">
      <Link href="/customer/requests" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#11392F] hover:underline">
        <ArrowLeft className="h-4 w-4" />
        Back to My Requests
      </Link>

      <div className="sd-card p-6 flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#54665f]">{req.referenceCode}</span>
            <RequestStatusBadge status={req.status} />
            <Badge variant="cream">Demo Case</Badge>
          </div>
          <h1 className="text-xl font-bold text-[#11392F] sm:text-2xl">{req.title}</h1>
          <p className="max-w-3xl text-sm leading-relaxed text-[#4b5f57]">{req.problemDescription}</p>
        </div>
        {req.advisorName ? (
          <div className="rounded-xl border border-[#d6e4dc] bg-[#EAF6F0] px-4 py-3 text-xs space-y-1">
            <p className="flex items-center gap-1.5 font-bold text-[#11392F]">
              <UserCheck className="h-3.5 w-3.5" /> Assigned Advisor
            </p>
            <p className="text-[#354c44]">{req.advisorName}</p>
            {req.scheduledSlot ? <p className="text-[#54665f]">{req.scheduledSlot}</p> : null}
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          {/* Quotation Breakdown if present */}
          {req.quotationItems && req.quotationItems.length > 0 ? (
            <div className="sd-card overflow-hidden">
              <div className="border-b border-[#e4ebe6] px-6 py-4">
                <h2 className="text-base font-bold text-[#11392F]">Submitted Quotation Line Items</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] text-left text-xs">
                  <thead className="bg-[#f6faf7] text-[#4f635b]">
                    <tr>
                      <th className="px-5 py-3">Item</th>
                      <th className="px-5 py-3">Qty</th>
                      <th className="px-5 py-3 text-right">Amount</th>
                      <th className="px-5 py-3">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eef2ef]">
                    {req.quotationItems.map((li) => (
                      <tr key={li.id}>
                        <td className="px-5 py-3 font-medium text-[#11392F]">{li.partName}</td>
                        <td className="px-5 py-3">{li.quantity}</td>
                        <td className="px-5 py-3 text-right font-semibold">{formatINR(li.unitPrice)}</td>
                        <td className="px-5 py-3 text-[#54665f]">{li.notes ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {/* Advice Report */}
          {req.report ? (
            <div className="sd-card p-6 sm:p-8 space-y-5 border-[#b8dac8]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Badge variant="mint">Advice Report (Demo)</Badge>
                  <h2 className="mt-2 text-lg font-bold text-[#11392F]">Structured Independent Review</h2>
                </div>
                <span className="text-xs text-[#54665f]">Updated: {req.report.updatedAt}</span>
              </div>

              <div className="space-y-4 text-sm text-[#364b43]">
                <div>
                  <h3 className="font-bold text-[#11392F]">Problem Summary</h3>
                  <p className="mt-1 leading-relaxed">{req.report.problemSummary}</p>
                </div>
                <div>
                  <h3 className="font-bold text-[#11392F]">Important Observations</h3>
                  <ul className="mt-1 space-y-1.5 list-disc pl-5">
                    {req.report.importantObservations.map((o) => <li key={o}>{o}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-[#11392F]">Recommended Questions to Ask</h3>
                  <ul className="mt-1 space-y-1.5 list-disc pl-5">
                    {req.report.recommendedQuestions.map((q) => <li key={q}>{q}</li>)}
                  </ul>
                </div>
                <div className="rounded-xl bg-[#EAF6F0] p-4 border border-[#c6e2d3]">
                  <h3 className="font-bold text-[#11392F]">Recommendation & Reasoning</h3>
                  <p className="mt-1 leading-relaxed">{req.report.recommendationAndReasoning}</p>
                </div>
                <p className="text-[11px] text-[#60736c]">{req.report.disclaimer}</p>
              </div>
            </div>
          ) : null}

          {/* Demo Messaging */}
          <div className="sd-card p-6 space-y-4">
            <h2 className="text-base font-bold text-[#11392F]">Case Messages (Session Demo)</h2>
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {req.messages.length === 0 ? (
                <p className="text-xs text-[#54665f]">No messages yet. Send a demo follow-up below.</p>
              ) : (
                req.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-xl p-3.5 text-sm ${
                      m.senderRole === "customer"
                        ? "bg-[#11392F] text-white ml-8"
                        : "bg-[#EAF6F0] text-[#11392F] mr-8"
                    }`}
                  >
                    <p className="text-[11px] opacity-80 font-semibold">
                      {m.senderName} · {m.timestamp}
                    </p>
                    <p className="mt-1 leading-relaxed">{m.text}</p>
                  </div>
                ))
              )}
            </div>
            <form onSubmit={handleSend} className="flex gap-2 pt-2">
              <Input
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Type a demo message..."
              />
              <Button type="submit" size="icon" aria-label="Send message">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Right Sidebar: Timeline & Documents */}
        <div className="lg:col-span-4 space-y-6">
          <div className="sd-card p-6 space-y-4">
            <h2 className="text-base font-bold text-[#11392F]">Request Timeline</h2>
            <ol className="space-y-3">
              {req.timeline.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs">
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      item.completed ? "text-[#11392F]" : "text-[#b6c6bd]"
                    }`}
                  />
                  <div>
                    <p className={item.completed ? "font-semibold text-[#11392F]" : "text-[#63766f]"}>
                      {item.step}
                    </p>
                    <p className="text-[#6d8079]">{item.date}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="sd-card p-6 space-y-3">
            <h2 className="text-base font-bold text-[#11392F]">Attached Documents (Mock)</h2>
            {req.documents.length === 0 ? (
              <p className="text-xs text-[#54665f]">No documents attached to this case.</p>
            ) : (
              <div className="space-y-2">
                {req.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center gap-2.5 rounded-xl border border-[#e3eae5] bg-[#f8fbf9] p-3 text-xs"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-[#11392F]" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-[#11392F]">{doc.name}</p>
                      <p className="text-[#54665f]">{doc.sizeLabel}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

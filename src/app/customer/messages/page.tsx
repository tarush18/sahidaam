"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMockStore } from "@/hooks/use-mock-store";

export default function CustomerMessagesPage() {
  const { requests, addCaseMessage } = useMockStore();
  const myCases = requests.filter((r) => r.customerId === "cust-101");
  const [selectedId, setSelectedId] = useState(myCases[0]?.id ?? "");
  const [draft, setDraft] = useState("");

  const activeCase = myCases.find((c) => c.id === selectedId) ?? myCases[0];

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !activeCase) return;
    addCaseMessage(activeCase.id, {
      id: `msg-${crypto.randomUUID()}`,
      senderRole: "customer",
      senderName: activeCase.customerName,
      text: draft.trim(),
      timestamp: "Just now (Demo)",
    });
    setDraft("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Messages (Session Demo)</h1>
        <p className="text-sm text-[#54665f]">
          Simulated conversation threads between customer and advisor — no real-time server.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="sd-card divide-y divide-[#eef2ef] lg:col-span-4">
          {myCases.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`w-full p-4 text-left transition-colors cursor-pointer ${
                activeCase?.id === c.id ? "bg-[#EAF6F0]" : "hover:bg-[#fafcf9]"
              }`}
            >
              <p className="text-[11px] font-bold text-[#54665f]">{c.referenceCode}</p>
              <p className="mt-0.5 truncate text-sm font-semibold text-[#11392F]">{c.title}</p>
            </button>
          ))}
        </div>

        <div className="sd-card flex flex-col justify-between p-5 lg:col-span-8 min-h-[380px]">
          <div className="space-y-3 overflow-y-auto max-h-80">
            {activeCase?.messages.length ? (
              activeCase.messages.map((m) => (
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
                  <p className="mt-1">{m.text}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#54665f]">No messages in this thread yet.</p>
            )}
          </div>
          <form onSubmit={send} className="mt-4 flex gap-2 border-t border-[#e8efea] pt-4">
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a demo message..."
            />
            <Button type="submit">
              <Send className="h-4 w-4" />
              Send
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

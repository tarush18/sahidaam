"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMockStore } from "@/hooks/use-mock-store";

export default function AdvisorMessagesPage() {
  const { requests, addCaseMessage } = useMockStore();
  const cases = requests.filter((r) => r.advisorId === "adv-201");
  const [selectedId, setSelectedId] = useState(cases[0]?.id ?? "");
  const [draft, setDraft] = useState("");
  const active = cases.find((c) => c.id === selectedId) ?? cases[0];

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !active) return;
    addCaseMessage(active.id, {
      id: `msg-${crypto.randomUUID()}`,
      senderRole: "advisor",
      senderName: "Ananya Deshmukh (Demo Advisor)",
      text: draft.trim(),
      timestamp: "Just now (Demo)",
    });
    setDraft("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Customer Messages (Demo)</h1>
        <p className="text-sm text-[#54665f]">Reply to assigned customer queries inside session demo state.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="sd-card divide-y divide-[#eef2ef] lg:col-span-4">
          {cases.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`w-full p-4 text-left cursor-pointer ${
                active?.id === c.id ? "bg-[#EAF6F0]" : "hover:bg-[#fafcf9]"
              }`}
            >
              <p className="text-[11px] font-bold text-[#54665f]">{c.customerName}</p>
              <p className="mt-0.5 truncate text-sm font-semibold text-[#11392F]">{c.title}</p>
            </button>
          ))}
        </div>
        <div className="sd-card flex flex-col justify-between p-5 lg:col-span-8 min-h-[360px]">
          <div className="space-y-3 max-h-72 overflow-y-auto">
            {active?.messages.length ? (
              active.messages.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl p-3.5 text-sm ${
                    m.senderRole === "advisor"
                      ? "bg-[#11392F] text-white ml-8"
                      : "bg-[#EAF6F0] text-[#11392F] mr-8"
                  }`}
                >
                  <p className="text-[11px] opacity-80 font-semibold">{m.senderName} · {m.timestamp}</p>
                  <p className="mt-1">{m.text}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#54665f]">No messages yet.</p>
            )}
          </div>
          <form onSubmit={send} className="mt-4 flex gap-2 border-t border-[#e8efea] pt-4">
            <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type advisor reply (demo)..." />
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

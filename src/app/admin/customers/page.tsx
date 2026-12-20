"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useMockStore } from "@/hooks/use-mock-store";
import type { CustomerProfile } from "@/types";

export default function AdminCustomersPage() {
  const { customers } = useMockStore();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<CustomerProfile | null>(null);

  const filtered = customers.filter((c) =>
    `${c.name} ${c.city} ${c.email}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Customers (Demo Records)</h1>
        <p className="text-sm text-[#54665f]">Search and inspect mock customer profiles.</p>
      </div>
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7d76]" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search customers by name or city..."
          className="pl-9"
        />
      </div>
      <div className="sd-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-[#e4ebe6] bg-[#f7faf8] text-xs text-[#4f635b]">
              <tr>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">City</th>
                <th className="px-5 py-3.5">Lang</th>
                <th className="px-5 py-3.5">Requests</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ee]">
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#11392F]">{c.name}</p>
                    <p className="text-xs text-[#54665f]">{c.email}</p>
                  </td>
                  <td className="px-5 py-4 text-xs">{c.city}</td>
                  <td className="px-5 py-4 text-xs uppercase">{c.preferredLanguage}</td>
                  <td className="px-5 py-4 text-xs">
                    {c.totalRequests} total ({c.activeRequests} active)
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant={c.status === "active" ? "green" : "slate"}>{c.status}</Badge>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Button size="sm" variant="outline" onClick={() => setSelected(c)}>
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selected?.name}</DialogTitle>
            <DialogDescription>Mock customer detail preview (no live database).</DialogDescription>
          </DialogHeader>
          {selected ? (
            <div className="grid grid-cols-2 gap-3 text-sm pt-2">
              <div><p className="text-xs text-[#54665f]">City</p><p className="font-semibold">{selected.city}</p></div>
              <div><p className="text-xs text-[#54665f]">Joined</p><p className="font-semibold">{selected.joinedAt}</p></div>
              <div><p className="text-xs text-[#54665f]">Preferred Lang</p><p className="font-semibold uppercase">{selected.preferredLanguage}</p></div>
              <div><p className="text-xs text-[#54665f]">Completed Cases</p><p className="font-semibold">{selected.completedRequests}</p></div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

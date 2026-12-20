"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useMockStore } from "@/hooks/use-mock-store";
import { formatINR } from "@/lib/format";
import type { PricingTier } from "@/types";

export default function AdminPricingPage() {
  const { pricingTiers, updatePricingTier } = useMockStore();
  const [editing, setEditing] = useState<PricingTier | null>(null);
  const [feeInput, setFeeInput] = useState("");
  const [turnaroundInput, setTurnaroundInput] = useState("");

  const openEdit = (tier: PricingTier) => {
    setEditing(tier);
    setFeeInput(String(tier.demoFee));
    setTurnaroundInput(tier.turnaround);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updatePricingTier(editing.id, {
      demoFee: Math.max(0, Number(feeInput) || 0),
      turnaround: turnaroundInput,
    });
    toast.success("Placeholder pricing updated in demo state only.");
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#11392F]">Pricing Configuration (Placeholder Demo)</h1>
        <p className="text-sm text-[#54665f]">
          Configure demonstration fee values locally. No payment gateway is connected.
        </p>
      </div>
      <div className="sd-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-[#e4ebe6] bg-[#f7faf8] text-[#4f635b]">
              <tr>
                <th className="px-5 py-3.5">Service</th>
                <th className="px-5 py-3.5">Default Mode</th>
                <th className="px-5 py-3.5">Demo Fee</th>
                <th className="px-5 py-3.5">Turnaround</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ee]">
              {pricingTiers.map((tier) => (
                <tr key={tier.id}>
                  <td className="px-5 py-4 text-sm font-semibold text-[#11392F]">{tier.serviceName}</td>
                  <td className="px-5 py-4 capitalize">{tier.mode}</td>
                  <td className="px-5 py-4 font-bold text-[#11392F]">{formatINR(tier.demoFee)}</td>
                  <td className="px-5 py-4">{tier.turnaround}</td>
                  <td className="px-5 py-4">
                    <Badge variant={tier.active ? "green" : "slate"}>
                      {tier.active ? "Active" : "Paused"}
                    </Badge>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Button size="sm" variant="outline" onClick={() => openEdit(tier)}>
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Placeholder Fee — {editing?.serviceName}</DialogTitle>
            <DialogDescription>Updates in-memory demo state only.</DialogDescription>
          </DialogHeader>
          <form onSubmit={saveEdit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="fee-inp">Demo Fee (₹)</Label>
              <Input
                id="fee-inp"
                type="number"
                min="0"
                value={feeInput}
                onChange={(e) => setFeeInput(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="turn-inp">Turnaround Label</Label>
              <Input
                id="turn-inp"
                value={turnaroundInput}
                onChange={(e) => setTurnaroundInput(e.target.value)}
                required
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button>
              <Button type="submit">Save Demo Fee</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

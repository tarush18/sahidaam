"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectNative } from "@/components/ui/select-native";
import { formatINR } from "@/lib/format";

export function RepairVsReplaceTool() {
  const [age, setAge] = useState("5");
  const [purchasePrice, setPurchasePrice] = useState("36000");
  const [repairCost, setRepairCost] = useState("8000");
  const [replacementCost, setReplacementCost] = useState("38000");
  const [warranty, setWarranty] = useState("out_of_warranty");
  const [usage, setUsage] = useState("daily_moderate");

  const repairNum = Math.max(0, Number(repairCost) || 0);
  const replaceNum = Math.max(0, Number(replacementCost) || 0);
  const originalNum = Math.max(0, Number(purchasePrice) || 0);
  const ratioToReplacement = replaceNum > 0 ? Math.round((repairNum / replaceNum) * 100) : 0;
  const ratioToOriginal = originalNum > 0 ? Math.round((repairNum / originalNum) * 100) : 0;
  const cashDifference = Math.max(0, replaceNum - repairNum);

  return (
    <div className="space-y-8">
      <div className="flex items-start gap-2.5 rounded-2xl border border-[#e7debf] bg-[#FDF6DF] p-4 text-xs leading-relaxed text-[#11392F]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9c7212]" />
        <span>
          This calculator organizes your entered cost numbers transparently. It does <strong>not</strong> issue automatic safety, technical or repair-vs-replace verdicts.
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="sd-card p-6 sm:p-8 lg:col-span-6 space-y-4">
          <h2 className="text-lg font-bold text-[#11392F]">Enter Appliance / Product Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="rr-age">Product Age (Years)</Label>
              <Input
                id="rr-age"
                type="number"
                min="0"
                step="0.5"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rr-orig">Original Purchase Price (₹)</Label>
              <Input
                id="rr-orig"
                type="number"
                min="0"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rr-repair">Quoted Repair Cost (₹)</Label>
              <Input
                id="rr-repair"
                type="number"
                min="0"
                value={repairCost}
                onChange={(e) => setRepairCost(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rr-replace">Comparable Replacement Cost (₹)</Label>
              <Input
                id="rr-replace"
                type="number"
                min="0"
                value={replacementCost}
                onChange={(e) => setReplacementCost(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rr-warranty">Warranty Status</Label>
              <SelectNative
                id="rr-warranty"
                value={warranty}
                onChange={(e) => setWarranty(e.target.value)}
              >
                <option value="active_full">Active Standard Warranty</option>
                <option value="part_only">Partial (e.g. Compressor / Motor only)</option>
                <option value="out_of_warranty">Out of Warranty</option>
                <option value="extended">Extended Warranty / AMC</option>
              </SelectNative>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rr-usage">Usage Frequency</Label>
              <SelectNative
                id="rr-usage"
                value={usage}
                onChange={(e) => setUsage(e.target.value)}
              >
                <option value="occasional">Occasional / Seasonal</option>
                <option value="daily_moderate">Daily Moderate</option>
                <option value="daily_heavy">Daily Heavy</option>
              </SelectNative>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="sd-card p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#11392F]">Transparent Cost Comparison</h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#EAF6F0] p-4">
                <p className="text-xs font-medium text-[#465b53]">Repair vs New Price</p>
                <p className="mt-1 text-2xl font-bold text-[#11392F]">{ratioToReplacement}%</p>
              </div>
              <div className="rounded-xl bg-[#F7F1DF] p-4">
                <p className="text-xs font-medium text-[#465b53]">Additional Cost to Replace</p>
                <p className="mt-1 text-2xl font-bold text-[#11392F]">{formatINR(cashDifference)}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="font-medium text-[#11392F]">Repair Quote</span>
                  <span className="font-bold text-[#11392F]">{formatINR(repairNum)}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[#e6ede8]">
                  <div
                    className="h-full rounded-full bg-[#F3C755] transition-all"
                    style={{ width: `${Math.min(100, replaceNum ? (repairNum / Math.max(replaceNum, repairNum)) * 100 : 0)}%` }}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="font-medium text-[#11392F]">New Replacement</span>
                  <span className="font-bold text-[#11392F]">{formatINR(replaceNum)}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[#e6ede8]">
                  <div
                    className="h-full rounded-full bg-[#11392F] transition-all"
                    style={{ width: `${Math.min(100, repairNum || replaceNum ? (replaceNum / Math.max(replaceNum, repairNum)) * 100 : 0)}%` }}
                  />
                </div>
              </div>
              <p className="text-xs text-[#54665f]">
                Entered repair bill is <strong>{ratioToOriginal}%</strong> of original purchase price ({age || 0} yrs old).
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#d6e4dc] bg-white p-6 space-y-3">
            <h3 className="text-sm font-bold text-[#11392F]">
              Additional information a human advisor would review
            </h3>
            <ul className="space-y-2 text-xs leading-relaxed text-[#4b5f57]">
              {[
                "Frequency of past repairs in the last 12–18 months",
                "Whether the quoted fault is confirmed by a second diagnostic check",
                "Written warranty period offered on repaired parts and labour",
                "Energy/water efficiency gap compared with current models for your usage hours",
                "Condition of secondary components (body rust, coil health, frame integrity)",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#11392F]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Button asChild size="sm">
                <Link href="/ask?service=repair-vs-replace">
                  Request Independent Advisor Review
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

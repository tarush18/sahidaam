"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Eye, Save, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { SelectNative } from "@/components/ui/select-native";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useMockStore } from "@/hooks/use-mock-store";

function ReportEditorInner() {
  const searchParams = useSearchParams();
  const { requests, saveAdviceReport } = useMockStore();
  const initialCaseId = searchParams.get("case") ?? requests[0]?.id ?? "req-1001";
  const [caseId, setCaseId] = useState(initialCaseId);
  const existing = requests.find((r) => r.id === caseId)?.report;

  const [problemSummary, setProblemSummary] = useState(
    existing?.problemSummary ??
      "5-year-old 1.5T split AC with ₹8,000 repair estimate covering gas refill, PCB work and jet cleaning without leak-test confirmation."
  );
  const [observations, setObservations] = useState(
    existing?.importantObservations.join("\n") ??
      "No nitrogen leak test listed separately.\nNo written warranty duration for PCB repair.\nVisit charge should be clarified against final labour."
  );
  const [optionA, setOptionA] = useState("Approve lump-sum quote as-is (₹8,000) — fast but unclear warranty");
  const [optionB, setOptionB] = useState("Request itemized GST bill + leak test first — clearer accountability");
  const [unnecessary, setUnnecessary] = useState(
    existing?.potentialUnnecessaryExpenses.join("\n") ??
      "Double-counted visit charge layered over full repair labour\nRefilling gas prior to locating and sealing leak"
  );
  const [questions, setQuestions] = useState(
    existing?.recommendedQuestions.join("\n") ??
      "Can you confirm leak detection before adding gas?\nWhat written warranty covers the PCB repair?"
  );
  const [nextSteps, setNextSteps] = useState(
    existing?.nextSteps.join("\n") ??
      "Pause payment until itemized estimate is provided.\nRequest old part return and GST receipt if proceeding."
  );
  const [recommendation, setRecommendation] = useState(
    existing?.recommendationAndReasoning ??
      "Request diagnostic clarity and written warranty terms before authorising the full amount. (Demo report draft.)"
  );

  const handleSave = (status: "draft" | "published") => {
    saveAdviceReport(caseId, {
      id: `rep-${Date.now()}`,
      requestId: caseId,
      status,
      updatedAt: new Date().toISOString().slice(0, 10),
      advisorName: "Ananya Deshmukh (Demo Advisor)",
      problemSummary,
      importantObservations: observations.split("\n").map((s) => s.trim()).filter(Boolean),
      optionComparison: [
        { option: "Option A", estimatedCost: "Entered quote", pros: "Quick", cons: optionA },
        { option: "Option B", estimatedCost: "After test", pros: optionB, cons: "Extra day" },
      ],
      potentialUnnecessaryExpenses: unnecessary.split("\n").map((s) => s.trim()).filter(Boolean),
      recommendedQuestions: questions.split("\n").map((s) => s.trim()).filter(Boolean),
      nextSteps: nextSteps.split("\n").map((s) => s.trim()).filter(Boolean),
      recommendationAndReasoning: recommendation,
      disclaimer:
        "Demo Advice Report: Frontend demonstration output only. Physical diagnostics must be verified by qualified professionals.",
    });
    toast.success(
      status === "draft"
        ? "Draft saved in browser demo session."
        : "Report published inside demo session — visible in Customer Dashboard."
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#11392F]">Advice Report Editor (Demo)</h1>
          <p className="text-sm text-[#54665f]">
            Draft and preview structured human consumer advice reports.
          </p>
        </div>
        <div className="w-full sm:w-72">
          <SelectNative value={caseId} onChange={(e) => setCaseId(e.target.value)}>
            {requests.map((r) => (
              <option key={r.id} value={r.id}>
                {r.referenceCode} — {r.title}
              </option>
            ))}
          </SelectNative>
        </div>
      </div>

      <Tabs defaultValue="edit">
        <TabsList>
          <TabsTrigger value="edit">Edit Structured Report</TabsTrigger>
          <TabsTrigger value="preview">
            <Eye className="mr-1.5 h-4 w-4" />
            Live Preview
          </TabsTrigger>
        </TabsList>

        <TabsContent value="edit" className="sd-card p-6 sm:p-8 space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="r-summary">1. Problem Summary</Label>
            <Textarea id="r-summary" rows={3} value={problemSummary} onChange={(e) => setProblemSummary(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="r-obs">2. Important Observations (one per line)</Label>
            <Textarea id="r-obs" rows={3} value={observations} onChange={(e) => setObservations(e.target.value)} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="r-optA">3a. Option Comparison — Option A</Label>
              <Input id="r-optA" value={optionA} onChange={(e) => setOptionA(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="r-optB">3b. Option Comparison — Option B</Label>
              <Input id="r-optB" value={optionB} onChange={(e) => setOptionB(e.target.value)} />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="r-unn">4. Potential Unnecessary Expenses (one per line)</Label>
            <Textarea id="r-unn" rows={3} value={unnecessary} onChange={(e) => setUnnecessary(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="r-q">5. Recommended Questions (one per line)</Label>
            <Textarea id="r-q" rows={3} value={questions} onChange={(e) => setQuestions(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="r-next">6. Next Steps (one per line)</Label>
            <Textarea id="r-next" rows={3} value={nextSteps} onChange={(e) => setNextSteps(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="r-rec">7. Recommendation and Reasoning</Label>
            <Textarea id="r-rec" rows={3} value={recommendation} onChange={(e) => setRecommendation(e.target.value)} />
          </div>

          <div className="flex flex-wrap gap-3 pt-2 border-t border-[#e8efea]">
            <Button type="button" variant="outline" onClick={() => handleSave("draft")}>
              <Save className="h-4 w-4" />
              Save Draft (Demo)
            </Button>
            <Button type="button" onClick={() => handleSave("published")}>
              <Send className="h-4 w-4" />
              Publish to Customer Demo
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="preview" className="sd-card p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between border-b border-[#e4ebe6] pb-4">
            <div>
              <Badge variant="gold">Report Preview (Demo)</Badge>
              <h2 className="mt-2 text-xl font-bold text-[#11392F]">SahiDaam Independent Advice Report</h2>
            </div>
            <span className="text-xs text-[#54665f]">Advisor: Ananya Deshmukh (Demo)</span>
          </div>

          <div className="space-y-4 text-sm text-[#384c45]">
            <section>
              <h3 className="font-bold text-[#11392F]">Problem Summary</h3>
              <p className="mt-1">{problemSummary}</p>
            </section>
            <section>
              <h3 className="font-bold text-[#11392F]">Important Observations</h3>
              <ul className="mt-1 list-disc pl-5 space-y-1">
                {observations.split("\n").filter(Boolean).map((l, i) => <li key={i}>{l}</li>)}
              </ul>
            </section>
            <section className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#dce4de] bg-[#fafcf9] p-4">
                <p className="font-bold text-[#11392F]">Option A</p>
                <p className="mt-1 text-xs">{optionA}</p>
              </div>
              <div className="rounded-xl border border-[#b9decb] bg-[#EAF6F0] p-4">
                <p className="font-bold text-[#11392F]">Option B</p>
                <p className="mt-1 text-xs">{optionB}</p>
              </div>
            </section>
            <section>
              <h3 className="font-bold text-[#11392F]">Potential Unnecessary Expenses</h3>
              <ul className="mt-1 list-disc pl-5 space-y-1">
                {unnecessary.split("\n").filter(Boolean).map((l, i) => <li key={i}>{l}</li>)}
              </ul>
            </section>
            <section>
              <h3 className="font-bold text-[#11392F]">Recommended Questions</h3>
              <ul className="mt-1 list-disc pl-5 space-y-1">
                {questions.split("\n").filter(Boolean).map((l, i) => <li key={i}>{l}</li>)}
              </ul>
            </section>
            <section>
              <h3 className="font-bold text-[#11392F]">Next Steps</h3>
              <ul className="mt-1 list-disc pl-5 space-y-1">
                {nextSteps.split("\n").filter(Boolean).map((l, i) => <li key={i}>{l}</li>)}
              </ul>
            </section>
            <section className="rounded-xl bg-[#FDF6DF] border border-[#e7debf] p-4">
              <h3 className="font-bold text-[#11392F]">Recommendation & Reasoning</h3>
              <p className="mt-1">{recommendation}</p>
            </section>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function AdvisorReportEditorPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full" />}>
      <ReportEditorInner />
    </Suspense>
  );
}

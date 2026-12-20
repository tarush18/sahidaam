"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Headphones,
  MessageSquare,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { ValidatedFileUpload } from "@/components/shared/validated-file-upload";
import { mockServices } from "@/mocks/services";
import { mockCategories } from "@/mocks/categories";
import { useLocale } from "@/hooks/use-locale";
import { useMockStore } from "@/hooks/use-mock-store";
import { formatFileSize, formatINR } from "@/lib/format";
import type {
  CategorySlug,
  ConsultationMode,
  ServiceSlug,
  UserAttachmentPreview,
} from "@/types";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: 1, labelEn: "Service", labelHi: "सेवा" },
  { id: 2, labelEn: "Category", labelHi: "श्रेणी" },
  { id: 3, labelEn: "Details", labelHi: "विवरण" },
  { id: 4, labelEn: "Files", labelHi: "दस्तावेज़" },
  { id: 5, labelEn: "Mode", labelHi: "माध्यम" },
  { id: 6, labelEn: "Review", labelHi: "समीक्षा" },
  { id: 7, labelEn: "Demo Done", labelHi: "डेमो पुष्टि" },
];

export function AdvisoryWizard() {
  const searchParams = useSearchParams();
  const { locale, lt } = useLocale();
  const { addDemoRequest } = useMockStore();

  const initialService = (searchParams.get("service") as ServiceSlug) || "quotation-verification";
  const initialCategory = (searchParams.get("category") as CategorySlug) || "air-conditioners";

  const [step, setStep] = useState(1);
  const [serviceSlug, setServiceSlug] = useState<ServiceSlug>(
    mockServices.some((s) => s.slug === initialService) ? initialService : "quotation-verification"
  );
  const [categorySlug, setCategorySlug] = useState<CategorySlug>(
    mockCategories.some((c) => c.slug === initialCategory) ? initialCategory : "air-conditioners"
  );

  const [details, setDetails] = useState({
    brand: "",
    model: "",
    productName: "",
    budget: "",
    productAge: "",
    repairQuotation: "",
    purchasePrice: "",
    city: "",
    productLink: "",
    problemDescription: "",
  });

  const [attachments, setAttachments] = useState<UserAttachmentPreview[]>([]);
  const [mode, setMode] = useState<ConsultationMode>("audio");
  const [stepError, setStepError] = useState("");
  const [demoRefCode, setDemoRefCode] = useState("");

  const selectedService = useMemo(
    () => mockServices.find((s) => s.slug === serviceSlug) ?? mockServices[0],
    [serviceSlug]
  );
  const selectedCategory = useMemo(
    () => mockCategories.find((c) => c.slug === categorySlug) ?? mockCategories[0],
    [categorySlug]
  );

  const isRepairService =
    serviceSlug === "quotation-verification" ||
    serviceSlug === "repair-vs-replace" ||
    serviceSlug === "warranty-guidance";
  const isBuyingService =
    serviceSlug === "buying-advice" ||
    serviceSlug === "product-comparison" ||
    serviceSlug === "fair-price-guidance" ||
    serviceSlug === "second-hand-guidance";

  const removeAttachment = (id: string) => {
    setAttachments((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((a) => a.id !== id);
    });
  };

  const validateAndNext = () => {
    setStepError("");
    if (step === 3) {
      if (!details.city.trim()) {
        setStepError(locale === "hi" ? "कृपया अपना शहर लिखें।" : "Please enter your city.");
        return;
      }
      if (details.problemDescription.trim().length < 12) {
        setStepError(
          locale === "hi"
            ? "कृपया अपनी समस्या या प्रश्न का कम से कम संक्षिप्त विवरण (12+ अक्षर) लिखें।"
            : "Please describe your question or situation (at least 12 characters)."
        );
        return;
      }
    }
    setStep((prev) => Math.min(7, prev + 1));
  };

  const handleDemoSubmit = () => {
    const ref = `SD-DEMO-${Math.floor(1100 + Math.random() * 8800)}`;
    setDemoRefCode(ref);
    addDemoRequest({
      id: `req-${Date.now()}`,
      referenceCode: ref,
      customerId: "cust-101",
      customerName: "Aarav Sharma (Demo)",
      customerCity: details.city || "Jaipur",
      serviceSlug,
      categorySlug,
      title:
        details.productName ||
        `${selectedCategory.title.en} — ${selectedService.title.en}`,
      brand: details.brand || undefined,
      model: details.model || undefined,
      productName: details.productName || undefined,
      budget: details.budget ? Number(details.budget) : undefined,
      productAge: details.productAge || undefined,
      repairQuotationAmount: details.repairQuotation ? Number(details.repairQuotation) : undefined,
      purchasePrice: details.purchasePrice ? Number(details.purchasePrice) : undefined,
      problemDescription: details.problemDescription,
      productLink: details.productLink || undefined,
      consultationMode: mode,
      status: "submitted",
      createdAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
      priority: "standard",
      documents: attachments.map((a) => ({
        id: a.id,
        name: a.name,
        type: a.type.startsWith("image/") ? "image" : "pdf",
        sizeLabel: formatFileSize(a.size),
        uploadedAt: new Date().toISOString().slice(0, 10),
        note: "Supporting document",
      })),
      messages: [],
      timeline: [
        {
          step: "Request created",
          date: new Date().toISOString().slice(0, 10),
          completed: true,
        },
        { step: "Advisor assignment", date: "Pending", completed: false },
      ],
      isDemoData: true,
    });
    setStep(7);
    toast.success("Request details saved successfully.");
  };

  return (
    <div className="space-y-8">
      {/* Progress Bar */}
      <div className="overflow-x-auto pb-2">
        <ol className="flex min-w-[560px] items-center justify-between gap-2">
          {STEPS.map((s) => {
            const active = s.id === step;
            const completed = s.id < step;
            return (
              <li key={s.id} className="flex flex-1 items-center gap-2">
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors",
                    completed
                      ? "bg-[#11392F] text-[#F3C755]"
                      : active
                      ? "bg-[#F3C755] text-[#11392F] ring-4 ring-[#F3C755]/30"
                      : "bg-[#e7ede9] text-[#5c6e67]"
                  )}
                >
                  {completed ? <CheckCircle2 className="h-4 w-4" /> : s.id}
                </div>
                <span
                  className={cn(
                    "text-xs font-semibold whitespace-nowrap",
                    active || completed ? "text-[#11392F]" : "text-[#6d8079]"
                  )}
                >
                  {locale === "hi" ? s.labelHi : s.labelEn}
                </span>
                {s.id < 7 ? (
                  <div
                    className={cn(
                      "h-0.5 flex-1 rounded-full",
                      completed ? "bg-[#11392F]" : "bg-[#dce4de]"
                    )}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Main Step Card */}
      <div className="sd-card p-6 sm:p-8 space-y-6">
        {step === 1 ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#11392F]">
                {locale === "hi" ? "चरण 1: सलाह सेवा चुनें" : "Step 1: Select Advisory Service"}
              </h2>
              <p className="mt-1 text-sm text-[#54665f]">
                {locale === "hi"
                  ? "आप किस तरह के निर्णय में स्वतंत्र मदद चाहते हैं?"
                  : "Pick the advisory format that best matches your current spending decision."}
              </p>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {mockServices.map((srv) => {
                const selected = srv.slug === serviceSlug;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setServiceSlug(srv.slug)}
                    className={cn(
                      "flex flex-col items-start gap-2.5 rounded-2xl border p-4 text-left transition-all cursor-pointer",
                      selected
                        ? "border-[#11392F] bg-[#EAF6F0] ring-2 ring-[#11392F]/15"
                        : "border-[#dce5df] bg-white hover:border-[#adc6b8]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl",
                        selected ? "bg-[#11392F] text-[#F3C755]" : "bg-[#F7F1DF] text-[#11392F]"
                      )}
                    >
                      <DynamicIcon name={srv.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-bold text-[#11392F]">{lt(srv.title)}</span>
                    <span className="text-xs leading-relaxed text-[#54665f]">
                      {lt(srv.shortDescription)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#11392F]">
                {locale === "hi" ? "चरण 2: उत्पाद श्रेणी चुनें" : "Step 2: Select Product Category"}
              </h2>
              <p className="mt-1 text-sm text-[#54665f]">
                {locale === "hi"
                  ? "संबंधित उत्पाद या सर्विस श्रेणी चुनें।"
                  : "Choose the category closest to your purchase or repair quotation."}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {mockCategories.map((cat) => {
                const selected = cat.slug === categorySlug;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategorySlug(cat.slug)}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer",
                      selected
                        ? "border-[#11392F] bg-[#EAF6F0] ring-2 ring-[#11392F]/15"
                        : "border-[#dce5df] bg-white hover:border-[#adc6b8]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                        selected ? "bg-[#11392F] text-[#F3C755]" : "bg-[#EAF6F0] text-[#11392F]"
                      )}
                    >
                      <DynamicIcon name={cat.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold text-[#11392F]">{lt(cat.title)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#11392F]">
                {locale === "hi" ? "चरण 3: उत्पाद या सेवा का विवरण" : "Step 3: Enter Product or Service Details"}
              </h2>
              <p className="mt-1 text-sm text-[#54665f]">
                Showing relevant fields for <strong>{lt(selectedService.title)}</strong> ·{" "}
                <strong>{lt(selectedCategory.title)}</strong>
              </p>
            </div>

            {stepError ? (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                {stepError}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="f-brand">Brand</Label>
                <Input
                  id="f-brand"
                  value={details.brand}
                  onChange={(e) => setDetails({ ...details, brand: e.target.value })}
                  placeholder="e.g. LG, Samsung, Honda"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="f-model">Model / Variant</Label>
                <Input
                  id="f-model"
                  value={details.model}
                  onChange={(e) => setDetails({ ...details, model: e.target.value })}
                  placeholder="e.g. 1.5T Dual Inverter"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="f-name">Product / Service Title</Label>
                <Input
                  id="f-name"
                  value={details.productName}
                  onChange={(e) => setDetails({ ...details, productName: e.target.value })}
                  placeholder="Short summary title"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="f-city">City *</Label>
                <Input
                  id="f-city"
                  value={details.city}
                  onChange={(e) => setDetails({ ...details, city: e.target.value })}
                  placeholder="e.g. Jaipur, Pune, Bengaluru"
                />
              </div>

              {isBuyingService ? (
                <div className="space-y-1.5">
                  <Label htmlFor="f-budget">Budget (₹)</Label>
                  <Input
                    id="f-budget"
                    type="number"
                    min="0"
                    value={details.budget}
                    onChange={(e) => setDetails({ ...details, budget: e.target.value })}
                    placeholder="e.g. 25000"
                  />
                </div>
              ) : null}

              {isRepairService ? (
                <>
                  <div className="space-y-1.5">
                    <Label htmlFor="f-age">Product Age</Label>
                    <Input
                      id="f-age"
                      value={details.productAge}
                      onChange={(e) => setDetails({ ...details, productAge: e.target.value })}
                      placeholder="e.g. 5 years"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="f-quote">Repair Quotation Amount (₹)</Label>
                    <Input
                      id="f-quote"
                      type="number"
                      min="0"
                      value={details.repairQuotation}
                      onChange={(e) => setDetails({ ...details, repairQuotation: e.target.value })}
                      placeholder="e.g. 8000"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="f-price">Original Purchase Price (₹)</Label>
                    <Input
                      id="f-price"
                      type="number"
                      min="0"
                      value={details.purchasePrice}
                      onChange={(e) => setDetails({ ...details, purchasePrice: e.target.value })}
                      placeholder="e.g. 36000"
                    />
                  </div>
                </>
              ) : null}

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="f-link">Product / Listing Link (Optional)</Label>
                <Input
                  id="f-link"
                  type="url"
                  value={details.productLink}
                  onChange={(e) => setDetails({ ...details, productLink: e.target.value })}
                  placeholder="https://..."
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="f-desc">Problem Description / Question *</Label>
                <Textarea
                  id="f-desc"
                  rows={4}
                  value={details.problemDescription}
                  onChange={(e) => setDetails({ ...details, problemDescription: e.target.value })}
                  placeholder="Explain what the showroom or technician told you, and what feels unclear..."
                />
              </div>
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#11392F]">
                {locale === "hi" ? "चरण 4: सहायक दस्तावेज़ जोड़ें" : "Step 4: Add Supporting Attachments"}
              </h2>
              <p className="mt-1 text-sm text-[#54665f]">
                Select photos, screenshots or PDF bills. Files stay strictly in browser memory and are never uploaded to any external server.
              </p>
            </div>

            <ValidatedFileUpload
              attachments={attachments}
              onAdd={(files) => setAttachments((prev) => [...prev, ...files])}
              onRemove={removeAttachment}
            />
          </div>
        ) : null}

        {step === 5 ? (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-[#11392F]">
                {locale === "hi" ? "चरण 5: परामर्श का माध्यम चुनें" : "Step 5: Preferred Consultation Mode"}
              </h2>
              <p className="mt-1 text-sm text-[#54665f]">
                Pick how you would prefer to receive guidance.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {(
                [
                  {
                    id: "chat",
                    title: "Chat",
                    icon: MessageSquare,
                    desc: "Written review with structured notes, checklists and follow-up messages.",
                  },
                  {
                    id: "audio",
                    title: "Audio Call",
                    icon: Headphones,
                    desc: "Focused voice walkthrough of your quotation or buying choices plus summary.",
                  },
                  {
                    id: "video",
                    title: "Video Call",
                    icon: Video,
                    desc: "Screen-share quotes, product comparisons or documents interactively.",
                  },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = mode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={cn(
                      "flex flex-col items-start gap-3 rounded-2xl border p-6 text-left transition-all cursor-pointer",
                      active
                        ? "border-[#11392F] bg-[#EAF6F0] ring-2 ring-[#11392F]/15"
                        : "border-[#dce5df] bg-white hover:border-[#adc6b8]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl",
                        active ? "bg-[#11392F] text-[#F3C755]" : "bg-[#F7F1DF] text-[#11392F]"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-base font-bold text-[#11392F]">{item.title}</span>
                    <span className="text-sm leading-relaxed text-[#54665f]">{item.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {step === 6 ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-[#11392F]">
                {locale === "hi" ? "चरण 6: जानकारी की समीक्षा करें" : "Step 6: Review Your Information"}
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 rounded-2xl bg-[#f6faf7] p-5 border border-[#dce6e0] text-sm">
              <div>
                <p className="text-xs font-semibold text-[#5e726b]">Service</p>
                <p className="font-semibold text-[#11392F]">{lt(selectedService.title)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#5e726b]">Category</p>
                <p className="font-semibold text-[#11392F]">{lt(selectedCategory.title)}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#5e726b]">Consultation Mode</p>
                <p className="font-semibold text-[#11392F] capitalize">{mode}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#5e726b]">City</p>
                <p className="font-semibold text-[#11392F]">{details.city || "—"}</p>
              </div>
              {details.brand || details.model ? (
                <div>
                  <p className="text-xs font-semibold text-[#5e726b]">Brand / Model</p>
                  <p className="font-semibold text-[#11392F]">
                    {[details.brand, details.model].filter(Boolean).join(" ")}
                  </p>
                </div>
              ) : null}
              {details.repairQuotation ? (
                <div>
                  <p className="text-xs font-semibold text-[#5e726b]">Repair Quote</p>
                  <p className="font-semibold text-[#11392F]">
                    {formatINR(Number(details.repairQuotation))}
                  </p>
                </div>
              ) : null}
              {details.budget ? (
                <div>
                  <p className="text-xs font-semibold text-[#5e726b]">Budget</p>
                  <p className="font-semibold text-[#11392F]">{formatINR(Number(details.budget))}</p>
                </div>
              ) : null}
              <div>
                <p className="text-xs font-semibold text-[#5e726b]">Attachments</p>
                <p className="font-semibold text-[#11392F]">{attachments.length} file(s)</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold text-[#5e726b]">Description</p>
                <p className="mt-1 text-[#2f453d] leading-relaxed">{details.problemDescription}</p>
              </div>
            </div>
          </div>
        ) : null}

        {step === 7 ? (
          <div className="rounded-2xl border border-[#b7dec9] bg-[#EAF6F0] p-8 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#11392F]" />
            <h2 className="text-2xl font-bold text-[#11392F]">
              Request Created ({demoRefCode})
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#3e524b]">
              Your request details are now available in the Customer Dashboard.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button
                variant="outline"
                onClick={() => {
                  setStep(1);
                  setDetails({
                    brand: "",
                    model: "",
                    productName: "",
                    budget: "",
                    productAge: "",
                    repairQuotation: "",
                    purchasePrice: "",
                    city: "",
                    productLink: "",
                    problemDescription: "",
                  });
                  setAttachments([]);
                }}
              >
                Start Another Request
              </Button>
            </div>
          </div>
        ) : null}

        {/* Footer Buttons */}
        {step < 7 ? (
          <div className="flex items-center justify-between gap-4 border-t border-[#e8efea] pt-5">
            <Button
              type="button"
              variant="outline"
              disabled={step === 1}
              onClick={() => {
                setStepError("");
                setStep((p) => Math.max(1, p - 1));
              }}
            >
              <ArrowLeft className="h-4 w-4" />
              {locale === "hi" ? "पिछला" : "Previous"}
            </Button>

            {step < 6 ? (
              <Button type="button" onClick={validateAndNext}>
                {locale === "hi" ? "अगला कदम" : "Next Step"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="button" variant="gold" onClick={handleDemoSubmit}>
                Confirm Request
                <CheckCircle2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headphones,
  HelpCircle,
  Info,
  MessageSquare,
  Plus,
  Trash2,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { IndiaLocationSelect } from "@/components/shared/india-location-select";
import { ValidatedFileUpload } from "@/components/shared/validated-file-upload";
import { WhatsAppIcon } from "@/components/shared/whatsapp-float";
import { getWhatsAppUrl } from "@/lib/whatsapp";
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
import {
  categoryDocumentHints,
  categoryPlaceholders,
  comparisonCardHints,
  getStep3Fields,
  servicesRequiringAttachment,
  servicesWithAttachmentStep,
  type AdvisoryField,
} from "@/features/advisory/advisory-form-config";

const STEPS = [
  { id: 1, labelEn: "Service", labelHi: "सेवा" },
  { id: 2, labelEn: "Category", labelHi: "श्रेणी" },
  { id: 3, labelEn: "Details", labelHi: "विवरण" },
  { id: 4, labelEn: "Documents", labelHi: "दस्तावेज़" },
  { id: 5, labelEn: "Consultation", labelHi: "परामर्श" },
  { id: 6, labelEn: "Review", labelHi: "समीक्षा" },
];

export function AdvisoryWizard() {
  const searchParams = useSearchParams();
  const { locale, lt } = useLocale();
  const { addDemoRequest } = useMockStore();

  const requestedService = searchParams.get("service");
  const requestedCategory = searchParams.get("category");
  const initialService = mockServices.find((item) => item.slug === requestedService)?.slug ?? "";
  const initialCategory = mockCategories.find((item) => item.slug === requestedCategory)?.slug ?? "";

  const [step, setStep] = useState(1);
  const [serviceSlug, setServiceSlug] = useState<ServiceSlug | "">(initialService);
  const [categorySlug, setCategorySlug] = useState<CategorySlug | "">(initialCategory);
  const [categoryGroup, setCategoryGroup] = useState<
    "all" | "electronics" | "appliances" | "vehicles" | "home"
  >("all");

  const [details, setDetails] = useState({
    brand: "",
    model: "",
    productName: "",
    city: "",
    productLink: "",
    problemDescription: "",
  });
  const [contact, setContact] = useState({
    fullName: "",
    phone: "",
    email: "",
    preferredChannel: "whatsapp" as "whatsapp" | "phone" | "email",
  });
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const [attachments, setAttachments] = useState<UserAttachmentPreview[]>([]);
  const [mode, setMode] = useState<ConsultationMode | "">("");
  const [stepError, setStepError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [demoRefCode, setDemoRefCode] = useState("");
  const [step3GuideOpen, setStep3GuideOpen] = useState(false);
  const [hasSeenStep3Guide, setHasSeenStep3Guide] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [compareItems, setCompareItems] = useState([
    { id: "cmp-1", name: "", price: "", specs: "" },
    { id: "cmp-2", name: "", price: "", specs: "" },
  ]);

  const selectedService = useMemo(
    () => mockServices.find((s) => s.slug === serviceSlug),
    [serviceSlug]
  );
  const selectedCategory = useMemo(
    () => mockCategories.find((c) => c.slug === categorySlug),
    [categorySlug]
  );

  const { primaryFields, optionalFields } = useMemo(
    () => getStep3Fields(serviceSlug, categorySlug),
    [serviceSlug, categorySlug]
  );
  const currentFields = useMemo(
    () => [...primaryFields, ...optionalFields],
    [primaryFields, optionalFields]
  );
  const currentPlaceholders = categorySlug
    ? categoryPlaceholders[categorySlug]
    : categoryPlaceholders["other-products"];
  const currentCompareHints = categorySlug
    ? comparisonCardHints[categorySlug]
    : comparisonCardHints["other-products"];
  const isComparisonService = serviceSlug === "product-comparison";
  const filledCompareItems = compareItems.filter((item) => item.name.trim().length > 0);
  const comparePrices = filledCompareItems
    .map((item) => Number(item.price))
    .filter((n) => Number.isFinite(n) && n > 0);
  const comparePriceGap =
    comparePrices.length >= 2 ? Math.max(...comparePrices) - Math.min(...comparePrices) : null;
  const isBuyingLike =
    serviceSlug === "buying-advice" ||
    serviceSlug === "product-comparison" ||
    serviceSlug === "fair-price-guidance";

  const updateCompareItem = (
    id: string,
    field: "name" | "price" | "specs",
    value: string
  ) => {
    setCompareItems((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, [field]: value } : item));
      const formatted = next
        .filter((item) => item.name.trim())
        .map((item, idx) => {
          const priceStr = item.price ? ` (${formatINR(Number(item.price))})` : "";
          const specStr = item.specs.trim() ? ` — ${item.specs.trim()}` : "";
          return `Option ${idx + 1}: ${item.name.trim()}${priceStr}${specStr}`;
        })
        .join("\n");
      setAnswers((prevAns) => ({ ...prevAns, comparisonOptions: formatted }));
      return next;
    });
  };

  const addCompareItem = () => {
    if (compareItems.length >= 4) return;
    setCompareItems((prev) => [
      ...prev,
      { id: `cmp-${Date.now()}`, name: "", price: "", specs: "" },
    ]);
  };

  const removeCompareItem = (id: string) => {
    if (compareItems.length <= 2) return;
    setCompareItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      const formatted = next
        .filter((item) => item.name.trim())
        .map((item, idx) => {
          const priceStr = item.price ? ` (${formatINR(Number(item.price))})` : "";
          const specStr = item.specs.trim() ? ` — ${item.specs.trim()}` : "";
          return `Option ${idx + 1}: ${item.name.trim()}${priceStr}${specStr}`;
        })
        .join("\n");
      setAnswers((prevAns) => ({ ...prevAns, comparisonOptions: formatted }));
      return next;
    });
  };
  const hasAttachmentStep = serviceSlug ? servicesWithAttachmentStep.includes(serviceSlug) : false;
  const requiresAttachment = serviceSlug ? servicesRequiringAttachment.includes(serviceSlug) : false;
  const hasConsultationStep = serviceSlug === "expert-consultation";
  const flowSteps = STEPS.filter(
    (item) => (item.id !== 4 || hasAttachmentStep) && (item.id !== 5 || hasConsultationStep)
  );
  const filteredCategories =
    categoryGroup === "all"
      ? mockCategories
      : mockCategories.filter((category) => category.group === categoryGroup);

  const removeAttachment = (id: string) => {
    setAttachments((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((a) => a.id !== id);
    });
  };

  const getNextStep = () => {
    const currentIndex = flowSteps.findIndex((item) => item.id === step);
    return flowSteps[currentIndex + 1]?.id ?? 6;
  };

  const getPreviousStep = () => {
    const currentIndex = flowSteps.findIndex((item) => item.id === step);
    return flowSteps[Math.max(0, currentIndex - 1)]?.id ?? 1;
  };

  const requiredFieldsComplete = currentFields
    .filter((field) => field.required)
    .every((field) =>
      field.key === "comparisonOptions" && isComparisonService
        ? filledCompareItems.length >= 2
        : Boolean(answers[field.key]?.trim())
    );

  const phoneRequired =
    contact.preferredChannel === "whatsapp" || contact.preferredChannel === "phone";
  const emailRequired = contact.preferredChannel === "email";
  const phoneFilled = contact.phone.trim().length > 0;
  const emailFilled = contact.email.trim().length > 0;
  const phoneValid = phoneRequired
    ? /^[6-9]\d{9}$/.test(contact.phone.trim())
    : !phoneFilled || /^[6-9]\d{9}$/.test(contact.phone.trim());
  const emailValid = emailRequired
    ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())
    : !emailFilled || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim());
  const contactComplete =
    contact.fullName.trim().length >= 2 && phoneValid && emailValid;

  const canContinue =
    (step === 1 && Boolean(serviceSlug)) ||
    (step === 2 && Boolean(categorySlug)) ||
    (step === 3 &&
      Boolean(details.city.trim()) &&
      details.problemDescription.trim().length >= 12 &&
      requiredFieldsComplete) ||
    (step === 4 && (!requiresAttachment || attachments.length > 0)) ||
    (step === 5 && Boolean(mode));

  const markTouched = (key: string) => {
    setTouched((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const clearFieldError = (key: string) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validateAndNext = () => {
    setStepError("");
    setFieldErrors({});
    if (step === 1 && !serviceSlug) {
      setStepError(
        locale === "hi"
          ? "आगे बढ़ने के लिए कृपया एक सेवा चुनें।"
          : "Please select an advisory service to continue."
      );
      return;
    }
    if (step === 2 && !categorySlug) {
      setStepError(
        locale === "hi"
          ? "आगे बढ़ने के लिए कृपया एक उत्पाद श्रेणी चुनें।"
          : "Please select a product or service category to continue."
      );
      return;
    }
    if (step === 3) {
      const nextErrors: Record<string, string> = {};
      let firstInvalidId: string | null = null;

      if (!details.city.trim()) {
        nextErrors.city =
          locale === "hi" ? "कृपया अपना शहर लिखें।" : "Please enter your city.";
        firstInvalidId = firstInvalidId ?? "ask-state";
      }

      for (const field of primaryFields) {
        if (isComparisonService && field.key === "comparisonOptions") continue;
        if (field.required && !answers[field.key]?.trim()) {
          nextErrors[field.key] =
            locale === "hi"
              ? `कृपया “${field.label}” भरें।`
              : `Please fill in “${field.label}”.`;
          firstInvalidId = firstInvalidId ?? `f-${field.key}`;
        }
      }

      if (isComparisonService && filledCompareItems.length < 2) {
        compareItems.slice(0, 2).forEach((item, idx) => {
          if (!item.name.trim()) {
            nextErrors[`cmp-${item.id}`] =
              locale === "hi"
                ? `विकल्प ${idx + 1} का नाम ज़रूरी है।`
                : `Option ${idx + 1} model name is required.`;
            firstInvalidId = firstInvalidId ?? `cmp-name-${item.id}`;
          }
        });
      }

      const descLen = details.problemDescription.trim().length;
      if (descLen < 12) {
        nextErrors.problemDescription =
          locale === "hi"
            ? `कम से कम 12 अक्षर लिखें (अभी ${descLen}/12)।`
            : `Please write at least 12 characters (${descLen}/12 so far).`;
        firstInvalidId = firstInvalidId ?? "f-desc";
      }

      if (Object.keys(nextErrors).length > 0) {
        setFieldErrors(nextErrors);
        setStepError(
          locale === "hi"
            ? "लाल बॉर्डर वाली ज़रूरी जानकारी पूरी करें ताकि आप आगे बढ़ सकें।"
            : "Please complete the highlighted required field(s) to continue."
        );
        if (firstInvalidId) {
          requestAnimationFrame(() => {
            const el = document.getElementById(firstInvalidId!);
            el?.scrollIntoView({ behavior: "smooth", block: "center" });
            el?.focus();
          });
        }
        return;
      }
    }
    if (step === 4 && requiresAttachment && attachments.length === 0) {
      setStepError(
        locale === "hi"
          ? "आगे बढ़ने से पहले कोटेशन की फ़ोटो या PDF जोड़ें।"
          : "Please attach the quotation photo or PDF before continuing."
      );
      return;
    }
    if (step === 5 && !mode) {
      setStepError(
        locale === "hi"
          ? "कृपया परामर्श का माध्यम (Chat, Audio या Video) चुनें।"
          : "Please select a consultation mode."
      );
      return;
    }
    const nextStep = getNextStep();
    setStep(nextStep);
    if (nextStep === 3 && !hasSeenStep3Guide) {
      setStep3GuideOpen(true);
      setHasSeenStep3Guide(true);
    }
  };

  const handleDemoSubmit = () => {
    if (!serviceSlug || !categorySlug || !selectedService || !selectedCategory) return;
    if (!contactComplete) {
      setTouched((prev) => ({
        ...prev,
        contactName: true,
        contactPhone: true,
        contactEmail: true,
      }));
      setStepError(
        emailRequired
          ? locale === "hi"
            ? "कृपया अपना नाम और सही ईमेल पता भरें ताकि हम आपको ईमेल कर सकें।"
            : "Please enter your name and a valid email address so we can reply by email."
          : locale === "hi"
            ? "कृपया अपना नाम और सही 10 अंकों का WhatsApp / मोबाइल नंबर भरें।"
            : "Please enter your name and a valid 10-digit WhatsApp / mobile number so we can reach you."
      );
      return;
    }
    const ref = `SD-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const contactSummary = [
      `Contact Name: ${contact.fullName.trim()}`,
      contact.phone.trim() ? `WhatsApp / Mobile: +91 ${contact.phone.trim()}` : "",
      contact.email.trim() ? `Email: ${contact.email.trim()}` : "",
      `Preferred Reply Channel: ${contact.preferredChannel}`,
    ]
      .filter(Boolean)
      .join("\n");
    const structuredAnswers = currentFields
      .filter((field) => answers[field.key]?.trim())
      .map((field) => `${field.label}: ${answers[field.key].trim()}`)
      .join("\n");
    setDemoRefCode(ref);
    addDemoRequest({
      id: `req-${crypto.randomUUID()}`,
      referenceCode: ref,
      customerId: "cust-101",
      customerName: contact.fullName.trim(),
      customerCity: details.city,
      serviceSlug,
      categorySlug,
      title:
        details.productName ||
        `${selectedCategory.title.en} — ${selectedService.title.en}`,
      brand: details.brand || undefined,
      model: details.model || undefined,
      productName: details.productName || undefined,
      budget: answers.budget ? Number(answers.budget) : undefined,
      productAge: answers.productAge || answers.itemAge || undefined,
      repairQuotationAmount: answers.repairQuote
        ? Number(answers.repairQuote)
        : answers.quoteAmount
          ? Number(answers.quoteAmount)
          : undefined,
      purchasePrice: answers.purchasePrice ? Number(answers.purchasePrice) : undefined,
      problemDescription: [details.problemDescription, structuredAnswers, contactSummary]
        .filter(Boolean)
        .join("\n\n"),
      productLink: details.productLink || undefined,
      consultationMode: mode || "chat",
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
    toast.success("Request details prepared successfully.");
  };

  return (
    <div className="space-y-8 pb-28">
      {/* Progress Bar */}
      {step < 7 ? <div className="overflow-x-auto pb-2">
        <ol className="flex min-w-[560px] items-center justify-between gap-2">
          {flowSteps.map((s, index) => {
            const active = s.id === step;
            const currentIndex = flowSteps.findIndex((item) => item.id === step);
            const completed = currentIndex >= 0 && index < currentIndex;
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
                  {completed ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                </div>
                <span
                  className={cn(
                    "text-xs font-semibold whitespace-nowrap",
                    active || completed ? "text-[#11392F]" : "text-[#6d8079]"
                  )}
                >
                  {locale === "hi" ? s.labelHi : s.labelEn}
                </span>
                {index < flowSteps.length - 1 ? (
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
      </div> : null}

      {/* Main Step Card */}
      <div className="sd-card p-6 sm:p-8 space-y-6">
        {stepError ? (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {stepError}
          </div>
        ) : null}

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
                    aria-pressed={selected}
                    onClick={() => {
                      setServiceSlug(srv.slug);
                      setAnswers({});
                      setMode("");
                      setStepError("");
                    }}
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
            <div className="flex flex-wrap gap-2" aria-label="Filter categories">
              {(
                [
                  ["all", "All"],
                  ["electronics", "Electronics"],
                  ["appliances", "Appliances"],
                  ["vehicles", "Vehicles"],
                  ["home", "Home & Services"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={categoryGroup === id}
                  onClick={() => setCategoryGroup(id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                    categoryGroup === id
                      ? "border-[#11392F] bg-[#11392F] text-white"
                      : "border-[#d6e1da] bg-white text-[#40554d] hover:border-[#8eaa9d]"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredCategories.map((cat) => {
                const selected = cat.slug === categorySlug;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setCategorySlug(cat.slug);
                      setAnswers({});
                      setStepError("");
                    }}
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
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#11392F]">
                  {locale === "hi" ? "चरण 3: उत्पाद या सेवा का विवरण" : "Step 3: Enter Product or Service Details"}
                </h2>
                <p className="mt-1 text-sm text-[#54665f]">
                  Showing relevant fields for <strong>{selectedService ? lt(selectedService.title) : ""}</strong> ·{" "}
                  <strong>{selectedCategory ? lt(selectedCategory.title) : ""}</strong>
                </p>
              </div>
              <Button
                type="button"
                variant="mint"
                size="sm"
                onClick={() => setStep3GuideOpen(true)}
              >
                <HelpCircle className="h-4 w-4" />
                {locale === "hi" ? "कैसे भरें? (आसान गाइड)" : "How to fill? (Quick Guide)"}
              </Button>
            </div>

            {serviceSlug === "quotation-verification" ? (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#d6e4dc] bg-[#EAF6F0] px-4 py-3 text-xs leading-relaxed text-[#11392F]">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {locale === "hi"
                    ? "पूरा बिल यहाँ टाइप करने की ज़रूरत नहीं — अगले step (Documents) पर आप सीधे कोटेशन की फ़ोटो या PDF जोड़ सकते हैं।"
                    : "No need to type every line item here — you can attach your quotation photo or PDF in the very next step."}
                </span>
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <IndiaLocationSelect
                idPrefix="ask"
                required
                value={details.city}
                showError={Boolean(fieldErrors.city)}
                cityError={fieldErrors.city}
                onChange={(formatted) => {
                  setDetails({ ...details, city: formatted });
                  clearFieldError("city");
                }}
              />

              {primaryFields
                .filter((field) => !(isComparisonService && field.key === "comparisonOptions"))
                .map((field: AdvisoryField) => {
                  const isMissing = Boolean(field.required && !answers[field.key]?.trim());
                  const err = fieldErrors[field.key];
                  const showErr = Boolean(err || (touched[field.key] && isMissing));
                  return (
                    <div
                      key={field.key}
                      className={cn("space-y-1.5", field.type === "textarea" && "sm:col-span-2")}
                    >
                      <Label htmlFor={`f-${field.key}`}>
                        {field.label}{field.required ? " *" : ""}
                      </Label>
                      {field.type === "textarea" ? (
                        <Textarea
                          id={`f-${field.key}`}
                          rows={2}
                          aria-invalid={showErr}
                          value={answers[field.key] ?? ""}
                          onBlur={() => markTouched(field.key)}
                          onChange={(event) => {
                            setAnswers((previous) => ({ ...previous, [field.key]: event.target.value }));
                            clearFieldError(field.key);
                          }}
                          placeholder={field.placeholder}
                          className={cn(
                            showErr &&
                              "border-red-400 ring-1 ring-red-100 focus-visible:outline-red-600"
                          )}
                        />
                      ) : (
                        <Input
                          id={`f-${field.key}`}
                          type={field.type ?? "text"}
                          min={field.type === "number" ? "0" : undefined}
                          aria-invalid={showErr}
                          value={answers[field.key] ?? ""}
                          onBlur={() => markTouched(field.key)}
                          onChange={(event) => {
                            setAnswers((previous) => ({ ...previous, [field.key]: event.target.value }));
                            clearFieldError(field.key);
                          }}
                          placeholder={field.placeholder}
                          className={cn(
                            showErr &&
                              "border-red-400 ring-1 ring-red-100 focus-visible:outline-red-600"
                          )}
                        />
                      )}
                      {showErr ? (
                        <p className="text-xs font-medium text-red-600">
                          {err ?? (locale === "hi" ? "यह जानकारी ज़रूरी है।" : "Required field.")}
                        </p>
                      ) : null}
                    </div>
                  );
                })}

              {isComparisonService ? (
                <div className="sm:col-span-2 space-y-3 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Label>
                        {locale === "hi"
                          ? "जिन मॉडलों की तुलना करनी है *"
                          : "Models to Compare *"}
                      </Label>
                      {comparePriceGap !== null ? (
                        <Badge variant="gold" className="text-[11px]">
                          {locale === "hi" ? "कीमत का अंतर: " : "Price gap: "}
                          {formatINR(comparePriceGap)}
                        </Badge>
                      ) : null}
                    </div>
                    {compareItems.length < 4 ? (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={addCompareItem}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {locale === "hi" ? "एक और विकल्प जोड़ें" : "Add Option"}
                      </Button>
                    ) : null}
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    {compareItems.map((item, idx) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-[#d6e4dc] bg-[#f8fbf9] p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#11392F] px-2.5 py-0.5 text-[11px] font-bold text-[#F3C755]">
                            {locale === "hi" ? `विकल्प ${idx + 1}` : `Option ${idx + 1}`}
                          </span>
                          {compareItems.length > 2 ? (
                            <button
                              type="button"
                              onClick={() => removeCompareItem(item.id)}
                              aria-label={`Remove option ${idx + 1}`}
                              className="rounded-lg p-1 text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          ) : null}
                        </div>

                        <div className="space-y-1">
                          <Label htmlFor={`cmp-name-${item.id}`} className="text-xs">
                            {locale === "hi" ? "ब्रांड / मॉडल नाम *" : "Brand / Model Name *"}
                          </Label>
                          <Input
                            id={`cmp-name-${item.id}`}
                            aria-invalid={
                              Boolean(fieldErrors[`cmp-${item.id}`]) ||
                              Boolean(touched[`cmp-${item.id}`] && idx < 2 && !item.name.trim())
                            }
                            value={item.name}
                            onBlur={() => markTouched(`cmp-${item.id}`)}
                            onChange={(e) => {
                              updateCompareItem(item.id, "name", e.target.value);
                              clearFieldError(`cmp-${item.id}`);
                            }}
                            placeholder={
                              idx === 0 ? currentCompareHints.nameA : currentCompareHints.nameB
                            }
                            className={cn(
                              "h-10 bg-white",
                              (fieldErrors[`cmp-${item.id}`] ||
                                (touched[`cmp-${item.id}`] && idx < 2 && !item.name.trim())) &&
                                "border-red-400 ring-1 ring-red-100 focus-visible:outline-red-600"
                            )}
                          />
                          {fieldErrors[`cmp-${item.id}`] ||
                          (touched[`cmp-${item.id}`] && idx < 2 && !item.name.trim()) ? (
                            <p className="text-xs font-medium text-red-600">
                              {fieldErrors[`cmp-${item.id}`] ??
                                (locale === "hi"
                                  ? `विकल्प ${idx + 1} का नाम ज़रूरी है।`
                                  : `Required — enter option ${idx + 1} model name.`)}
                            </p>
                          ) : null}
                        </div>

                        <div className="space-y-1">
                          <Label htmlFor={`cmp-price-${item.id}`} className="text-xs">
                            {locale === "hi" ? "मिली हुई कीमत (₹)" : "Quoted Price (₹)"}
                          </Label>
                          <Input
                            id={`cmp-price-${item.id}`}
                            type="number"
                            min="0"
                            value={item.price}
                            onChange={(e) => updateCompareItem(item.id, "price", e.target.value)}
                            placeholder="e.g. 54990"
                            className="h-10 bg-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <Label htmlFor={`cmp-specs-${item.id}`} className="text-xs">
                            {locale === "hi"
                              ? "खास स्पेक्स / वारंटी (वैकल्पिक)"
                              : "Key Specs / Warranty (Optional)"}
                          </Label>
                          <Input
                            id={`cmp-specs-${item.id}`}
                            value={item.specs}
                            onChange={(e) => updateCompareItem(item.id, "specs", e.target.value)}
                            placeholder={currentCompareHints.specHint}
                            className="h-10 bg-white"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="space-y-1.5 sm:col-span-2">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="f-desc">
                    {locale === "hi"
                      ? "आपका सवाल / समस्या (1–2 लाइन में) *"
                      : "Your Question / Problem (1–2 lines) *"}
                  </Label>
                  <span
                    className={cn(
                      "text-[11px] font-medium",
                      details.problemDescription.trim().length >= 12
                        ? "text-emerald-700"
                        : touched.problemDescription || fieldErrors.problemDescription
                          ? "text-red-600"
                          : "text-[#63766f]"
                    )}
                  >
                    {details.problemDescription.trim().length}/12{" "}
                    {locale === "hi" ? "अक्षर न्यूनतम" : "chars min"}
                  </span>
                </div>
                <Textarea
                  id="f-desc"
                  rows={3}
                  aria-invalid={
                    Boolean(fieldErrors.problemDescription) ||
                    Boolean(touched.problemDescription && details.problemDescription.trim().length < 12)
                  }
                  value={details.problemDescription}
                  onBlur={() => markTouched("problemDescription")}
                  onChange={(e) => {
                    setDetails({ ...details, problemDescription: e.target.value });
                    if (e.target.value.trim().length >= 12) {
                      clearFieldError("problemDescription");
                    }
                  }}
                  placeholder={
                    isBuyingLike
                      ? locale === "hi"
                        ? currentPlaceholders.buyingExampleHi
                        : currentPlaceholders.buyingExampleEn
                      : locale === "hi"
                        ? currentPlaceholders.repairExampleHi
                        : currentPlaceholders.repairExampleEn
                  }
                  className={cn(
                    (fieldErrors.problemDescription ||
                      (touched.problemDescription && details.problemDescription.trim().length < 12)) &&
                      "border-red-400 ring-1 ring-red-100 focus-visible:outline-red-600"
                  )}
                />
                {fieldErrors.problemDescription ||
                (touched.problemDescription && details.problemDescription.trim().length < 12) ? (
                  <p className="text-xs font-medium text-red-600">
                    {fieldErrors.problemDescription ??
                      (locale === "hi"
                        ? `कम से कम 12 अक्षर लिखें (अभी ${details.problemDescription.trim().length}/12)।`
                        : `Required — write at least 12 characters (${details.problemDescription.trim().length}/12 so far).`)}
                  </p>
                ) : null}
              </div>
            </div>

            {/* Collapsible Optional Section */}
            <div className="rounded-2xl border border-[#e0e8e2] bg-[#f8fbf9]">
              <button
                type="button"
                aria-expanded={showOptionalDetails}
                onClick={() => setShowOptionalDetails((prev) => !prev)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold text-[#11392F] cursor-pointer"
              >
                <span>
                  {locale === "hi"
                    ? "वैकल्पिक विवरण जोड़ें (ब्रांड, मॉडल, लिंक — ज़रूरी नहीं)"
                    : "Add optional details (Brand, Model, Link — not required)"}
                </span>
                {showOptionalDetails ? (
                  <ChevronUp className="h-4 w-4 shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0" />
                )}
              </button>

              {showOptionalDetails ? (
                <div className="grid gap-4 border-t border-[#e0e8e2] p-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="f-brand">{locale === "hi" ? "ब्रांड (वैकल्पिक)" : "Brand"}</Label>
                    <Input
                      id="f-brand"
                      value={details.brand}
                      onChange={(e) => setDetails({ ...details, brand: e.target.value })}
                      placeholder={currentPlaceholders.brand}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="f-model">{locale === "hi" ? "मॉडल / वेरिएंट (वैकल्पिक)" : "Model / Variant"}</Label>
                    <Input
                      id="f-model"
                      value={details.model}
                      onChange={(e) => setDetails({ ...details, model: e.target.value })}
                      placeholder={currentPlaceholders.model}
                    />
                  </div>
                  {optionalFields.map((field: AdvisoryField) => (
                    <div key={field.key} className="space-y-1.5">
                      <Label htmlFor={`f-${field.key}`}>{field.label}</Label>
                      <Input
                        id={`f-${field.key}`}
                        type={field.type ?? "text"}
                        min={field.type === "number" ? "0" : undefined}
                        value={answers[field.key] ?? ""}
                        onChange={(event) =>
                          setAnswers((previous) => ({
                            ...previous,
                            [field.key]: event.target.value,
                          }))
                        }
                        placeholder={field.placeholder}
                      />
                    </div>
                  ))}
                  <div className="space-y-1.5">
                    <Label htmlFor="f-link">
                      {locale === "hi" ? "प्रोडक्ट / बिल लिंक" : "Product / Listing Link"}
                    </Label>
                    <Input
                      id="f-link"
                      type="url"
                      value={details.productLink}
                      onChange={(e) => setDetails({ ...details, productLink: e.target.value })}
                      placeholder={currentPlaceholders.link}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-[#11392F]">
                    {locale === "hi"
                      ? "चरण 4: सहायक दस्तावेज़ जोड़ें"
                      : "Step 4: Add Supporting Attachments"}
                  </h2>
                  <p className="text-sm text-[#54665f]">
                    {locale === "hi"
                      ? "चयनित सेवा: "
                      : "Selected: "}
                    <strong className="text-[#11392F]">
                      {selectedService ? lt(selectedService.title) : ""}
                    </strong>
                    {" · "}
                    <strong className="text-[#11392F]">
                      {selectedCategory ? lt(selectedCategory.title) : ""}
                    </strong>
                  </p>
                </div>

                <Badge
                  variant={requiresAttachment ? "amber" : "mint"}
                  className="px-3.5 py-1.5 text-xs font-bold shrink-0"
                >
                  {requiresAttachment
                    ? locale === "hi"
                      ? "ज़रूरी · कम से कम 1 फ़ाइल अपलोड करें"
                      : "Required · At least 1 file"
                    : locale === "hi"
                      ? "वैकल्पिक · आप छोड़ भी सकते हैं"
                      : "Optional · You can skip"}
                </Badge>
              </div>

              {selectedCategory ? (
                <div className="flex items-center gap-3 rounded-xl border border-[#dce6e0] bg-[#fcfaf4] px-4 py-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#11392F] text-[#F3C755]">
                    <DynamicIcon name={selectedCategory.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1 text-xs leading-relaxed">
                    <p className="font-bold text-[#11392F]">
                      {lt(selectedCategory.title)} —{" "}
                      {requiresAttachment
                        ? locale === "hi"
                          ? "इस सेवा के लिए कोटेशन/बिल अपलोड करना ज़रूरी है"
                          : "Quotation/bill attachment is required for this request"
                        : locale === "hi"
                          ? "इस श्रेणी में दस्तावेज़ वैकल्पिक हैं — नहीं हों तो सीधे Next दबाएँ"
                          : "Documents are optional here — click Next directly if you don't have one"}
                    </p>
                    {categorySlug ? (
                      <p className="text-[#4f635b] mt-0.5">
                        {locale === "hi"
                          ? categoryDocumentHints[categorySlug].hi
                          : categoryDocumentHints[categorySlug].en}
                      </p>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>

            {selectedCategory?.typicalDocuments.length ? (
              <div className="rounded-xl border border-[#dce6e0] bg-[#f6faf7] p-4">
                <p className="text-sm font-semibold text-[#11392F]">Useful for {lt(selectedCategory.title)}:</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#52665e]">
                  {selectedCategory.typicalDocuments.map((document, index) => (
                    <li key={index}>{lt(document)}</li>
                  ))}
                </ul>
              </div>
            ) : null}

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
          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#11392F]">
                {locale === "hi"
                  ? "संपर्क विवरण और समीक्षा"
                  : "Your Contact Details & Review"}
              </h2>
              <p className="text-sm text-[#54665f]">
                {locale === "hi"
                  ? "सलाह भेजने के लिए कृपया अपना नाम और WhatsApp / मोबाइल नंबर दें।"
                  : "Tell us where to send your independent advice — WhatsApp is fastest."}
              </p>
            </div>

            {/* Contact Details Card */}
            <div className="rounded-2xl border border-[#cde0d5] bg-[#EAF6F0]/60 p-5 sm:p-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="c-name">
                    {locale === "hi" ? "आपका पूरा नाम *" : "Full Name *"}
                  </Label>
                  <Input
                    id="c-name"
                    value={contact.fullName}
                    onBlur={() => markTouched("contactName")}
                    onChange={(e) => {
                      setContact({ ...contact, fullName: e.target.value });
                      setStepError("");
                    }}
                    placeholder={locale === "hi" ? "जैसे: राहुल वर्मा" : "e.g. Rahul Verma"}
                    className={cn(
                      "bg-white",
                      touched.contactName &&
                        contact.fullName.trim().length < 2 &&
                        "border-red-400 ring-1 ring-red-100 focus-visible:outline-red-600"
                    )}
                  />
                  {touched.contactName && contact.fullName.trim().length < 2 ? (
                    <p className="text-xs font-medium text-red-600">
                      {locale === "hi"
                        ? "कृपया अपना पूरा नाम लिखें।"
                        : "Please enter your name."}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label>
                    {locale === "hi"
                      ? "हम आपसे कहाँ संपर्क करें?"
                      : "Preferred Way to Reply"}
                  </Label>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "whatsapp", label: "WhatsApp" },
                        { id: "phone", label: "Call" },
                        { id: "email", label: "Email" },
                      ] as const
                    ).map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          setContact({ ...contact, preferredChannel: ch.id });
                          setStepError("");
                        }}
                        className={cn(
                          "h-11 rounded-xl border text-xs font-semibold transition-colors cursor-pointer",
                          contact.preferredChannel === ch.id
                            ? "border-[#11392F] bg-[#11392F] text-[#F3C755]"
                            : "border-[#cfd9d3] bg-white text-[#11392F] hover:bg-[#EAF6F0]"
                        )}
                      >
                        {ch.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="c-phone">
                    {locale === "hi"
                      ? phoneRequired
                        ? "WhatsApp / मोबाइल नंबर *"
                        : "WhatsApp / मोबाइल नंबर (वैकल्पिक)"
                      : phoneRequired
                        ? "WhatsApp / Mobile Number *"
                        : "WhatsApp / Mobile Number (Optional)"}
                  </Label>
                  <div className="flex">
                    <span className="inline-flex h-11 items-center rounded-l-xl border border-r-0 border-[#cfd9d3] bg-[#f4f7f5] px-3 text-sm font-semibold text-[#11392F]">
                      +91
                    </span>
                    <Input
                      id="c-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={contact.phone}
                      onBlur={() => markTouched("contactPhone")}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                        setContact({ ...contact, phone: digits });
                        setStepError("");
                      }}
                      placeholder="10-digit mobile number"
                      className={cn(
                        "rounded-l-none bg-white",
                        touched.contactPhone &&
                          !phoneValid &&
                          "border-red-400 ring-1 ring-red-100 focus-visible:outline-red-600"
                      )}
                    />
                  </div>
                  {touched.contactPhone && !phoneValid ? (
                    <p className="text-xs font-medium text-red-600">
                      {locale === "hi"
                        ? "कृपया 10 अंकों का सही भारतीय मोबाइल नंबर लिखें।"
                        : "Enter a valid 10-digit Indian mobile number."}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="c-email">
                    {locale === "hi"
                      ? emailRequired
                        ? "ईमेल पता *"
                        : "ईमेल पता (वैकल्पिक)"
                      : emailRequired
                        ? "Email Address *"
                        : "Email Address (Optional)"}
                  </Label>
                  <Input
                    id="c-email"
                    type="email"
                    value={contact.email}
                    onBlur={() => markTouched("contactEmail")}
                    onChange={(e) => {
                      setContact({ ...contact, email: e.target.value });
                      setStepError("");
                    }}
                    placeholder="you@example.com"
                    className={cn(
                      "bg-white",
                      touched.contactEmail &&
                        !emailValid &&
                        "border-red-400 ring-1 ring-red-100 focus-visible:outline-red-600"
                    )}
                  />
                  {touched.contactEmail && !emailValid ? (
                    <p className="text-xs font-medium text-red-600">
                      {locale === "hi"
                        ? "कृपया सही ईमेल पता लिखें।"
                        : "Enter a valid email address."}
                    </p>
                  ) : null}
                </div>
              </div>
              <p className="text-[11.5px] font-medium text-[#355249]">
                {locale === "hi"
                  ? "हम आपको स्पैम नहीं करते — आपका नंबर और ईमेल केवल आपके इस अनुरोध पर कॉल/मैसेज करने के लिए उपयोग होंगे।"
                  : "We don’t spam you — your number and email are used only to call or message you regarding your request."}
              </p>
            </div>

            {/* Summary Card */}
            <div className="grid gap-4 sm:grid-cols-2 rounded-2xl bg-[#f6faf7] p-5 border border-[#dce6e0] text-sm">
              <div>
                <p className="text-xs font-semibold text-[#5e726b]">Service</p>
                <p className="font-semibold text-[#11392F]">
                  {selectedService ? lt(selectedService.title) : "—"}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#5e726b]">Category</p>
                <p className="font-semibold text-[#11392F]">
                  {selectedCategory ? lt(selectedCategory.title) : "—"}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#5e726b]">Consultation Mode</p>
                <p className="font-semibold text-[#11392F] capitalize">
                  {hasConsultationStep ? mode : "Written advisory"}
                </p>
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
              <div>
                <p className="text-xs font-semibold text-[#5e726b]">Attachments</p>
                <p className="font-semibold text-[#11392F]">{attachments.length} file(s)</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold text-[#5e726b]">Description</p>
                <p className="mt-1 text-[#2f453d] leading-relaxed">{details.problemDescription}</p>
              </div>
              {currentFields
                .filter((field) => answers[field.key]?.trim())
                .map((field) => (
                  <div key={field.key} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                    <p className="text-xs font-semibold text-[#5e726b]">{field.label}</p>
                    <p className="mt-1 whitespace-pre-line font-semibold text-[#11392F]">
                      {answers[field.key]}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        ) : null}

        {step === 7 ? (
          <div className="rounded-2xl border border-[#b7dec9] bg-[#EAF6F0] p-8 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#11392F]" />
            <h2 className="text-2xl font-bold text-[#11392F]">
              Request Summary Ready ({demoRefCode})
            </h2>
            <p className="mx-auto max-w-xl text-sm leading-relaxed text-[#3e524b]">
              {locale === "hi"
                ? `आपकी अनुरोध जानकारी तैयार है (रेफ़रेंस: ${demoRefCode})। तुरंत मानवीय सलाह के लिए इसे नीचे से सीधे WhatsApp पर भेज दें।`
                : `Your request details are prepared (Ref: ${demoRefCode}). Send it directly on WhatsApp below for a faster human reply.`}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {(() => {
                const structuredSummary = [
                  `Namaste SahiDaam!`,
                  `Ref: ${demoRefCode}`,
                  `Name: ${contact.fullName.trim()}`,
                  `Service: ${selectedService ? lt(selectedService.title) : ""}`,
                  `Category: ${selectedCategory ? lt(selectedCategory.title) : ""}`,
                  `City: ${details.city}`,
                  details.brand || details.model
                    ? `Product: ${[details.brand, details.model].filter(Boolean).join(" ")}`
                    : "",
                  answers.budget ? `Budget: ${formatINR(Number(answers.budget))}` : "",
                  answers.quoteAmount || answers.repairQuote
                    ? `Quote: ${formatINR(Number(answers.quoteAmount || answers.repairQuote))}`
                    : "",
                  answers.comparisonOptions
                    ? `Comparison:\n${answers.comparisonOptions}`
                    : "",
                  `Question: ${details.problemDescription.trim()}`,
                  attachments.length > 0
                    ? `(${attachments.length} document file(s) ready to attach here on WhatsApp)`
                    : "",
                ]
                  .filter(Boolean)
                  .join("\n");
                const waUrl = getWhatsAppUrl(structuredSummary);
                if (!waUrl) return null;
                return (
                  <Button asChild size="lg" className="bg-[#11392F] hover:bg-[#0b261f]">
                    <a href={waUrl} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                      {locale === "hi"
                        ? "यह अनुरोध WhatsApp पर भेजें"
                        : "Send This Request on WhatsApp"}
                    </a>
                  </Button>
                );
              })()}
              <Button
                variant="outline"
                className="bg-white"
                onClick={() => {
                  setStep(1);
                  setDetails({
                    brand: "",
                    model: "",
                    productName: "",
                    city: "",
                    productLink: "",
                    problemDescription: "",
                  });
                  setAttachments([]);
                  setAnswers({});
                  setContact({
                    fullName: "",
                    phone: "",
                    email: "",
                    preferredChannel: "whatsapp",
                  });
                  setTouched({});
                  setMode("");
                  setServiceSlug("");
                  setCategorySlug("");
                  setCategoryGroup("all");
                }}
              >
                Start Another Request
              </Button>
            </div>
          </div>
        ) : null}

        {/* Always-visible wizard navigation */}
        {step < 7 ? (
          <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#cfdcd4] bg-white/95 px-4 py-3 shadow-[0_-10px_30px_rgba(17,57,47,0.12)] backdrop-blur-md [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 text-sm">
                <p className="truncate font-semibold text-[#11392F]">
                  {step === 1
                    ? serviceSlug && selectedService
                      ? `Selected: ${lt(selectedService.title)}`
                      : "Select a service to continue"
                    : step === 2
                      ? categorySlug && selectedCategory
                        ? `Selected: ${lt(selectedCategory.title)}`
                        : "Select a category to continue"
                      : step === 3 && !canContinue
                        ? !details.city.trim()
                          ? "Enter your city to continue"
                          : details.problemDescription.trim().length < 12
                            ? `Write at least 12 characters in your question (${details.problemDescription.trim().length}/12)`
                            : "Complete the highlighted required details"
                        : step === 4 && requiresAttachment && attachments.length === 0
                          ? "Attach the quotation to continue"
                          : step === 5 && !mode
                            ? "Select a consultation mode to continue"
                            : step === 6
                              ? !contactComplete
                                ? emailRequired
                                  ? "Enter your name & valid email address to confirm"
                                  : "Enter your name & 10-digit WhatsApp/mobile number to confirm"
                                : "Ready to confirm your request"
                              : "Ready for the next step"}
                </p>
                <p className="text-xs text-[#63766f]">
                  Step {Math.max(1, flowSteps.findIndex((item) => item.id === step) + 1)} of {flowSteps.length}
                </p>
              </div>
              <div className="flex items-center gap-2 sm:shrink-0">
                <Button
                  type="button"
                  variant="outline"
                  className="shrink-0"
                  disabled={step === 1}
                  onClick={() => {
                    setStepError("");
                    setFieldErrors({});
                    setStep(getPreviousStep());
                  }}
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">{locale === "hi" ? "पिछला" : "Previous"}</span>
                </Button>

                {step < 6 ? (
                  <Button
                    type="button"
                    className="flex-1 sm:flex-none"
                    disabled={!canContinue}
                    onClick={validateAndNext}
                  >
                    {locale === "hi" ? "अगला कदम" : "Next Step"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    type="button"
                    className="flex-1 sm:flex-none"
                    variant="gold"
                    disabled={!contactComplete}
                    onClick={handleDemoSubmit}
                  >
                    Confirm Request
                    <CheckCircle2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
      {/* Friendly Step 3 Quick Guide Modal */}
      <Dialog open={step3GuideOpen} onOpenChange={setStep3GuideOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader className="space-y-2">
            <Badge variant="mint" className="w-fit">
              {locale === "hi" ? "1 मिनट से भी कम · आसान गाइड" : "Takes under 1 min · Quick Guide"}
            </Badge>
            <DialogTitle className="text-xl">
              {locale === "hi"
                ? "फ़ॉर्म देखकर घबराएँ नहीं — बस जितना पता हो उतना भरें!"
                : "Don't worry about every box — just fill what you know!"}
            </DialogTitle>
            <DialogDescription>
              {locale === "hi"
                ? "हम इसे आसान रखना चाहते हैं। बाकी जानकारी हमारे सलाहकार आपसे बाद में पूछ सकते हैं।"
                : "We keep it simple. Anything you skip here can be discussed later with your advisor."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 text-sm">
            {/* Required Box */}
            <div className="rounded-xl border border-[#b9decb] bg-[#EAF6F0] p-4 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-[#11392F]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {locale === "hi"
                  ? "सिर्फ ये ज़रूरी है (Required *)"
                  : "Only these are required (*)"}
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#1c352d] pl-5 list-disc">
                <li>
                  <strong>{locale === "hi" ? "शहर (City)" : "City"}</strong>
                  {locale === "hi" ? " — ताकि सही स्थानीय संदर्भ मिल सके" : " — for local market & service context"}
                </li>
                <li>
                  <strong>
                    {locale === "hi" ? "आपका सवाल / समस्या" : "Problem Description / Question"}
                  </strong>
                  {locale === "hi"
                    ? " — बस 1–2 आसान लाइन लिखें"
                    : " — just 1–2 plain lines is enough"}
                </li>
                {currentFields
                  .filter((field) => field.required)
                  .map((field) => (
                    <li key={field.key}>
                      <strong>{field.label}</strong>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Optional Box */}
            <div className="rounded-xl border border-[#e3eae5] bg-[#fafcf9] p-4 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wide text-[#54665f]">
                {locale === "hi"
                  ? "ये सब वैकल्पिक है (खाली छोड़ सकते हैं)"
                  : "Everything else is optional"}
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#465b53]">
                {locale === "hi"
                  ? "ब्रांड, मॉडल नंबर, प्रोडक्ट लिंक या सटीक पुरानी कीमत याद न हो तो बिल्कुल खाली छोड़ दें — कोई दिक्कत नहीं है।"
                  : "Skip Brand, Model, Product Link, or exact numbers if you don't have them handy. Approximate amounts work fine."}
              </p>
            </div>

            {/* Simple Example */}
            <div className="rounded-xl border border-[#eadfb9] bg-[#FDF7E4] p-3.5 text-xs leading-relaxed text-[#3e5049]">
              <p className="font-bold text-[#11392F] mb-1">
                {locale === "hi" ? "आसान उदाहरण:" : "Simple example:"}
              </p>
              <p>
                {isBuyingLike
                  ? locale === "hi"
                    ? currentPlaceholders.buyingExampleHi
                    : currentPlaceholders.buyingExampleEn
                  : locale === "hi"
                    ? currentPlaceholders.repairExampleHi
                    : currentPlaceholders.repairExampleEn}
              </p>
            </div>

            {/* Short Disclaimer */}
            <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-[#54665f]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9c7212]" />
              <span>
                {locale === "hi"
                  ? "नोट: अभी कोई पेमेंट नहीं लिया जा रहा और यह जानकारी केवल सलाह की तैयारी के लिए है।"
                  : "Disclaimer: Rough estimates are totally okay. No payment or final booking happens on this step."}
              </span>
            </p>
          </div>

          <DialogFooter className="pt-1">
            <Button
              type="button"
              className="w-full sm:w-auto"
              onClick={() => setStep3GuideOpen(false)}
            >
              {locale === "hi" ? "समझ आ गया, फ़ॉर्म भरें" : "Got it, fill the form"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

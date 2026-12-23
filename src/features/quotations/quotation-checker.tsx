"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Headphones,
  Info,
  MessageSquare,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { SelectNative } from "@/components/ui/select-native";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { mockCategories } from "@/mocks/categories";
import { useLocale } from "@/hooks/use-locale";
import { useMockStore } from "@/hooks/use-mock-store";
import { formatFileSize, formatINR } from "@/lib/format";
import type {
  CategorySlug,
  ConsultationMode,
  QuotationLineItem,
  QuotationSet,
  UserAttachmentPreview,
} from "@/types";
import { cn } from "@/lib/utils";

interface ChecklistPoint {
  id: string;
  labelEn: string;
  labelHi: string;
  questionEn: string;
  questionHi: string;
}

const UNIVERSAL_CHECKS: ChecklistPoint[] = [
  {
    id: "itemized",
    labelEn: "Parts & labour are listed separately (no lump-sum amount)",
    labelHi: "पार्ट्स और लेबर चार्ज अलग-अलग लिखे हैं (एकमुश्त रकम नहीं)",
    questionEn: "Can you share an itemized breakdown separating spare parts and labour charges?",
    questionHi: "क्या आप स्पेयर पार्ट्स और लेबर चार्ज का अलग-अलग विवरण दे सकते हैं?",
  },
  {
    id: "warranty",
    labelEn: "Written warranty period for repaired/replaced parts is mentioned",
    labelHi: "रिपेयर या बदले गए पार्ट्स की लिखित वारंटी अवधि लिखी है",
    questionEn: "How many months of written warranty covers both the replaced part and labour?",
    questionHi: "बदले गए पार्ट और लेबर दोनों पर कितने महीने की लिखित वारंटी मिलेगी?",
  },
  {
    id: "invoice",
    labelEn: "Proper bill / GST receipt with shop or technician details",
    labelHi: "दुकान या तकनीशियन विवरण सहित पक्का बिल / GST रसीद",
    questionEn: "Will I receive a proper stamped invoice / GST receipt after the work?",
    questionHi: "क्या काम पूरा होने के बाद मुझे पक्का बिल / GST रसीद मिलेगी?",
  },
  {
    id: "old_part",
    labelEn: "Old replaced part return is confirmed (if applicable)",
    labelHi: "पुराना बदला हुआ पार्ट वापस देने की पुष्टि है",
    questionEn: "Will you return the old replaced part to me once changed?",
    questionHi: "क्या पार्ट बदलने के बाद पुराना पार्ट मुझे वापस दिया जाएगा?",
  },
];

const CATEGORY_SPECIFIC_CHECKS: Partial<Record<CategorySlug, ChecklistPoint[]>> = {
  "air-conditioners": [
    {
      id: "ac-leak",
      labelEn: "Pressure / nitrogen leak test is done before gas refilling",
      labelHi: "गैस रिफिल से पहले प्रेशर/नाइट्रोजन लीक टेस्ट लिखा है",
      questionEn: "Did you perform a leak test and fix the leak before quoting gas refilling?",
      questionHi: "क्या गैस रिफिल बताने से पहले लीक टेस्ट करके लीकेज ठीक किया गया है?",
    },
    {
      id: "ac-gas-type",
      labelEn: "Exact gas type (R32 / R410A) and quantity mentioned",
      labelHi: "गैस का सही प्रकार (R32 / R410A) और मात्रा लिखी है",
      questionEn: "Which refrigerant gas type (e.g. R32/R410A) and how much quantity is included?",
      questionHi: "कौन-सी गैस (जैसे R32/R410A) और कितनी मात्रा भरी जाएगी?",
    },
    {
      id: "ac-visit",
      labelEn: "Visit/inspection charge is adjusted if repair is approved",
      labelHi: "काम मंज़ूर करने पर विज़िट चार्ज एडजस्ट करने की बात लिखी है",
      questionEn: "Will the inspection/visit charge be waived if I approve this repair?",
      questionHi: "अगर मैं यह रिपेयर कराता हूँ तो क्या विज़िट चार्ज माफ़ या एडजस्ट होगा?",
    },
  ],
  cars: [
    {
      id: "car-manual",
      labelEn: "Service items matched with owner's manual schedule",
      labelHi: "सर्विस आइटम कंपनी के ओनर मैनुअल शेड्यूल से मिलाए गए हैं",
      questionEn: "Which items on this job card are mandatory per the owner's manual vs optional add-ons?",
      questionHi: "इस जॉब कार्ड में कौन-से काम ओनर मैनुअल के अनुसार ज़रूरी हैं और कौन-से वैकल्पिक हैं?",
    },
    {
      id: "car-additives",
      labelEn: "Optional flushes, AC disinfectants or coatings are separated",
      labelHi: "वैकल्पिक फ़्लश, AC स्प्रे या कोटिंग अलग से चिह्नित हैं",
      questionEn: "Please remove optional treatments like engine flush, interior coating or AC disinfectant unless needed.",
      questionHi: "कृपया बिना ज़रूरत वाले इंजन फ़्लश, कोटिंग या AC स्प्रे को हटा दें।",
    },
  ],
  bikes: [
    {
      id: "bike-consumables",
      labelEn: "Consumables & oil quantity match bike specification",
      labelHi: "ऑयल की मात्रा और कंज्यूमेबल बाइक के स्पेक्स के अनुसार हैं",
      questionEn: "Please confirm the exact oil grade and remove any optional polishing/additives.",
      questionHi: "कृपया ऑयल ग्रेड की पुष्टि करें और कोई भी वैकल्पिक पॉलिश/एडिटिव हटा दें।",
    },
  ],
  "ro-water-purifiers": [
    {
      id: "ro-tds",
      labelEn: "Water TDS reading tested before recommending membrane change",
      labelHi: "मेम्ब्रेन बदलने से पहले पानी का TDS टेस्ट किया गया है",
      questionEn: "What are the current input and output TDS readings confirming the membrane needs replacement?",
      questionHi: "मौजूदा इनपुट और आउटपुट TDS रीडिंग क्या है जिससे मेम्ब्रेन बदलना ज़रूरी लग रहा है?",
    },
    {
      id: "ro-amc",
      labelEn: "AMC inclusions clearly state membrane, pump & electrical parts",
      labelHi: "AMC में मेम्ब्रेन, पंप और इलेक्ट्रिकल पार्ट्स की स्पष्ट जानकारी है",
      questionEn: "Does this AMC price include membrane, pump and SMPS or only basic sediment/carbon filters?",
      questionHi: "क्या इस AMC में मेम्ब्रेन, पंप और SMPS शामिल हैं या केवल सामान्य फ़िल्टर?",
    },
  ],
  refrigerators: [
    {
      id: "fridge-relay",
      labelEn: "Starter relay/thermostat checked before quoting compressor",
      labelHi: "कंप्रेसर बताने से पहले रिले/थर्मोस्टैट जाँच की पुष्टि है",
      questionEn: "Was the starter relay/overload protector tested before concluding compressor replacement?",
      questionHi: "क्या कंप्रेसर बदलने से पहले रिले या थर्मोस्टैट की जाँच की गई है?",
    },
    {
      id: "fridge-warranty",
      labelEn: "Brand compressor warranty status checked first",
      labelHi: "कंपनी की कंप्रेसर वारंटी की स्थिति पहले जाँची गई है",
      questionEn: "If the compressor is under brand warranty, what exact gas/labour charges apply?",
      questionHi: "अगर कंप्रेसर कंपनी वारंटी में है तो केवल गैस व लेबर का कितना खर्च लगेगा?",
    },
  ],
  "washing-machines": [
    {
      id: "wm-cause",
      labelEn: "Clear diagnosis provided (bearing/drum vs drain pump/sensor)",
      labelHi: "खराबी की स्पष्ट जाँच (ड्रम/बेयरिंग बनाम पंप/सेंसर) लिखी है",
      questionEn: "What exact test confirmed drum/bearing replacement instead of a smaller part?",
      questionHi: "किस जाँच से पुष्टि हुई कि छोटा पार्ट नहीं बल्कि पूरा ड्रम/बेयरिंग बदलना होगा?",
    },
  ],
  "mobile-phones": [
    {
      id: "mob-orig",
      labelEn: "Original vs compatible part clearly specified on estimate",
      labelHi: "कोटेशन में ओरिजिनल बनाम लोकल/कम्पैटिबल पार्ट स्पष्ट लिखा है",
      questionEn: "Is this an original OEM display/battery or a compatible aftermarket part, and what warranty applies?",
      questionHi: "क्या यह ओरिजिनल पार्ट है या थर्ड-पार्टी, और इस पर कितनी वारंटी मिलेगी?",
    },
  ],
  laptops: [
    {
      id: "lap-upgrade",
      labelEn: "Chip-level repair / upgrade option checked before full motherboard swap",
      labelHi: "पूरा मदरबोर्ड बदलने से पहले चिप-लेवल रिपेयर विकल्प पूछा गया है",
      questionEn: "Is chip-level repair possible instead of replacing the entire motherboard?",
      questionHi: "क्या पूरा मदरबोर्ड बदलने के बजाय चिप-लेवल रिपेयर संभव है?",
    },
  ],
  "electrical-services": [
    {
      id: "elec-spec",
      labelEn: "Wire gauge, brand grade and MCB ratings clearly written",
      labelHi: "वायर गेज, ब्रांड और MCB रेटिंग स्पष्ट रूप से लिखे हैं",
      questionEn: "Please specify exact wire gauge (sq.mm), brand names and MCB/RCCB ratings on the quote.",
      questionHi: "कृपया कोटेशन में वायर गेज (sq.mm), ब्रांड नाम और MCB/RCCB रेटिंग स्पष्ट लिखें।",
    },
  ],
};

function calcLineTotal(item: QuotationLineItem) {
  const base =
    item.quantity * item.unitPrice + item.labourCharge + item.additionalCharge;
  const tax = base * (item.taxPercent / 100);
  return { base, tax, total: base + tax };
}

function calcQuoteTotals(items: QuotationLineItem[]) {
  return items.reduce(
    (acc, item) => {
      const { base, tax, total } = calcLineTotal(item);
      return {
        parts: acc.parts + item.quantity * item.unitPrice,
        labour: acc.labour + item.labourCharge,
        additional: acc.additional + item.additionalCharge,
        tax: acc.tax + tax,
        grand: acc.grand + total,
        base: acc.base + base,
      };
    },
    { parts: 0, labour: 0, additional: 0, tax: 0, grand: 0, base: 0 }
  );
}

const initialQuotes: QuotationSet[] = [
  {
    id: "q-1",
    vendorLabel: "Quotation A",
    date: "2026-12-20",
    warrantyNote: "Not mentioned",
    items: [
      {
        id: "a-1",
        partName: "Gas refilling (R32)",
        quantity: 1,
        unitPrice: 3200,
        labourCharge: 0,
        additionalCharge: 0,
        taxPercent: 0,
      },
      {
        id: "a-2",
        partName: "Outdoor PCB repair",
        quantity: 1,
        unitPrice: 3500,
        labourCharge: 0,
        additionalCharge: 0,
        taxPercent: 18,
      },
      {
        id: "a-3",
        partName: "Deep jet cleaning",
        quantity: 1,
        unitPrice: 800,
        labourCharge: 0,
        additionalCharge: 500,
        taxPercent: 0,
      },
    ],
  },
];

export function QuotationCheckerTool() {
  const { locale, lt } = useLocale();
  const { addDemoRequest } = useMockStore();

  // Primary flow state: photo upload + category + quick quote details + checklist
  const [categorySlug, setCategorySlug] = useState<CategorySlug>("air-conditioners");
  const [quotedAmount, setQuotedAmount] = useState("");
  const [vendorNote, setVendorNote] = useState("");
  const [attachments, setAttachments] = useState<UserAttachmentPreview[]>([]);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  // Optional calculator state
  const [quotes, setQuotes] = useState<QuotationSet[]>(initialQuotes);

  // Direct Expert Review Modal state
  const [requestOpen, setRequestOpen] = useState(false);
  const [customerCity, setCustomerCity] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [mode, setMode] = useState<ConsultationMode>("audio");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedCategory =
    mockCategories.find((c) => c.slug === categorySlug) ?? mockCategories[0];

  const checklist = useMemo(() => {
    const specific = CATEGORY_SPECIFIC_CHECKS[categorySlug] ?? [];
    return [...specific, ...UNIVERSAL_CHECKS];
  }, [categorySlug]);

  const confirmedCount = checklist.filter((item) => checkedIds[item.id]).length;
  const missingChecks = checklist.filter((item) => !checkedIds[item.id]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCategoryChange = (next: CategorySlug) => {
    setCategorySlug(next);
    setCheckedIds({});
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((a) => a.id !== id);
    });
  };

  const copyQuestions = async () => {
    const lines = missingChecks.map(
      (item, idx) => `${idx + 1}. ${locale === "hi" ? item.questionHi : item.questionEn}`
    );
    const header =
      locale === "hi"
        ? `नमस्ते, काम मंज़ूर करने से पहले कृपया ये बातें स्पष्ट कर दें (${selectedCategory.title.hi}):`
        : `Hi, before I approve this quote, could you please clarify these points (${selectedCategory.title.en}):`;
    const text = [header, ...lines].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      toast.success(
        locale === "hi"
          ? "सवाल कॉपी हो गए! अब WhatsApp या कॉल पर पूछ सकते हैं।"
          : "Questions copied! Ready to send on WhatsApp or ask on call."
      );
    } catch {
      toast.info(
        locale === "hi"
          ? "क्लिपबोर्ड अनुमति नहीं मिली — नीचे से मैन्युअली कॉपी करें।"
          : "Clipboard blocked — please copy the questions manually from the list."
      );
    }
  };

  // Optional multi-quote calculator helpers
  const addQuote = () => {
    const label = `Quotation ${String.fromCharCode(65 + quotes.length)}`;
    setQuotes((prev) => [
      ...prev,
      {
        id: `q-${Date.now()}`,
        vendorLabel: label,
        date: new Date().toISOString().slice(0, 10),
        warrantyNote: "",
        items: [
          {
            id: `li-${Date.now()}`,
            partName: "",
            quantity: 1,
            unitPrice: 0,
            labourCharge: 0,
            additionalCharge: 0,
            taxPercent: 18,
          },
        ],
      },
    ]);
  };

  const removeQuote = (quoteId: string) => {
    if (quotes.length <= 1) return;
    setQuotes((prev) => prev.filter((q) => q.id !== quoteId));
  };

  const addLineItem = (quoteId: string) => {
    setQuotes((prev) =>
      prev.map((q) =>
        q.id === quoteId
          ? {
              ...q,
              items: [
                ...q.items,
                {
                  id: `li-${Date.now()}-${Math.random()}`,
                  partName: "",
                  quantity: 1,
                  unitPrice: 0,
                  labourCharge: 0,
                  additionalCharge: 0,
                  taxPercent: 0,
                },
              ],
            }
          : q
      )
    );
  };

  const removeLineItem = (quoteId: string, itemId: string) => {
    setQuotes((prev) =>
      prev.map((q) =>
        q.id === quoteId ? { ...q, items: q.items.filter((i) => i.id !== itemId) } : q
      )
    );
  };

  const updateItem = (
    quoteId: string,
    itemId: string,
    field: keyof QuotationLineItem,
    value: string | number
  ) => {
    setQuotes((prev) =>
      prev.map((q) =>
        q.id === quoteId
          ? {
              ...q,
              items: q.items.map((item) =>
                item.id === itemId ? { ...item, [field]: value } : item
              ),
            }
          : q
      )
    );
  };

  const updateQuoteMeta = (
    quoteId: string,
    field: "vendorLabel" | "warrantyNote",
    value: string
  ) => {
    setQuotes((prev) =>
      prev.map((q) => (q.id === quoteId ? { ...q, [field]: value } : q))
    );
  };

  const handleDirectRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      toast.error(locale === "hi" ? "कृपया अपना नाम लिखें।" : "Please enter your name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(customerPhone.trim())) {
      toast.error(
        locale === "hi"
          ? "कृपया 10 अंकों का सही WhatsApp / मोबाइल नंबर लिखें।"
          : "Please enter a valid 10-digit WhatsApp / mobile number."
      );
      return;
    }
    if (!customerCity.trim()) {
      toast.error(locale === "hi" ? "कृपया अपना राज्य व शहर चुनें।" : "Please select your state and city.");
      return;
    }

    const ref = `SD-QUOTE-${Math.floor(1100 + Math.random() * 8800)}`;
    const amountNum = quotedAmount ? Number(quotedAmount) : undefined;
    const missingSummary = missingChecks
      .map((m) => (locale === "hi" ? m.labelHi : m.labelEn))
      .slice(0, 4)
      .join("; ");

    const description = [
      vendorNote.trim() ||
        `Quotation review requested for ${selectedCategory.title.en}.`,
      amountNum ? `Quoted amount: ${formatINR(amountNum)}.` : "",
      `Contact: ${customerName.trim()} | +91 ${customerPhone.trim()}${
        customerEmail.trim() ? ` | ${customerEmail.trim()}` : ""
      }.`,
      missingChecks.length > 0
        ? `Items missing/unclear on bill (${missingChecks.length}): ${missingSummary}.`
        : "Customer ticked all standard checklist points and still wants human verification.",
    ]
      .filter(Boolean)
      .join(" ");

    addDemoRequest({
      id: `req-${Date.now()}`,
      referenceCode: ref,
      customerId: "cust-101",
      customerName: customerName.trim(),
      customerCity: customerCity.trim(),
      serviceSlug: "quotation-verification",
      categorySlug,
      title: `${selectedCategory.title.en} Quotation Check${amountNum ? ` (${formatINR(amountNum)})` : ""}`,
      repairQuotationAmount: amountNum,
      problemDescription: description,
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
        note: "Quotation attachment",
      })),
      messages: [],
      timeline: [
        {
          step: "Quotation review request raised",
          date: new Date().toISOString().slice(0, 10),
          completed: true,
        },
        { step: "Expert advisor assignment (Simulated)", date: "Pending", completed: false },
      ],
      isDemoData: true,
    });

    setSubmittedRef(ref);
    toast.success("Demo expert review request created in this session!");
  };

  const quoteTotalsList = quotes.map((q) => ({
    id: q.id,
    label: q.vendorLabel,
    totals: calcQuoteTotals(q.items),
  }));
  const maxTotal = Math.max(...quoteTotalsList.map((t) => t.totals.grand), 1);

  return (
    <div className="space-y-8">
      {/* Honest Demo Banner */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-[#e7debf] bg-[#FDF6DF] p-4 text-xs leading-relaxed text-[#11392F]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9c7212]" />
        <span>
          {locale === "hi" ? (
            <>
              <strong>कोई टाइपिंग ज़रूरी नहीं:</strong> बस अपने बिल की फ़ोटो/PDF जोड़ें और नीचे दी गई चेकलिस्ट से देखें कि बिल में क्या छूटा है। यह फ़्रंटएंड डेमो है — फ़ाइलें कहीं अपलोड नहीं होतीं और अंतिम सत्यापन केवल मानवीय विशेषज्ञ करते हैं।
            </>
          ) : (
            <>
              <strong>No tedious typing required:</strong> Attach a photo or PDF of your bill and use the checklist below to spot missing details before you pay. Final verification is always performed by a human advisor.
            </>
          )}
        </span>
      </div>

      {/* Main Tabs: Primary Photo + Red-Flag Checklist vs Optional Multi-Quote Calculator */}
      <Tabs defaultValue="smart-check" className="space-y-6">
        <TabsList className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex">
          <TabsTrigger value="smart-check">
            <ClipboardCheck className="mr-1.5 h-4 w-4" />
            {locale === "hi" ? "फ़ोटो + रेड-फ़्लैग जाँच" : "Photo + Red-Flag Check"}
          </TabsTrigger>
          <TabsTrigger value="compare-quotes">
            {locale === "hi" ? "वैकल्पिक: 2 बिल की तुलना" : "Optional: Compare Quotes"}
          </TabsTrigger>
        </TabsList>

        {/* PRIMARY TAB */}
        <TabsContent value="smart-check" className="space-y-8 mt-0">
          {/* Step 1: Upload Quotation Photo / PDF + Category */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="sd-card p-6 sm:p-7 lg:col-span-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <Badge variant="mint" className="mb-2">
                    {locale === "hi" ? "चरण 1 · सबसे आसान तरीका" : "Step 1 · Quick Upload"}
                  </Badge>
                  <h2 className="text-lg font-bold text-[#11392F]">
                    {locale === "hi"
                      ? "अपना कोटेशन / बिल जोड़ें"
                      : "Attach your quotation or bill"}
                  </h2>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF6F0] text-[#11392F]">
                  <DynamicIcon name={selectedCategory.icon} className="h-5 w-5" />
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="qc-category">
                    {locale === "hi" ? "उत्पाद / सर्विस श्रेणी" : "Category"}
                  </Label>
                  <SelectNative
                    id="qc-category"
                    value={categorySlug}
                    onChange={(e) => handleCategoryChange(e.target.value as CategorySlug)}
                  >
                    {mockCategories.map((cat) => (
                      <option key={cat.id} value={cat.slug}>
                        {lt(cat.title)}
                      </option>
                    ))}
                  </SelectNative>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="qc-amount">
                    {locale === "hi" ? "बताई गई कुल रकम (₹)" : "Quoted Amount (₹)"}
                  </Label>
                  <Input
                    id="qc-amount"
                    type="number"
                    min="0"
                    value={quotedAmount}
                    onChange={(e) => setQuotedAmount(e.target.value)}
                    placeholder="e.g. 8000"
                  />
                </div>
              </div>

              <ValidatedFileUpload
                attachments={attachments}
                onAdd={(files) => setAttachments((prev) => [...prev, ...files])}
                onRemove={removeAttachment}
              />

              <div className="space-y-1.5">
                <Label htmlFor="qc-note">
                  {locale === "hi"
                    ? "तकनीशियन ने क्या बताया? (वैकल्पिक)"
                    : "What did the technician / dealer tell you? (Optional)"}
                </Label>
                <Textarea
                  id="qc-note"
                  rows={3}
                  value={vendorNote}
                  onChange={(e) => setVendorNote(e.target.value)}
                  placeholder={
                    locale === "hi"
                      ? "जैसे: गैस रिफिल और PCB रिपेयर के ₹8,000 बोल रहे हैं, वारंटी साफ नहीं है..."
                      : "e.g. Quoted ₹8,000 for gas refill + PCB work without leak-test confirmation..."
                  }
                />
              </div>
            </div>

            {/* Step 2: Interactive Category Red-Flag Checklist */}
            <div className="sd-card p-6 sm:p-7 lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <Badge variant="gold" className="mb-2">
                    {locale === "hi" ? "चरण 2 · असली काम की जाँच" : "Step 2 · Before You Pay"}
                  </Badge>
                  <h2 className="text-lg font-bold text-[#11392F]">
                    {locale === "hi"
                      ? `${selectedCategory.title.hi} बिल में क्या-क्या लिखा होना चाहिए`
                      : `${selectedCategory.title.en} Bill Checklist`}
                  </h2>
                  <p className="mt-1 text-xs text-[#54665f]">
                    {locale === "hi"
                      ? "जो बातें आपके कोटेशन में साफ लिखी हैं उन पर टिक करें — छूटी हुई बातें नीचे सवाल बन जाएँगी।"
                      : "Tick everything clearly written on your quote — unticked points turn into ready-to-ask questions."}
                  </p>
                </div>
                <Badge variant={missingChecks.length === 0 ? "green" : "amber"}>
                  {confirmedCount}/{checklist.length}{" "}
                  {locale === "hi" ? "स्पष्ट" : "clear"}
                </Badge>
              </div>

              <div className="space-y-2.5">
                {checklist.map((item) => {
                  const checked = !!checkedIds[item.id];
                  return (
                    <label
                      key={item.id}
                      className={cn(
                        "flex items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors cursor-pointer",
                        checked
                          ? "border-[#a7d4be] bg-[#EAF6F0] text-[#11392F]"
                          : "border-[#e1e8e3] bg-white text-[#2f453d] hover:bg-[#fafcf9]"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCheck(item.id)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#11392F]"
                      />
                      <span className={cn("leading-snug", checked && "font-medium")}>
                        {locale === "hi" ? item.labelHi : item.labelEn}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Ready-to-Ask Questions Card (Derived from unticked checks) */}
          <div className="rounded-3xl border border-[#e3d9bc] bg-[#FCF7E7] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2">
                  {missingChecks.length > 0 ? (
                    <AlertTriangle className="h-5 w-5 text-[#9e7011]" />
                  ) : (
                    <CheckCircle2 className="h-5 w-5 text-[#11392F]" />
                  )}
                  <h3 className="text-lg font-bold text-[#11392F]">
                    {missingChecks.length > 0
                      ? locale === "hi"
                        ? `भुगतान से पहले ये ${missingChecks.length} सवाल ज़रूर पूछें`
                        : `${missingChecks.length} questions to ask before you approve payment`
                      : locale === "hi"
                      ? "सभी बुनियादी बिंदु स्पष्ट लग रहे हैं!"
                      : "All standard clarity checks are ticked!"}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[#4f5f58]">
                  {missingChecks.length > 0
                    ? locale === "hi"
                      ? "ये सवाल सीधे WhatsApp पर कॉपी करके भेजें या कॉल पर पूछें ताकि बाद में कोई अनचाहा खर्च न आए।"
                      : "Copy and send these directly on WhatsApp or ask on call before confirming the job."
                    : locale === "hi"
                    ? "फिर भी अगर रकम बड़ी है या भरोसा नहीं बन रहा, तो नीचे से हमारे विशेषज्ञ से दूसरी राय लें।"
                    : "If the amount is still high or feels uncertain, raise a quick expert review below."}
                </p>
              </div>
              {missingChecks.length > 0 ? (
                <Button type="button" variant="outline" size="sm" className="bg-white" onClick={copyQuestions}>
                  <Copy className="h-3.5 w-3.5" />
                  {locale === "hi" ? "WhatsApp के लिए कॉपी करें" : "Copy for WhatsApp"}
                </Button>
              ) : null}
            </div>

            {missingChecks.length > 0 ? (
              <ul className="grid gap-3 md:grid-cols-2">
                {missingChecks.map((item, idx) => (
                  <li
                    key={item.id}
                    className="rounded-xl border border-[#e7dec1] bg-white p-4 text-sm text-[#11392F] flex items-start gap-2.5"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#11392F] text-[11px] font-bold text-[#F3C755]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">
                      {locale === "hi" ? item.questionHi : item.questionEn}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </TabsContent>

        {/* OPTIONAL SECONDARY TAB: MANUAL LINE-ITEM COMPARATOR */}
        <TabsContent value="compare-quotes" className="space-y-6 mt-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h2 className="text-lg font-bold text-[#11392F]">
                {locale === "hi"
                  ? "एक से ज़्यादा कोटेशन की तुलना (वैकल्पिक)"
                  : "Compare Multiple Quotations Line-by-Line (Optional)"}
              </h2>
              <p className="text-xs text-[#54665f]">
                {locale === "hi"
                  ? "अगर आपके पास 2 अलग वेंडर के बिल हैं, तो यहाँ डालकर कुल अंतर देख सकते हैं।"
                  : "Useful when comparing Authorised Service Centre vs a local technician estimate."}
              </p>
            </div>
            <Button variant="outline" size="sm" onClick={addQuote}>
              <Plus className="h-4 w-4" />
              {locale === "hi" ? "एक और बिल जोड़ें" : "Add Another Quote"}
            </Button>
          </div>

          <div className="space-y-5">
            {quotes.map((quote) => {
              const totals = calcQuoteTotals(quote.items);
              return (
                <div key={quote.id} className="sd-card overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2eae5] bg-[#F7F1DF] px-5 py-3.5">
                    <div className="flex flex-1 flex-wrap gap-3 min-w-[240px]">
                      <Input
                        value={quote.vendorLabel}
                        onChange={(e) => updateQuoteMeta(quote.id, "vendorLabel", e.target.value)}
                        aria-label="Vendor label"
                        className="h-9 max-w-xs bg-white font-semibold"
                      />
                      <Input
                        value={quote.warrantyNote}
                        onChange={(e) => updateQuoteMeta(quote.id, "warrantyNote", e.target.value)}
                        placeholder="Written warranty note..."
                        aria-label="Warranty note"
                        className="h-9 max-w-xs bg-white"
                      />
                    </div>
                    {quotes.length > 1 ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeQuote(quote.id)}
                        className="text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </Button>
                    ) : null}
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-xs">
                      <thead className="border-b border-[#e6ede8] bg-[#f8fbf9] text-[#455a53]">
                        <tr>
                          <th className="p-3 font-semibold">Part / Service Item</th>
                          <th className="w-20 p-3 font-semibold">Qty</th>
                          <th className="w-28 p-3 font-semibold">Unit ₹</th>
                          <th className="w-28 p-3 font-semibold">Labour ₹</th>
                          <th className="w-28 p-3 font-semibold">Other ₹</th>
                          <th className="w-24 p-3 font-semibold">Tax %</th>
                          <th className="w-28 p-3 text-right font-semibold">Line Total</th>
                          <th className="w-12 p-3" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#edf2ee]">
                        {quote.items.map((item) => {
                          const row = calcLineTotal(item);
                          return (
                            <tr key={item.id}>
                              <td className="p-2.5">
                                <Input
                                  value={item.partName}
                                  onChange={(e) => updateItem(quote.id, item.id, "partName", e.target.value)}
                                  placeholder="e.g. Compressor relay"
                                  className="h-9 text-xs"
                                />
                              </td>
                              <td className="p-2.5">
                                <Input
                                  type="number"
                                  min="0"
                                  value={item.quantity}
                                  onChange={(e) =>
                                    updateItem(quote.id, item.id, "quantity", Number(e.target.value) || 0)
                                  }
                                  className="h-9 text-xs"
                                />
                              </td>
                              <td className="p-2.5">
                                <Input
                                  type="number"
                                  min="0"
                                  value={item.unitPrice}
                                  onChange={(e) =>
                                    updateItem(quote.id, item.id, "unitPrice", Number(e.target.value) || 0)
                                  }
                                  className="h-9 text-xs"
                                />
                              </td>
                              <td className="p-2.5">
                                <Input
                                  type="number"
                                  min="0"
                                  value={item.labourCharge}
                                  onChange={(e) =>
                                    updateItem(quote.id, item.id, "labourCharge", Number(e.target.value) || 0)
                                  }
                                  className="h-9 text-xs"
                                />
                              </td>
                              <td className="p-2.5">
                                <Input
                                  type="number"
                                  min="0"
                                  value={item.additionalCharge}
                                  onChange={(e) =>
                                    updateItem(quote.id, item.id, "additionalCharge", Number(e.target.value) || 0)
                                  }
                                  className="h-9 text-xs"
                                />
                              </td>
                              <td className="p-2.5">
                                <Input
                                  type="number"
                                  min="0"
                                  max="100"
                                  value={item.taxPercent}
                                  onChange={(e) =>
                                    updateItem(quote.id, item.id, "taxPercent", Number(e.target.value) || 0)
                                  }
                                  className="h-9 text-xs"
                                />
                              </td>
                              <td className="p-3 text-right font-semibold text-[#11392F]">
                                {formatINR(row.total)}
                              </td>
                              <td className="p-2.5 text-center">
                                <button
                                  type="button"
                                  onClick={() => removeLineItem(quote.id, item.id)}
                                  aria-label="Remove line item"
                                  className="rounded p-1.5 text-red-700 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-[#e2eae5] bg-[#f8fbf9] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <Button variant="outline" size="sm" onClick={() => addLineItem(quote.id)}>
                      <Plus className="h-3.5 w-3.5" />
                      Add Line Item
                    </Button>
                    <div className="flex flex-wrap items-center gap-4 text-xs">
                      <span className="text-[#54665f]">
                        Parts: <strong className="text-[#11392F]">{formatINR(totals.parts)}</strong>
                      </span>
                      <span className="text-[#54665f]">
                        Taxes: <strong className="text-[#11392F]">{formatINR(totals.tax)}</strong>
                      </span>
                      <span className="rounded-xl bg-[#11392F] px-3.5 py-2 text-sm font-bold text-[#F3C755]">
                        Total: {formatINR(totals.grand)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {quotes.length > 1 ? (
            <div className="sd-card p-6 space-y-4">
              <h3 className="text-base font-bold text-[#11392F]">Entered Total Comparison</h3>
              <div className="space-y-3">
                {quoteTotalsList.map((qt) => {
                  const pct = Math.max(8, Math.round((qt.totals.grand / maxTotal) * 100));
                  return (
                    <div key={qt.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-[#11392F]">{qt.label}</span>
                        <span className="font-bold text-[#11392F]">{formatINR(qt.totals.grand)}</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-[#e6ede8]">
                        <div
                          className="h-full rounded-full bg-[#11392F] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </TabsContent>
      </Tabs>

      {/* BOTTOM PRIMARY CTA: DIRECT EXPERT REVIEW REQUEST */}
      <div className="rounded-3xl bg-[#11392F] p-6 sm:p-10 text-white flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between shadow-lg">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F3C755]/20 px-3 py-1 text-[11px] font-semibold text-[#F3C755]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {locale === "hi" ? "स्वतंत्र मानवीय जाँच" : "Independent Human Verification"}
          </div>
          <h2 className="text-2xl font-bold leading-snug">
            {locale === "hi"
              ? "इस कोटेशन की जाँच SahiDaam विशेषज्ञ से कराएँ"
              : "Raise a direct request to have an expert review this quotation"}
          </h2>
          <p className="text-sm leading-relaxed text-[#cfe2da]">
            {locale === "hi"
              ? `आपकी चुनी हुई श्रेणी (${selectedCategory.title.hi})${
                  quotedAmount ? `, रकम (${formatINR(Number(quotedAmount))})` : ""
                }, ${attachments.length} फ़ाइलें और ${missingChecks.length} छूटे हुए बिंदु अपने आप साथ जुड़ जाएँगे — दोबारा लिखने की ज़रूरत नहीं।`
              : `Your selected category (${selectedCategory.title.en})${
                  quotedAmount ? `, quote (${formatINR(Number(quotedAmount))})` : ""
                }, ${attachments.length} attached preview(s), and ${missingChecks.length} unticked check(s) will be attached automatically — no re-typing needed.`}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row shrink-0">
          <Button
            type="button"
            size="lg"
            variant="gold"
            onClick={() => {
              setSubmittedRef(null);
              setRequestOpen(true);
            }}
          >
            <Send className="h-4 w-4" />
            {locale === "hi"
              ? "विशेषज्ञ से जाँच कराएँ"
              : "Send to Expert for Review"}
          </Button>
          {(() => {
            const waQuoteUrl = getWhatsAppUrl(
              [
                "Namaste SahiDaam! Please review my quotation:",
                `Category: ${selectedCategory.title.en}`,
                quotedAmount ? `Quoted Amount: ${formatINR(Number(quotedAmount))}` : "",
                `Unclear / missing points flagged: ${missingChecks.length}`,
                vendorNote.trim() ? `Note: ${vendorNote.trim()}` : "",
                attachments.length > 0
                  ? "(I will attach the bill photo/PDF in this chat)"
                  : "",
              ]
                .filter(Boolean)
                .join("\n")
            );
            if (!waQuoteUrl) return null;
            return (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#25D366]/60 bg-[#25D366]/15 text-white hover:bg-[#25D366]/25 hover:text-white"
              >
                <a href={waQuoteUrl} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  {locale === "hi" ? "WhatsApp पर भेजें" : "Send on WhatsApp"}
                </a>
              </Button>
            );
          })()}
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-[#3a7a68] bg-transparent text-white hover:bg-[#1a5143] hover:text-white"
          >
            <Link href={`/ask?service=quotation-verification&category=${categorySlug}`}>
              {locale === "hi" ? "पूरा फ़ॉर्म खोलें" : "Open Full Form"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Direct Request Modal */}
      <Dialog open={requestOpen} onOpenChange={setRequestOpen}>
        <DialogContent className="max-w-lg">
          {submittedRef ? (
            <div className="py-4 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#11392F]" />
              <Badge variant="gold" className="mx-auto">
                REQUEST CONFIRMED
              </Badge>
              <DialogHeader className="text-center pr-0 items-center">
                <DialogTitle>
                  {locale === "hi"
                    ? `जाँच अनुरोध तैयार हो गया (${submittedRef})`
                    : `Expert Review Request Created (${submittedRef})`}
                </DialogTitle>
                <DialogDescription className="text-center">
                  {locale === "hi"
                    ? "आपका कोटेशन जाँच अनुरोध Customer Dashboard > My Requests में उपलब्ध है।"
                    : "Your quotation review request is available in Customer Dashboard > My Requests."}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {(() => {
                  const waConfirmUrl = getWhatsAppUrl(
                    [
                      "Namaste SahiDaam! I raised a quotation review request:",
                      `Ref: ${submittedRef}`,
                      `Name: ${customerName.trim()}`,
                      `Category: ${selectedCategory.title.en}`,
                      quotedAmount ? `Quote: ${formatINR(Number(quotedAmount))}` : "",
                      `City: ${customerCity}`,
                      `Missing points: ${missingChecks.length}`,
                    ]
                      .filter(Boolean)
                      .join("\n")
                  );
                  if (!waConfirmUrl) return null;
                  return (
                    <Button asChild className="bg-[#11392F] hover:bg-[#0b261f]">
                      <a href={waConfirmUrl} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                        {locale === "hi" ? "WhatsApp पर भेजें" : "Send on WhatsApp"}
                      </a>
                    </Button>
                  );
                })()}
                <Button variant="outline" onClick={() => setRequestOpen(false)}>
                  {locale === "hi" ? "बंद करें" : "Close"}
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleDirectRequestSubmit} className="space-y-4">
              <DialogHeader>
                <DialogTitle>
                  {locale === "hi"
                    ? "कोटेशन विशेषज्ञ जाँच अनुरोध"
                    : "Request Expert Quotation Review"}
                </DialogTitle>
                <DialogDescription>
                  {locale === "hi"
                    ? "केवल 2 जानकारी भरें — बाकी कोटेशन विवरण पहले से जुड़ा है।"
                    : "Just add your city and preferred mode — your quote summary is already attached."}
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-xl bg-[#f4faf7] border border-[#dce7e1] p-3.5 text-xs space-y-1 text-[#11392F]">
                <p>
                  <strong>{locale === "hi" ? "श्रेणी:" : "Category:"}</strong>{" "}
                  {lt(selectedCategory.title)}
                </p>
                {quotedAmount ? (
                  <p>
                    <strong>{locale === "hi" ? "रकम:" : "Quote:"}</strong>{" "}
                    {formatINR(Number(quotedAmount))}
                  </p>
                ) : null}
                <p>
                  <strong>{locale === "hi" ? "जुड़ी फ़ाइलें:" : "Files (local):"}</strong>{" "}
                  {attachments.length} ·{" "}
                  <strong>{locale === "hi" ? "छूटे बिंदु:" : "Gaps flagged:"}</strong>{" "}
                  {missingChecks.length}
                </p>
              </div>

              <div className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="dr-name">
                      {locale === "hi" ? "आपका पूरा नाम *" : "Your Name *"}
                    </Label>
                    <Input
                      id="dr-name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Rahul Verma"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="dr-phone">
                      {locale === "hi"
                        ? "WhatsApp / मोबाइल *"
                        : "WhatsApp / Mobile *"}
                    </Label>
                    <div className="flex">
                      <span className="inline-flex h-11 items-center rounded-l-xl border border-r-0 border-[#cfd9d3] bg-[#f4f7f5] px-2.5 text-xs font-semibold text-[#11392F]">
                        +91
                      </span>
                      <Input
                        id="dr-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={customerPhone}
                        onChange={(e) =>
                          setCustomerPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                        }
                        placeholder="10-digit number"
                        className="rounded-l-none"
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="dr-email">
                    {locale === "hi" ? "ईमेल (वैकल्पिक)" : "Email (Optional)"}
                  </Label>
                  <Input
                    id="dr-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <IndiaLocationSelect
                  idPrefix="qc"
                  required
                  value={customerCity}
                  onChange={setCustomerCity}
                />
                <p className="text-[11.5px] font-medium text-[#355249]">
                  {locale === "hi"
                    ? "हम आपको स्पैम नहीं करते — आपका नंबर और ईमेल केवल आपके इस अनुरोध पर कॉल/मैसेज करने के लिए उपयोग होंगे।"
                    : "We don’t spam you — your number and email are used only to call or message you regarding your request."}
                </p>
              </div>

              <div className="space-y-1.5">
                <Label>{locale === "hi" ? "परामर्श का माध्यम" : "Preferred Consultation Mode"}</Label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "chat", label: "Chat", icon: MessageSquare },
                      { id: "audio", label: "Audio", icon: Headphones },
                      { id: "video", label: "Video", icon: Video },
                    ] as const
                  ).map((m) => {
                    const Icon = m.icon;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMode(m.id)}
                        className={cn(
                          "flex items-center justify-center gap-1.5 rounded-xl border py-2.5 text-xs font-semibold transition-colors cursor-pointer",
                          mode === m.id
                            ? "border-[#11392F] bg-[#11392F] text-[#F3C755]"
                            : "border-[#d4dfd8] bg-white text-[#11392F] hover:bg-[#EAF6F0]"
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <DialogFooter className="pt-2">
                <Button type="button" variant="outline" onClick={() => setRequestOpen(false)}>
                  {locale === "hi" ? "रद्द करें" : "Cancel"}
                </Button>
                <Button type="submit">
                  <Send className="h-3.5 w-3.5" />
                  {locale === "hi" ? "अनुरोध भेजें" : "Submit Request"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { mockFaqs } from "@/mocks/faqs";
import { useLocale } from "@/hooks/use-locale";
import type { FAQItem } from "@/types";
import { cn } from "@/lib/utils";

export default function FaqsPage() {
  const { t, locale, lt } = useLocale();
  const [group, setGroup] = useState<"all" | FAQItem["group"]>("all");

  const publicFaqs = mockFaqs.filter((faq) => faq.id !== "faq-7");
  const filtered =
    group === "all" ? publicFaqs : publicFaqs.filter((f) => f.group === group);

  return (
    <div>
      <PageHeader
        eyebrow={t.faqSection.eyebrow}
        title={t.faqSection.title}
        subtitle={t.faqSection.subtitle}
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: locale === "hi" ? "सभी" : "All" },
              { id: "general", label: locale === "hi" ? "सामान्य" : "General" },
              { id: "process", label: locale === "hi" ? "प्रक्रिया" : "Process" },
              { id: "trust", label: locale === "hi" ? "भरोसा व सीमाएँ" : "Trust & Scope" },
              { id: "pricing", label: locale === "hi" ? "शुल्क" : "Pricing" },
            ] as const
          ).filter((tab) => tab.id !== "pricing").map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGroup(tab.id)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                group === tab.id
                  ? "bg-[#11392F] text-white"
                  : "border border-[#d5dfd9] bg-white text-[#11392F] hover:bg-[#EAF6F0]"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {filtered.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger>{lt(faq.question)}</AccordionTrigger>
              <AccordionContent>{lt(faq.answer)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}

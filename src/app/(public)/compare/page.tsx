"use client";

import { PageHeader } from "@/components/shared/page-header";
import { ProductComparisonTool } from "@/features/comparison/product-comparison";
import { useLocale } from "@/hooks/use-locale";

export default function ComparePage() {
  const { locale } = useLocale();
  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "इंटरएक्टिव टूल" : "Interactive Comparison Tool"}
        title={locale === "hi" ? "उत्पाद तुलना" : "Compare shortlisted products"}
        subtitle={
          locale === "hi"
            ? "ब्रांड, मॉडल, कीमत और वारंटी दर्ज करके 2 से 4 विकल्पों की साफ़ तुलना करें।"
            : "Enter brand, model, quoted price, warranty terms and custom features side by side."
        }
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ProductComparisonTool />
      </section>
    </div>
  );
}

"use client";

import { PageHeader } from "@/components/shared/page-header";
import { RepairVsReplaceTool } from "@/features/advisory/repair-vs-replace-tool";
import { useLocale } from "@/hooks/use-locale";

export default function RepairVsReplacePage() {
  const { locale } = useLocale();
  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "निर्णय सहायक" : "Assessment Helper"}
        title={locale === "hi" ? "रिपेयर बनाम रिप्लेस" : "Repair vs Replace assessment"}
        subtitle={
          locale === "hi"
            ? "उत्पाद की उम्र, खरीद कीमत, रिपेयर खर्च और नई कीमत को पारदर्शी रूप से सामने रखें।"
            : "Map age, purchase price, repair quote and replacement estimate clearly before deciding."
        }
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <RepairVsReplaceTool />
      </section>
    </div>
  );
}

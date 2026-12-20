"use client";

import { Suspense } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { AdvisoryWizard } from "@/features/advisory/advisory-wizard";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocale } from "@/hooks/use-locale";

export default function AskPage() {
  const { locale } = useLocale();
  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "सलाह फ़ॉर्म" : "Consultation Form"}
        title={
          locale === "hi"
            ? "खर्च करने से पहले अपनी जानकारी साझा करें"
            : "Share your spending decision before you pay"
        }
        subtitle={
          locale === "hi"
            ? "अपनी ज़रूरत और खर्च से जुड़ी जानकारी हमारे 7-चरणीय सलाह फ़ॉर्म में साझा करें।"
            : "Share the details of your decision through our 7-step independent advisory request form."
        }
      />
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <Suspense fallback={<Skeleton className="h-96 w-full" />}>
          <AdvisoryWizard />
        </Suspense>
      </section>
    </div>
  );
}

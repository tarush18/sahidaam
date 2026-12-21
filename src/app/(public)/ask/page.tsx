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
            ? "अपनी चुनी हुई सेवा और श्रेणी के अनुसार ज़रूरी जानकारी हमारे निर्देशित सलाह फ़ॉर्म में साझा करें।"
            : "Share only the details relevant to your selected service and category through our guided advisory form."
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

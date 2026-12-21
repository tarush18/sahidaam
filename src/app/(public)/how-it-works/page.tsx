"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSearch, MessageSquare, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";

export default function HowItWorksPage() {
  const { t, locale } = useLocale();

  return (
    <div>
      <PageHeader
        eyebrow={t.howItWorks.eyebrow}
        title={t.howItWorks.title}
        subtitle={t.howItWorks.subtitle}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.howItWorks.steps.map((step) => (
            <div key={step.number} className="sd-card p-6 space-y-4">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#11392F] text-sm font-bold text-[#F3C755]">
                {step.number}
              </span>
              <h2 className="text-lg font-bold text-[#11392F]">{step.title}</h2>
              <p className="text-sm leading-relaxed text-[#54665f]">{step.description}</p>
            </div>
          ))}
        </div>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#d6e4dc] bg-[#EAF6F0] p-6 space-y-3">
            <FileSearch className="h-6 w-6 text-[#11392F]" />
            <h3 className="text-base font-bold text-[#11392F]">
              {locale === "hi" ? "क्या तैयार रखें" : "What to keep handy"}
            </h3>
            <p className="text-sm leading-relaxed text-[#435750]">
              {locale === "hi"
                ? "उत्पाद का मॉडल, उम्र, कोटेशन फ़ोटो या लिंक और आपका अनुमानित बजट।"
                : "Product model name, age, quotation photo/PDF or product link, plus your usage needs and budget."}
            </p>
          </div>
          <div className="rounded-2xl border border-[#e7debf] bg-[#FDF6DF] p-6 space-y-3">
            <MessageSquare className="h-6 w-6 text-[#11392F]" />
            <h3 className="text-base font-bold text-[#11392F]">
              {locale === "hi" ? "परामर्श के माध्यम" : "Consultation modes"}
            </h3>
            <p className="text-sm leading-relaxed text-[#435750]">
              {locale === "hi"
                ? "अपनी सुविधा से चैट, ऑडियो कॉल या वीडियो कॉल का विकल्प चुनें (फ़्रंटएंड डेमो)।"
                : "Choose Chat, Audio Call or Video Call based on complexity and convenience (demo workflow)."}
            </p>
          </div>
          <div className="rounded-2xl border border-[#dce4de] bg-white p-6 space-y-3">
            <ShieldCheck className="h-6 w-6 text-[#11392F]" />
            <h3 className="text-base font-bold text-[#11392F]">
              {locale === "hi" ? "हमारी सीमा स्पष्ट है" : "Clear boundaries"}
            </h3>
            <p className="text-sm leading-relaxed text-[#435750]">
              {locale === "hi"
                ? "हम बिक्री या ऑन-साइट रिपेयर नहीं करते। सुरक्षा जाँच हमेशा योग्य तकनीशियन से ही कराएँ।"
                : "We do not sell products or perform on-site repairs. Physical safety inspections require qualified technicians."}
            </p>
          </div>
        </section>

        <div className="rounded-3xl bg-[#11392F] p-8 sm:p-10 text-white flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl font-bold">
              {locale === "hi"
                ? "अपनी समीक्षा शुरू करें"
                : "Ready to start your advisory request?"}
            </h2>
            <p className="text-sm text-[#d1e4dc] flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#F3C755] shrink-0" />
              {locale === "hi"
                ? "हमारे सरल निर्देशित फ़ॉर्म में केवल ज़रूरी जानकारी साझा करें।"
                : "Share only the relevant details through our simple guided consultation form."}
            </p>
          </div>
          <Button asChild size="lg" variant="gold">
            <Link href="/ask">
              {t.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

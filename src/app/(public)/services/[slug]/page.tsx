"use client";

import React from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { mockServices } from "@/mocks/services";
import { useLocale } from "@/hooks/use-locale";

export default function ServiceDetailPage() {
  const params = useParams<{ slug: string }>();
  const { locale, lt } = useLocale();
  const service = mockServices.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const related = mockServices.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "सलाह सेवा विवरण" : "Advisory Service"}
        title={lt(service.title)}
        subtitle={lt(service.fullDescription)}
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button asChild size="sm">
            <Link href={`/ask?service=${service.slug}`}>
              {locale === "hi" ? "इस सेवा के लिए पूछें" : "Start Request"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#11392F] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {locale === "hi" ? "सभी सेवाओं पर लौटें" : "Back to all services"}
        </Link>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sd-card p-6 space-y-3">
                <h2 className="text-base font-bold text-[#11392F]">
                  {locale === "hi" ? "यह सेवा किसके लिए है" : "Who is it for"}
                </h2>
                <ul className="space-y-2.5 text-sm text-[#495c55]">
                  {service.whoIsItFor.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#11392F]" />
                      <span>{lt(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sd-card p-6 space-y-3">
                <h2 className="text-base font-bold text-[#11392F]">
                  {locale === "hi" ? "हम क्या जाँचते हैं" : "What we review"}
                </h2>
                <ul className="space-y-2.5 text-sm text-[#495c55]">
                  {service.whatWeCheck.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-[#11392F]" />
                      <span>{lt(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="sd-card p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-[#11392F]">
                {locale === "hi" ? "आपको क्या मिलता है" : "What you receive"}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {service.whatYouReceive.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#e3ede7] bg-[#f4faf7] p-4 text-sm font-medium text-[#11392F]"
                  >
                    {lt(item)}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#eadfb9] bg-[#FDF7E4] p-6 sm:p-8 space-y-3">
              <h2 className="text-lg font-bold text-[#11392F]">
                {locale === "hi" ? "स्थितियों का उदाहरण" : "Example scenario"}
              </h2>
              <p className="text-sm leading-relaxed text-[#3e5049]">
                <strong>{locale === "hi" ? "स्थिति: " : "Situation: "}</strong>
                {lt(service.sampleScenario.situation)}
              </p>
              <p className="text-sm leading-relaxed text-[#3e5049]">
                <strong>{locale === "hi" ? "हमारी भूमिका: " : "How SahiDaam helps: "}</strong>
                {lt(service.sampleScenario.howWeHelp)}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="sd-card p-6 space-y-4 sticky top-24">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#11392F] text-[#F3C755]">
                  <DynamicIcon name={service.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#11392F]">{lt(service.title)}</p>
                </div>
              </div>

              <div className="border-t border-[#eef2ef] pt-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-[#54665f]">
                  {locale === "hi" ? "ज़रूरी विवरण" : "Helpful inputs"}
                </p>
                <ul className="space-y-1.5 text-sm text-[#3f534c]">
                  {service.typicalInputs.map((inp, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F3C755]" />
                      {lt(inp)}
                    </li>
                  ))}
                </ul>
              </div>

              <Button asChild className="w-full">
                <Link href={`/ask?service=${service.slug}`}>
                  {locale === "hi" ? "सलाह अनुरोध शुरू करें" : "Request This Service"}
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/quotation-check">
                  {locale === "hi" ? "कोटेशन टूल खोलें" : "Open Quotation Tool"}
                </Link>
              </Button>
            </div>
          </aside>
        </div>

        {/* Related Services */}
        <section className="border-t border-[#e2eae5] pt-10 space-y-5">
          <h2 className="text-xl font-bold text-[#11392F]">
            {locale === "hi" ? "अन्य संबंधित सेवाएँ" : "Other advisory services"}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.slug}`}
                className="sd-card sd-card-hover p-5 flex items-start gap-3.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4ECE1] text-[#11392F]">
                  <DynamicIcon name={item.icon} className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-bold text-[#11392F]">{lt(item.title)}</p>
                  <p className="text-xs leading-relaxed text-[#54665f]">
                    {lt(item.shortDescription)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

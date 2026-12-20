"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { mockServices } from "@/mocks/services";
import { useLocale } from "@/hooks/use-locale";

export default function ServicesPage() {
  const { locale, lt } = useLocale();

  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "हमारी सेवाएँ" : "Our Services"}
        title={
          locale === "hi"
            ? "हर खर्च से पहले स्वतंत्र मार्गदर्शन"
            : "Independent guidance across every spending decision"
        }
        subtitle={
          locale === "hi"
            ? "SahiDaam कोई उत्पाद या रिपेयर पैकेज नहीं बेचता। नीचे दी गई प्रत्येक सेवा आपको स्पष्ट जानकारी और प्रश्न तैयार करने में मदद करती है।"
            : "SahiDaam does not sell products or repair packages. Choose any advisory format below to inspect what we review and what you receive."
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mockServices.map((service) => (
            <div
              key={service.id}
              className="sd-card sd-card-hover flex flex-col justify-between p-6"
            >
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4ECE1] text-[#11392F]">
                    <DynamicIcon name={service.icon} className="h-6 w-6" />
                  </span>
                </div>
                <div className="space-y-2">
                  <h2 className="text-lg font-bold text-[#11392F]">
                    {lt(service.title)}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#54665f]">
                    {lt(service.fullDescription)}
                  </p>
                </div>
                <ul className="space-y-1.5 border-t border-[#eef2ef] pt-3 text-xs text-[#3b4e47]">
                  {service.whatYouReceive.slice(0, 2).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#11392F]" />
                      <span>{lt(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center gap-2.5 pt-2">
                <Button asChild size="sm" className="flex-1">
                  <Link href={`/services/${service.slug}`}>
                    {locale === "hi" ? "विवरण देखें" : "View Details"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link href={`/ask?service=${service.slug}`}>
                    {locale === "hi" ? "पूछें" : "Request"}
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

      </section>
    </div>
  );
}

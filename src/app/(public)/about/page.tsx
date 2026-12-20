"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";

export default function AboutPage() {
  const { t, locale } = useLocale();

  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "हमारे बारे में" : "About SahiDaam"}
        title={
          locale === "hi"
            ? "आपका पैसा। आपकी पसंद। हमारी स्वतंत्र सलाह।"
            : "Your Money. Your Choice. Our Independent Advice."
        }
        subtitle={
          locale === "hi"
            ? "SahiDaam का उद्देश्य भारतीय उपभोक्ताओं को खरीद, रिपेयर, सर्विसिंग और वारंटी पर खर्च करने से पहले शांत, व्यावहारिक और निष्पक्ष जानकारी देना है।"
            : "SahiDaam exists to give Indian households calm, practical and independent perspective before spending on products, repairs, servicing, quotations and warranties."
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-bold text-[#11392F]">
              {locale === "hi" ? "हम यह मंच क्यों बना रहे हैं" : "Why we are building this platform"}
            </h2>
            <p className="text-sm leading-relaxed text-[#475b54] sm:text-base">
              {locale === "hi"
                ? "अधिकांश जगहों पर सलाह देने वाला व्यक्ति ही उत्पाद या रिपेयर बेच रहा होता है। SahiDaam उपभोक्ता के साथ खड़ा होता है — कोई इन्वेंट्री नहीं, कोई छिपा कमीशन नहीं, केवल पारदर्शी सवाल और तर्क।"
                : "In most retail stores, service centres and online marketplaces, the person giving advice also profits from selling you a specific product or repair job. SahiDaam separates guidance from selling."}
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-[#2e443d]">
              {t.whyUs.principles.map((p) => (
                <li key={p.title} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#11392F]" />
                  <span>
                    <strong>{p.title}:</strong> {p.description}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#dce4de] bg-[#F7F1DF] shadow-sm">
              <Image
                src="/images/warranty-guidance.jpg"
                alt="Independent consumer protection illustration across home appliances"
                width={1200}
                height={750}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>

        <section className="rounded-3xl border border-[#e3eae5] bg-white p-8 sm:p-10 space-y-4">
          <div className="flex items-center gap-2.5 text-[#11392F]">
            <ShieldCheck className="h-6 w-6" />
            <h2 className="text-xl font-bold">
              {locale === "hi" ? "हम क्या नहीं करते (पारदर्शिता प्रतिबद्धता)" : "What we intentionally do not do"}
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3 text-sm text-[#4a5e57]">
            <div className="rounded-xl bg-[#f7faf8] p-4 border border-[#e4ede7]">
              {locale === "hi"
                ? "हम कोई बनावटी ग्राहक संख्या, रेटिंग, प्रमाणपत्र या नकली साझेदारी नहीं दिखाते।"
                : "We do not display fabricated customer statistics, fake testimonials, invented ratings or unverified partnerships."}
            </div>
            <div className="rounded-xl bg-[#f7faf8] p-4 border border-[#e4ede7]">
              {locale === "hi"
                ? "हम उत्पाद, स्पेयर पार्ट्स या डीलर एक्सटेंडेड वारंटी नहीं बेचते।"
                : "We do not sell inventory, spare parts or commissioned extended warranty plans."}
            </div>
            <div className="rounded-xl bg-[#f7faf8] p-4 border border-[#e4ede7]">
              {locale === "hi"
                ? "हम योग्य तकनीशियन द्वारा की जाने वाली ऑन-साइट सुरक्षा जाँच का विकल्प नहीं हैं।"
                : "We do not replace licensed on-site electrical, mechanical or safety inspections."}
            </div>
          </div>
          <div className="pt-4 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/ask">
                {t.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/become-advisor">{t.footer.becomeAdvisor}</Link>
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}

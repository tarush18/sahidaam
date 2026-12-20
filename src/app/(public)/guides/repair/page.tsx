"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { mockArticles } from "@/mocks/articles";
import { useLocale } from "@/hooks/use-locale";

export default function RepairGuidesPage() {
  const { locale, lt } = useLocale();
  const guides = mockArticles.filter((a) => a.type === "repair_guide");

  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "रिपेयर गाइड्स" : "Repair Guides"}
        title={
          locale === "hi"
            ? "रिपेयर कोटेशन और सर्विस बिल को समझें"
            : "Understand repair quotes and service bills"
        }
        subtitle={
          locale === "hi"
            ? "AC, वाहन और घरेलू उपकरणों की मरम्मत मंज़ूर करने से पहले पूछने योग्य ज़रूरी सवाल।"
            : "Key checks to review before authorising appliance repairs, gas refills or vehicle servicing job cards."
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <Link href="/guides" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#11392F] hover:underline">
          <ArrowLeft className="h-4 w-4" />
          {locale === "hi" ? "सभी गाइड्स पर लौटें" : "Back to all guides"}
        </Link>

        <div className="grid gap-6 md:grid-cols-2">
          {guides.map((article) => (
            <Link
              key={article.id}
              href={`/guides/${article.slug}`}
              className="sd-card sd-card-hover overflow-hidden flex flex-col"
            >
              {article.image ? (
                <Image
                  src={article.image}
                  alt={lt(article.title)}
                  width={720}
                  height={420}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div className="flex h-52 items-center justify-center bg-[#EAF6F0] text-[#11392F]">
                  <ShieldCheck className="h-12 w-12 opacity-60" />
                </div>
              )}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <Badge variant="mint">{lt(article.readTime)}</Badge>
                  <h2 className="text-lg font-bold text-[#11392F]">{lt(article.title)}</h2>
                  <p className="text-sm text-[#54665f]">{lt(article.summary)}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#11392F]">
                  {locale === "hi" ? "गाइड पढ़ें" : "Read guide"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

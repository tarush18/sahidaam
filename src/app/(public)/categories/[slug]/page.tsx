"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, HelpCircle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Button } from "@/components/ui/button";
import { mockCategories } from "@/mocks/categories";
import { mockArticles } from "@/mocks/articles";
import { useLocale } from "@/hooks/use-locale";

export default function CategoryDetailPage() {
  const params = useParams<{ slug: string }>();
  const { locale, lt } = useLocale();
  const category = mockCategories.find((c) => c.slug === params.slug);

  if (!category) notFound();

  const relatedArticles = mockArticles.filter((a) => a.categorySlug === category.slug);

  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "उत्पाद श्रेणी मार्गदर्शन" : "Category Advisory Guide"}
        title={lt(category.title)}
        subtitle={lt(category.fullDescription)}
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button asChild size="sm">
            <Link href={`/ask?category=${category.slug}`}>
              {locale === "hi" ? "सलाह अनुरोध करें" : "Ask About This Category"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button asChild size="sm" variant="outline" className="bg-white">
            <Link href="/quotation-check">
              {locale === "hi" ? "कोटेशन जाँचें" : "Check Quotation"}
            </Link>
          </Button>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#11392F] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {locale === "hi" ? "सभी श्रेणियों पर लौटें" : "Back to all categories"}
        </Link>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="sd-card p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-[#11392F]">
              <DynamicIcon name={category.icon} className="h-5 w-5" />
              <h2 className="text-base font-bold">
                {locale === "hi" ? "आम उपभोक्ता स्थितियाँ" : "Common situations we review"}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#495c55]">
              {category.commonSituations.map((s, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#11392F]" />
                  <span>{lt(s)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sd-card p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-[#11392F]">
              <FileText className="h-5 w-5" />
              <h2 className="text-base font-bold">
                {locale === "hi" ? "सहायक दस्तावेज़" : "Helpful documents to attach"}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#495c55]">
              {category.typicalDocuments.map((d, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F3C755]" />
                  <span>{lt(d)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sd-card p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-[#11392F]">
              <HelpCircle className="h-5 w-5" />
              <h2 className="text-base font-bold">
                {locale === "hi" ? "अक्सर पूछे जाने वाले सवाल" : "Typical consumer questions"}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-[#495c55]">
              {category.commonQuestions.map((q, idx) => (
                <li key={idx} className="rounded-xl bg-[#f6faf7] p-3 border border-[#e3ede7]">
                  {lt(q)}
                </li>
              ))}
            </ul>
          </div>

          <div className="sd-card p-6 space-y-3">
            <h2 className="text-base font-bold text-[#11392F]">
              {locale === "hi" ? "मुख्य जाँच बिंदु" : "Key independent checks"}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#495c55]">
              {category.keyChecks.map((k, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1d5e4d]" />
                  <span>{lt(k)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {relatedArticles.length > 0 ? (
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-[#11392F]">
              {locale === "hi" ? "संबंधित गाइड्स" : "Related guides"}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {relatedArticles.map((art) => (
                <Link
                  key={art.id}
                  href={`/guides/${art.slug}`}
                  className="sd-card sd-card-hover p-5 space-y-2"
                >
                  <p className="text-xs font-semibold text-[#1d5e4d]">{lt(art.publishedLabel)}</p>
                  <h3 className="text-base font-bold text-[#11392F]">{lt(art.title)}</h3>
                  <p className="text-sm text-[#54665f]">{lt(art.summary)}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {/* Internal Tool Links for Strong Topical Cluster */}
        <section className="rounded-2xl border border-[#d6e4dc] bg-[#EAF6F0] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#11392F]">
            {locale === "hi"
              ? `${lt(category.title)} के लिए उपयोगी इंटरएक्टिव टूल्स`
              : `Helpful tools for ${lt(category.title)} decisions`}
          </h2>
          <div className="grid gap-3 sm:grid-cols-3 text-sm">
            <Link
              href="/compare"
              className="rounded-xl border border-[#c7dfd2] bg-white p-4 font-semibold text-[#11392F] hover:border-[#11392F]/40 transition-colors"
            >
              {locale === "hi" ? "दो मॉडलों की तुलना करें →" : "Compare shortlisted models →"}
            </Link>
            <Link
              href="/quotation-check"
              className="rounded-xl border border-[#c7dfd2] bg-white p-4 font-semibold text-[#11392F] hover:border-[#11392F]/40 transition-colors"
            >
              {locale === "hi" ? "रिपेयर कोटेशन जाँचें →" : "Check repair quotation →"}
            </Link>
            <Link
              href="/repair-vs-replace"
              className="rounded-xl border border-[#c7dfd2] bg-white p-4 font-semibold text-[#11392F] hover:border-[#11392F]/40 transition-colors"
            >
              {locale === "hi" ? "रिपेयर बनाम रिप्लेस →" : "Repair vs replace calculator →"}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

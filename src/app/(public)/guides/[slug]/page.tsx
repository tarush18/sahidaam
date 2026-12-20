"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockArticles } from "@/mocks/articles";
import { useLocale } from "@/hooks/use-locale";

export default function ArticleDetailPage() {
  const params = useParams<{ slug: string }>();
  const { locale, lt } = useLocale();
  const article = mockArticles.find((a) => a.slug === params.slug);

  if (!article) notFound();

  return (
    <div>
      <PageHeader
        eyebrow={lt(article.publishedLabel)}
        title={lt(article.title)}
        subtitle={lt(article.summary)}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#4b5f57]">
          <Badge variant="outline">{lt(article.readTime)}</Badge>
          <span>{lt(article.authorLabel)}</span>
          <div className="flex gap-1.5">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="cream">{tag}</Badge>
            ))}
          </div>
        </div>
      </PageHeader>

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#11392F] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          {locale === "hi" ? "सभी गाइड्स पर लौटें" : "Back to guides"}
        </Link>

        {article.image ? (
          <div className="overflow-hidden rounded-3xl border border-[#e1e8e3] bg-[#F7F1DF]">
            <Image
              src={article.image}
              alt={lt(article.title)}
              width={1200}
              height={720}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>
        ) : null}

        <div className="space-y-8">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-xl font-bold text-[#11392F]">{lt(section.heading)}</h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-base leading-relaxed text-[#384c45]">
                  {lt(p)}
                </p>
              ))}
              {section.bullets ? (
                <ul className="space-y-2 pt-1 text-sm text-[#2f453d]">
                  {section.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#11392F]" />
                      <span>{lt(b)}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {article.checklist ? (
          <div className="rounded-2xl border border-[#cde0d5] bg-[#EAF6F0] p-6 space-y-3">
            <h3 className="text-base font-bold text-[#11392F]">
              {locale === "hi" ? "त्वरित उपभोक्ता चेकलिस्ट" : "Quick consumer checklist"}
            </h3>
            <ul className="grid gap-2.5 sm:grid-cols-2 text-sm text-[#283e36]">
              {article.checklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#11392F]" />
                  <span>{lt(item)}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="rounded-2xl border border-[#e3eae5] bg-white p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#11392F]">
              {locale === "hi" ? "क्या आपके पास ऐसा कोई कोटेशन है?" : "Holding a similar quote or decision?"}
            </p>
            <p className="text-xs text-[#54665f]">
              {locale === "hi"
                ? "हमारे डेमो कोटेशन टूल या सलाह फ़ॉर्म से अभ्यास करें।"
                : "Walk through our interactive quotation tool or demo advisory form."}
            </p>
          </div>
          <Button asChild size="sm">
            <Link href="/ask">
              {locale === "hi" ? "SahiDaam से पूछें" : "Ask SahiDaam"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </article>
    </div>
  );
}

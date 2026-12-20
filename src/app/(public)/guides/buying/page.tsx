"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { mockArticles } from "@/mocks/articles";
import { useLocale } from "@/hooks/use-locale";

export default function BuyingGuidesPage() {
  const { locale, lt } = useLocale();
  const guides = mockArticles.filter((a) => a.type === "buying_guide");

  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "खरीद गाइड्स" : "Buying Guides"}
        title={
          locale === "hi"
            ? "नया उत्पाद खरीदने से पहले व्यावहारिक जाँच"
            : "Practical buying checks before you pay"
        }
        subtitle={
          locale === "hi"
            ? "स्मार्टफोन, लैपटॉप, उपकरण और वारंटी चुनते समय ज़रूरी बिंदुओं पर आधारित लेख।"
            : "Clear checklists for comparing products, evaluating showroom offers and reading warranty fine print."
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
              ) : null}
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

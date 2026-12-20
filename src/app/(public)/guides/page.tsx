"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Play, Search, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { mockArticles } from "@/mocks/articles";
import { useLocale } from "@/hooks/use-locale";
import type { ArticleItem } from "@/types";
import { cn } from "@/lib/utils";

export default function GuidesPage() {
  const { t, locale, lt } = useLocale();
  const [filter, setFilter] = useState<"all" | ArticleItem["type"]>("all");
  const [query, setQuery] = useState("");

  const filtered = mockArticles.filter((a) => {
    const matchType = filter === "all" || a.type === filter;
    const text = `${a.title.en} ${a.title.hi} ${a.summary.en} ${a.summary.hi} ${a.tags.join(" ")}`.toLowerCase();
    return matchType && text.includes(query.trim().toLowerCase());
  });

  return (
    <div>
      <PageHeader
        eyebrow={t.contentSection.eyebrow}
        title={t.contentSection.title}
        subtitle={t.contentSection.subtitle}
      >
        <div className="flex flex-wrap gap-3 pt-1 text-xs font-semibold">
          <Link href="/guides/buying" className="rounded-full bg-white border border-[#d8dfd9] px-3.5 py-1.5 text-[#11392F] hover:bg-[#D4ECE1]">
            {locale === "hi" ? "खरीद गाइड्स →" : "Buying Guides →"}
          </Link>
          <Link href="/guides/repair" className="rounded-full bg-white border border-[#d8dfd9] px-3.5 py-1.5 text-[#11392F] hover:bg-[#D4ECE1]">
            {locale === "hi" ? "रिपेयर गाइड्स →" : "Repair Guides →"}
          </Link>
        </div>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: locale === "hi" ? "सभी" : "All" },
                { id: "buying_guide", label: locale === "hi" ? "खरीद गाइड" : "Buying Guides" },
                { id: "repair_guide", label: locale === "hi" ? "रिपेयर गाइड" : "Repair Guides" },
                { id: "awareness_post", label: locale === "hi" ? "जागरूकता पोस्ट" : "Awareness Posts" },
                { id: "reel", label: locale === "hi" ? "रील प्लेसहोल्डर" : "Reels" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  filter === tab.id
                    ? "bg-[#11392F] text-white"
                    : "border border-[#d5dfd9] bg-white text-[#11392F] hover:bg-[#EAF6F0]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7d76]" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={locale === "hi" ? "गाइड खोजें..." : "Search guides..."}
              className="pl-9"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.id}
              href={`/guides/${article.slug}`}
              className="sd-card sd-card-hover group flex flex-col overflow-hidden"
            >
              <div className="relative h-44 w-full overflow-hidden bg-[#F7F1DF]">
                {article.image ? (
                  <Image
                    src={article.image}
                    alt={lt(article.title)}
                    width={640}
                    height={400}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[#D4ECE1]/60 text-[#11392F]">
                    <ShieldCheck className="h-10 w-10 opacity-70" />
                  </div>
                )}
                {article.type === "reel" ? (
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#11392F] px-2.5 py-1 text-[11px] font-semibold text-[#F3C755]">
                    <Play className="h-3 w-3 fill-current" />
                    {t.contentSection.reelBadge}
                  </span>
                ) : null}
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#54665f]">
                    <Badge variant="mint">{lt(article.publishedLabel)}</Badge>
                    <span>{lt(article.readTime)}</span>
                  </div>
                  <h2 className="text-base font-bold text-[#11392F] leading-snug group-hover:underline">
                    {lt(article.title)}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#54665f]">
                    {lt(article.summary)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#11392F]">
                  {t.common.readArticle}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

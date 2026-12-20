"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { Input } from "@/components/ui/input";
import { mockCategories } from "@/mocks/categories";
import { useLocale } from "@/hooks/use-locale";
import type { CategoryItem } from "@/types";
import { cn } from "@/lib/utils";

export default function CategoriesPage() {
  const { t, locale, lt } = useLocale();
  const [group, setGroup] = useState<"all" | CategoryItem["group"]>("all");
  const [query, setQuery] = useState("");

  const filtered = mockCategories.filter((cat) => {
    const matchesGroup = group === "all" || cat.group === group;
    const text = `${cat.title.en} ${cat.title.hi} ${cat.shortDescription.en} ${cat.shortDescription.hi}`.toLowerCase();
    const matchesQuery = text.includes(query.trim().toLowerCase());
    return matchesGroup && matchesQuery;
  });

  return (
    <div>
      <PageHeader
        eyebrow={t.categoriesSection.eyebrow}
        title={t.categoriesSection.title}
        subtitle={t.categoriesSection.subtitle}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: t.categoriesSection.allFilter },
                { id: "electronics", label: t.categoriesSection.electronics },
                { id: "appliances", label: t.categoriesSection.appliances },
                { id: "vehicles", label: t.categoriesSection.vehicles },
                { id: "home", label: t.categoriesSection.home },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGroup(tab.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  group === tab.id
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
              placeholder={locale === "hi" ? "श्रेणी खोजें..." : "Search categories..."}
              className="pl-9"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="sd-card p-10 text-center text-sm text-[#54665f]">
            {locale === "hi"
              ? "कोई मिलती-जुलती श्रेणी नहीं मिली।"
              : "No matching categories found. Try clearing your search filter."}
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="sd-card sd-card-hover group flex flex-col justify-between p-6"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF6F0] text-[#11392F] group-hover:bg-[#F3C755] transition-colors">
                      <DynamicIcon name={category.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <h2 className="text-base font-bold text-[#11392F]">
                        {lt(category.title)}
                      </h2>
                      <span className="text-[11px] font-medium uppercase tracking-wide text-[#6b7e77]">
                        {category.group}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#54665f]">
                    {lt(category.shortDescription)}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#11392F]">
                  {t.categoriesSection.viewCategory}
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

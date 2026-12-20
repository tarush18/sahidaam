"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  HelpCircle,
  MessageSquareHeart,
  Play,
  RefreshCcw,
  Scale,
  ShieldCheck,
  Sparkles,
  UserCheck,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { FadeIn } from "@/components/shared/motion-primitives";
import { mockServices } from "@/mocks/services";
import { mockCategories } from "@/mocks/categories";
import { mockArticles } from "@/mocks/articles";
import { mockFaqs } from "@/mocks/faqs";
import { useLocale } from "@/hooks/use-locale";
import type { CategoryItem } from "@/types";
import { cn } from "@/lib/utils";

export function HomeContent() {
  const { t, locale, lt } = useLocale();
  const [categoryFilter, setCategoryFilter] = useState<"all" | CategoryItem["group"]>("all");

  const filteredCategories =
    categoryFilter === "all"
      ? mockCategories
      : mockCategories.filter((c) => c.group === categoryFilter);

  const principleIcons = [
    ShieldCheck,
    MessageSquareHeart,
    CheckCircle2,
    AlertCircle,
    ClipboardCheck,
    UserCheck,
  ];

  const featuredContent = mockArticles.slice(0, 4);

  return (
    <div className="bg-[#fcfaf4]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#e5dfd0] bg-[#F7F1DF]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="mint" className="bg-[#D4ECE1] text-[#11392F] px-3.5 py-1.5 text-xs">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.hero.badge}
            </Badge>

            <div className="space-y-3">
              <p className="font-devanagari text-2xl font-bold tracking-tight text-[#11392F] sm:text-3xl leading-[1.35]">
                {t.hero.taglineHi}
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-[#11392F] sm:text-4xl lg:text-[2.85rem] leading-[1.16]">
                {t.hero.headline}
              </h1>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#3e524b] sm:text-[17px]">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/ask">
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-white">
                <Link href="/quotation-check">
                  <FileSearch className="h-4 w-4" />
                  {t.hero.secondaryCta}
                </Link>
              </Button>
            </div>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-xs font-medium text-[#274038] sm:text-sm">
              {t.hero.trustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#11392F]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#dfd5bd] bg-[#F7F1DF] shadow-[0_24px_60px_-24px_rgba(17,57,47,0.28)]">
              <Image
                src="/images/hero-advisory.jpg"
                alt="Independent consumer advisor reviewing an itemized quotation with an Indian family"
                width={1200}
                height={900}
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM AWARENESS SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <FadeIn>
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1d5e4d]">
              {t.problems.eyebrow}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#11392F] sm:text-3xl leading-tight">
              {t.problems.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#54665f] sm:text-base">
              {t.problems.subtitle}
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.problems.items.map((item, idx) => (
            <FadeIn key={item.question} delay={idx * 0.04}>
              <div className="sd-card sd-card-hover flex h-full flex-col gap-3 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF2C8] text-[#11392F]">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold leading-snug text-[#11392F]">
                  {item.question}
                </h3>
                <p className="text-sm leading-relaxed text-[#54665f]">
                  {item.context}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE TOOLS QUICK STRIP */}
      <section className="border-y border-[#dbe7e0] bg-[#EAF6F0]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bcd8cb] bg-white/75 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1d5e4d]">
              <Sparkles className="h-3.5 w-3.5" />
              {locale === "hi" ? "मुफ़्त इंटरैक्टिव टूल्स" : "Free interactive tools"}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#11392F] sm:text-3xl">
              {locale === "hi" ? "अपना फैसला लेने से पहले खुद जाँचें" : "Check your options before you decide"}
            </h2>
            <p className="text-sm leading-relaxed text-[#54665f] sm:text-base">
              {locale === "hi"
                ? "प्रोडक्ट की तुलना करें, कोटेशन का खर्च समझें या जानें कि रिपेयर बेहतर है या नया खरीदना। शुरू करने के लिए कोई टूल चुनें।"
                : "Compare products, break down a quotation, or see whether repairing or replacing makes more sense. Choose a tool to get started."}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Link
              href="/compare"
              className="group flex items-start gap-4 rounded-2xl border border-[#cce0d5] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#11392F]/35 hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4ECE1] text-[#11392F]">
                <Scale className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#11392F] group-hover:underline">
                  {t.nav.compare}
                </h3>
                <p className="text-xs leading-relaxed text-[#54665f]">
                  {locale === "hi"
                    ? "अपनी प्राथमिकता के आधार पर मॉडलों की आमने-सामने तुलना करें।"
                    : "Side-by-side spec, warranty and feature comparison builder."}
                </p>
                <span className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#1d5e4d]">
                  {locale === "hi" ? "टूल खोलें" : "Open tool"}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>

            <Link
              href="/quotation-check"
              className="group flex items-start gap-4 rounded-2xl border border-[#cce0d5] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#11392F]/35 hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3C755]/45 text-[#11392F]">
                <FileSearch className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#11392F] group-hover:underline">
                  {t.nav.quotation}
                </h3>
                <p className="text-xs leading-relaxed text-[#54665f]">
                  {locale === "hi"
                    ? "पार्ट्स, लेबर और टैक्स जोड़ें और कई कोटेशन की तुलना करें।"
                    : "Itemize parts, labour and taxes to compare multiple quotes."}
                </p>
                <span className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#1d5e4d]">
                  {locale === "hi" ? "टूल खोलें" : "Open tool"}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>

            <Link
              href="/repair-vs-replace"
              className="group flex items-start gap-4 rounded-2xl border border-[#cce0d5] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#11392F]/35 hover:shadow-md"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F1DF] text-[#11392F]">
                <RefreshCcw className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#11392F] group-hover:underline">
                  {t.nav.repairReplace}
                </h3>
                <p className="text-xs leading-relaxed text-[#54665f]">
                  {locale === "hi"
                    ? "उम्र, रिपेयर खर्च और नई कीमत की पारदर्शी तुलना देखें।"
                    : "Transparent cost framing across age, warranty and repair quote."}
                </p>
                <span className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#1d5e4d]">
                  {locale === "hi" ? "टूल खोलें" : "Open tool"}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1d5e4d]">
              {t.servicesSection.eyebrow}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-[#11392F] sm:text-3xl">
              {t.servicesSection.title}
            </h2>
            <p className="text-sm leading-relaxed text-[#54665f] sm:text-base">
              {t.servicesSection.subtitle}
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit">
            <Link href="/services">
              {t.servicesSection.viewAll}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {mockServices.map((service, idx) => (
            <FadeIn key={service.id} delay={idx * 0.03}>
              <Link
                href={`/services/${service.slug}`}
                className="sd-card sd-card-hover group flex h-full flex-col justify-between p-6"
              >
                <div className="space-y-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4ECE1] text-[#11392F] transition-colors group-hover:bg-[#11392F] group-hover:text-[#F3C755]">
                    <DynamicIcon name={service.icon} className="h-5 w-5" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base font-bold leading-snug text-[#11392F]">
                      {lt(service.title)}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#54665f]">
                      {lt(service.shortDescription)}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-end border-t border-[#eef2ef] pt-4 text-xs font-semibold text-[#11392F]">
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    {t.servicesSection.learnMore}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 5. PRODUCT CATEGORIES SECTION */}
      <section className="border-y border-[#e7e2d3] bg-[#F7F1DF]/65">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1d5e4d]">
                {t.categoriesSection.eyebrow}
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-[#11392F] sm:text-3xl">
                {t.categoriesSection.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#54665f] sm:text-base">
                {t.categoriesSection.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Category filter">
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
                  role="tab"
                  aria-selected={categoryFilter === tab.id}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer",
                    categoryFilter === tab.id
                      ? "bg-[#11392F] text-white"
                      : "border border-[#d8d0ba] bg-white text-[#11392F] hover:bg-[#D4ECE1]/60"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCategories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="sd-card sd-card-hover group flex flex-col justify-between p-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF6F0] text-[#11392F] group-hover:bg-[#F3C755] transition-colors">
                    <DynamicIcon name={category.icon} className="h-5 w-5" />
                  </span>
                  <div className="space-y-1.5 min-w-0">
                    <h3 className="text-sm font-bold text-[#11392F]">
                      {lt(category.title)}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#54665f]">
                      {lt(category.shortDescription)}
                    </p>
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#11392F]">
                  {t.categoriesSection.viewCategory}
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button asChild variant="outline" className="bg-white">
              <Link href="/categories">{t.categoriesSection.viewAll}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1d5e4d]">
            {t.howItWorks.eyebrow}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-[#11392F] sm:text-3xl">
            {t.howItWorks.title}
          </h2>
          <p className="text-sm leading-relaxed text-[#54665f] sm:text-base">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.howItWorks.steps.map((step, idx) => (
            <FadeIn key={step.number} delay={idx * 0.06}>
              <div className="relative h-full rounded-2xl border border-[#dce6e0] bg-white p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#11392F] text-sm font-bold text-[#F3C755]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-base font-bold text-[#11392F]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#54665f]">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* 7. WHY CHOOSE SAHIDAAM */}
      <section className="bg-[#11392F] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4 space-y-4">
              <Badge variant="gold" className="bg-[#F3C755] text-[#11392F] border-0">
                {t.whyUs.eyebrow}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl leading-tight">
                {t.whyUs.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#cfe2da]">
                {t.whyUs.subtitle}
              </p>
              <div className="rounded-2xl border border-[#2d6958] bg-[#0e2f26] p-5">
                <p className="text-sm font-semibold text-[#F3C755]">
                  {t.whyUs.coreLine}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#cde0d8]">
                  {locale === "hi"
                    ? "कोई नकली रिव्यू नहीं। कोई बनावटी ग्राहक संख्या नहीं। कोई प्रायोजित सुझाव नहीं।"
                    : "No fabricated ratings. No invented customer counts. No sponsored brand pushes."}
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {t.whyUs.principles.map((principle, idx) => {
                const Icon = principleIcons[idx % principleIcons.length];
                return (
                  <div
                    key={principle.title}
                    className="rounded-2xl border border-[#25594b] bg-[#164438] p-5 space-y-2.5"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D4ECE1] text-[#11392F]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="text-base font-semibold text-white">
                      {principle.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#cde0d8]">
                      {principle.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. REAL-LIFE ILLUSTRATIVE SCENARIOS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#11392F] sm:text-3xl">
            {t.scenarios.title}
          </h2>
          <p className="text-sm leading-relaxed text-[#54665f] sm:text-base">
            {t.scenarios.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Primary AC Scenario Card */}
          <div className="sd-card overflow-hidden lg:col-span-7 grid md:grid-cols-1">
            <div className="overflow-hidden border-b border-[#e4ebe6] bg-[#D4ECE1]">
              <Image
                src="/images/ac-scenario.jpg"
                alt="Homeowner inspecting an AC repair quotation carefully"
                width={1200}
                height={800}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="h-56 w-full object-cover sm:h-64"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="mint">Air Conditioners</Badge>
              </div>
              <h3 className="text-xl font-bold text-[#11392F] leading-snug">
                {t.scenarios.acTitle}
              </h3>
              <p className="text-sm leading-relaxed text-[#54665f]">
                {t.scenarios.acSummary}
              </p>
              <div className="space-y-3 border-t border-[#eef2ef] pt-4">
                {t.scenarios.acSteps.map((step) => (
                  <div key={step.label} className="rounded-xl bg-[#f7faf8] p-3.5 border border-[#e5ede8]">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#11392F]">
                      {step.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#42554e]">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline">
                <Link href="/quotation-check">
                  {t.scenarios.tryToolCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Secondary Buying Scenario Card */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="sd-card overflow-hidden flex-1 flex flex-col">
              <div className="overflow-hidden border-b border-[#e4ebe6] bg-[#F7F1DF]">
                <Image
                  src="/images/buying-advice.jpg"
                  alt="Independent comparison of smartphones and laptops on a balanced scale"
                  width={1200}
                  height={800}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="h-48 w-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="mint">Mobile Phones</Badge>
                  </div>
                  <h3 className="text-lg font-bold text-[#11392F] leading-snug">
                    {t.scenarios.buyTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#54665f]">
                    {t.scenarios.buySummary}
                  </p>
                  <div className="space-y-2.5 pt-2">
                    {t.scenarios.buySteps.map((s) => (
                      <div key={s.label} className="rounded-xl bg-[#FCF8EC] border border-[#ebe2c9] p-3">
                        <p className="text-xs font-bold text-[#11392F]">{s.label}</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#54665f]">{s.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <Button asChild variant="outline" className="w-full mt-2">
                  <Link href="/compare">{t.nav.compare}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. EDUCATIONAL CONTENT SECTION */}
      <section className="border-y border-[#e3eae5] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1d5e4d]">
                {t.contentSection.eyebrow}
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-[#11392F] sm:text-3xl">
                {t.contentSection.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#54665f] sm:text-base">
                {t.contentSection.subtitle}
              </p>
            </div>
            <Button asChild variant="outline" className="w-fit">
              <Link href="/guides">{t.contentSection.viewAll}</Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredContent.map((article) => (
              <Link
                key={article.id}
                href={`/guides/${article.slug}`}
                className="sd-card sd-card-hover group flex flex-col overflow-hidden"
              >
                <div className="relative h-40 w-full overflow-hidden bg-[#F7F1DF]">
                  {article.image ? (
                    <Image
                      src={article.image}
                      alt={lt(article.title)}
                      width={640}
                      height={400}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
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
                <div className="flex flex-1 flex-col justify-between p-5 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#54665f]">
                      <span className="font-semibold text-[#11392F]">
                        {article.type === "awareness_post"
                          ? t.contentSection.postBadge
                          : article.type === "reel"
                          ? t.contentSection.reelBadge
                          : t.contentSection.guideBadge}
                      </span>
                      <span>{lt(article.readTime)}</span>
                    </div>
                    <h3 className="text-sm font-bold leading-snug text-[#11392F] group-hover:underline">
                      {lt(article.title)}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#54665f] line-clamp-3">
                      {lt(article.summary)}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#11392F]">
                    {t.common.readArticle}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1d5e4d]">
            {t.faqSection.eyebrow}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-[#11392F] sm:text-3xl">
            {t.faqSection.title}
          </h2>
          <p className="text-sm leading-relaxed text-[#54665f] sm:text-base">
            {t.faqSection.subtitle}
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {mockFaqs.slice(0, 6).map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger>{lt(faq.question)}</AccordionTrigger>
              <AccordionContent>{lt(faq.answer)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/faqs">{t.faqSection.viewAll}</Link>
          </Button>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="overflow-hidden rounded-3xl bg-[#11392F] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="mx-auto max-w-2xl space-y-5">
            <p className="font-devanagari text-2xl font-bold text-[#F3C755] sm:text-3xl leading-[1.35]">
              {t.finalCta.titleHi}
            </p>
            <h2 className="text-xl font-semibold text-white sm:text-2xl">
              {t.finalCta.titleEn}
            </h2>
            <p className="text-sm leading-relaxed text-[#d1e4dc] sm:text-base">
              {t.finalCta.subtitle}
            </p>
            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <Button asChild size="lg" variant="gold" className="w-full sm:w-auto">
                <Link href="/ask">
                  {t.finalCta.button}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-[#3a7a68] bg-transparent text-white hover:bg-[#1a5143] hover:text-white"
              >
                <Link href="/compare">{t.finalCta.secondary}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

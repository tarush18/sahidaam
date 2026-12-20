"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X, ChevronRight } from "lucide-react";
import { SahiDaamLogo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { t, locale, toggleLocale } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/services", label: t.nav.services },
    { href: "/categories", label: t.nav.categories },
    { href: "/how-it-works", label: t.nav.howItWorks },
    { href: "/guides", label: t.nav.guides },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e1e8e3] bg-[#fcfaf4]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <SahiDaamLogo />

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors",
                isActive(item.href)
                  ? "bg-[#D4ECE1] text-[#11392F] font-semibold"
                  : "text-[#354842] hover:bg-[#EAF6F0] hover:text-[#11392F]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language between Hindi and English"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#d4ded8] bg-white px-3 text-xs font-semibold text-[#11392F] transition-colors hover:bg-[#EAF6F0] cursor-pointer whitespace-nowrap"
          >
            <Globe className="h-3.5 w-3.5 text-[#11392F]" />
            <span>{locale === "en" ? "हिंदी" : "English"}</span>
          </button>

          <Button asChild size="sm" className="h-10 px-4 text-[13.5px]">
            <Link href="/ask">{t.nav.getAdvice}</Link>
          </Button>
        </div>

        {/* Tablet/Mobile Right Controls */}
        <div className="flex items-center gap-2 xl:hidden">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#d4ded8] bg-white px-2.5 text-xs font-semibold text-[#11392F] lg:hidden cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{locale === "en" ? "हिंदी" : "EN"}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4ded8] bg-white text-[#11392F] hover:bg-[#EAF6F0] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen ? (
        <div className="border-t border-[#e1e8e3] bg-white xl:hidden">
          <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
            <nav className="grid gap-1 sm:grid-cols-2" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-[#D4ECE1] text-[#11392F] font-semibold"
                      : "text-[#293d37] hover:bg-[#F7F1DF]"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </Link>
              ))}
            </nav>

            <div className="border-t border-[#edf2ee] pt-4">
              <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-[#54665f]">
                {t.nav.tools}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <Link
                  href="/compare"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[#F7F1DF] px-3 py-2 font-medium text-[#11392F]"
                >
                  {t.nav.compare}
                </Link>
                <Link
                  href="/quotation-check"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[#F7F1DF] px-3 py-2 font-medium text-[#11392F]"
                >
                  {t.nav.quotation}
                </Link>
                <Link
                  href="/repair-vs-replace"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[#F7F1DF] px-3 py-2 font-medium text-[#11392F]"
                >
                  {t.nav.repairReplace}
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <Button asChild className="w-full" onClick={() => setMobileOpen(false)}>
                <Link href="/ask">{t.nav.getAdvice}</Link>
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

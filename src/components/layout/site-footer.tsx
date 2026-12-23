"use client";

import Link from "next/link";
import { SahiDaamLogo } from "@/components/shared/logo";
import { siteConfig } from "@/config/site";
import { mockServices } from "@/mocks/services";
import { mockCategories } from "@/mocks/categories";
import { useLocale } from "@/hooks/use-locale";

export function SiteFooter() {
  const { t, lt } = useLocale();

  return (
    <footer className="border-t border-[#0f3027] bg-[#11392F] text-[#eaf3ef]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <SahiDaamLogo inverted showTagline />
            <p className="text-sm font-medium text-[#F3C755]">
              {siteConfig.taglineHi}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#cfe2da]">
              {t.footer.intro}
            </p>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow SahiDaam on Instagram"
              className="inline-flex w-fit items-center gap-2.5 rounded-xl border border-[#2d6d5c] bg-[#1a5143] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#F3C755]/60 hover:text-[#F3C755]"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-5 w-5 shrink-0"
              >
                <defs>
                  <radialGradient id="sd-ig-grad" cx="30%" cy="107%" r="150%">
                    <stop offset="0%" stopColor="#fdf497" />
                    <stop offset="5%" stopColor="#fdf497" />
                    <stop offset="45%" stopColor="#fd5949" />
                    <stop offset="60%" stopColor="#d6249f" />
                    <stop offset="90%" stopColor="#285AEB" />
                  </radialGradient>
                </defs>
                <rect width="24" height="24" rx="6" fill="url(#sd-ig-grad)" />
                <rect
                  x="5.5"
                  y="5.5"
                  width="13"
                  height="13"
                  rx="3.8"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.7"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3.2"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.7"
                />
                <circle cx="15.8" cy="8.2" r="1" fill="#FFFFFF" />
              </svg>
              <span>@sahidaam.in</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-semibold text-white">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5 text-sm text-[#cfe2da]">
              <li><Link href="/about" className="hover:text-[#F3C755] transition-colors">{t.nav.about}</Link></li>
              <li><Link href="/how-it-works" className="hover:text-[#F3C755] transition-colors">{t.nav.howItWorks}</Link></li>
              <li><Link href="/guides" className="hover:text-[#F3C755] transition-colors">{t.nav.guides}</Link></li>
              <li><Link href="/faqs" className="hover:text-[#F3C755] transition-colors">FAQs</Link></li>
              <li><Link href="/compare" className="hover:text-[#F3C755] transition-colors">{t.nav.compare}</Link></li>
              <li><Link href="/quotation-check" className="hover:text-[#F3C755] transition-colors">{t.nav.quotation}</Link></li>
              <li><Link href="/repair-vs-replace" className="hover:text-[#F3C755] transition-colors">{t.nav.repairReplace}</Link></li>
              <li><Link href="/become-advisor" className="hover:text-[#F3C755] transition-colors">{t.footer.becomeAdvisor}</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-semibold text-white">{t.footer.servicesTitle}</h4>
            <ul className="space-y-2.5 text-sm text-[#cfe2da]">
              {mockServices.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#F3C755] transition-colors"
                  >
                    {lt(service.title)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="text-[#F3C755] font-medium hover:underline">
                  {t.servicesSection.viewAll} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories & Contact */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-white">{t.footer.categoriesTitle}</h4>
              <div className="flex flex-wrap gap-1.5">
                {mockCategories.slice(0, 7).map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categories/${cat.slug}`}
                    className="rounded-lg bg-[#1a5143] px-2.5 py-1 text-xs text-[#e1f1ea] hover:bg-[#236957] transition-colors"
                  >
                    {lt(cat.title)}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3 text-sm text-[#cfe2da]">
              <h4 className="text-sm font-semibold text-white">{t.nav.tools}</h4>
              <ul className="space-y-2.5">
                <li><Link href="/compare" className="hover:text-[#F3C755] transition-colors">{t.nav.compare}</Link></li>
                <li><Link href="/quotation-check" className="hover:text-[#F3C755] transition-colors">{t.nav.quotation}</Link></li>
                <li><Link href="/repair-vs-replace" className="hover:text-[#F3C755] transition-colors">{t.nav.repairReplace}</Link></li>
                <li><Link href="/ask" className="hover:text-[#F3C755] transition-colors">{t.nav.getAdvice}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-[#1e4d41] pt-6 text-xs text-[#b7d1c7] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              {t.nav.contact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

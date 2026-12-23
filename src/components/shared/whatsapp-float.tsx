"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "@/hooks/use-locale";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { mockCategories } from "@/mocks/categories";
import { mockServices } from "@/mocks/services";
import { cn } from "@/lib/utils";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.42 1.31-1.97 1.39-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.91 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.13.07.75-.17 1.43z" />
    </svg>
  );
}

export { WhatsAppIcon };

export function WhatsAppFloat() {
  const pathname = usePathname();
  const { locale } = useLocale();

  const buildContextMessage = () => {
    if (pathname.startsWith("/services/")) {
      const slug = pathname.split("/")[2];
      const srv = mockServices.find((s) => s.slug === slug);
      if (srv) {
        return locale === "hi"
          ? `नमस्ते SahiDaam! मुझे "${srv.title.hi}" के बारे में सलाह चाहिए।`
          : `Namaste SahiDaam! I need advice about "${srv.title.en}".`;
      }
    }
    if (pathname.startsWith("/categories/")) {
      const slug = pathname.split("/")[2];
      const cat = mockCategories.find((c) => c.slug === slug);
      if (cat) {
        return locale === "hi"
          ? `नमस्ते SahiDaam! मुझे "${cat.title.hi}" से जुड़ा एक सवाल पूछना है।`
          : `Namaste SahiDaam! I have a question regarding "${cat.title.en}".`;
      }
    }
    if (pathname === "/quotation-check") {
      return locale === "hi"
        ? "नमस्ते SahiDaam! मुझे अपना रिपेयर/सर्विस कोटेशन चेक कराना है।"
        : "Namaste SahiDaam! I would like you to review my repair/service quotation.";
    }
    if (pathname === "/compare") {
      return locale === "hi"
        ? "नमस्ते SahiDaam! मैं दो उत्पादों में से सही चुनने में मदद चाहता हूँ।"
        : "Namaste SahiDaam! I need help comparing products before buying.";
    }
    if (pathname === "/repair-vs-replace") {
      return locale === "hi"
        ? "नमस्ते SahiDaam! मैं समझना चाहता हूँ कि रिपेयर कराऊँ या नया लूँ।"
        : "Namaste SahiDaam! I need help deciding whether to repair or replace.";
    }
    return locale === "hi"
      ? "नमस्ते SahiDaam! मुझे खर्च करने से पहले एक स्वतंत्र सलाह चाहिए।"
      : "Namaste SahiDaam! I would like independent advice before spending.";
  };

  if (pathname === "/ask") return null;

  const href = getWhatsAppUrl(buildContextMessage());
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={locale === "hi" ? "WhatsApp पर पूछें" : "Ask SahiDaam on WhatsApp"}
      className={cn(
        "group fixed bottom-5 right-4 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#11392F] px-3.5 py-3 text-white shadow-[0_12px_32px_-8px_rgba(17,57,47,0.45)] ring-1 ring-[#F3C755]/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0b261f] sm:bottom-6 sm:right-6"
      )}
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
        <WhatsAppIcon className="h-4.5 w-4.5" />
      </span>
      <span className="hidden text-xs font-semibold tracking-tight text-[#F7F1DF] sm:inline whitespace-nowrap">
        {locale === "hi" ? "WhatsApp पर पूछें" : "Ask on WhatsApp"}
      </span>
    </a>
  );
}

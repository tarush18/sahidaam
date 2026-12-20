"use client";

import { PageHeader } from "@/components/shared/page-header";
import { QuotationCheckerTool } from "@/features/quotations/quotation-checker";
import { useLocale } from "@/hooks/use-locale";

export default function QuotationCheckPage() {
  const { locale } = useLocale();
  return (
    <div>
      <PageHeader
        eyebrow={locale === "hi" ? "कोटेशन जाँच" : "Check My Quotation"}
        title={
          locale === "hi"
            ? "बिल की फ़ोटो डालें और छूटे हुए खर्च तुरंत पहचानें"
            : "Upload your quote & spot missing details before you pay"
        }
        subtitle={
          locale === "hi"
            ? "बिना लंबी टाइपिंग के रेड-फ़्लैग चेकलिस्ट देखें, WhatsApp के लिए सवाल कॉपी करें और सीधे विशेषज्ञ जाँच का अनुरोध करें।"
            : "Spot missing warranty, leak-test or add-on clarity in seconds, copy ready-to-ask questions, and send the quote straight for independent expert review."
        }
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <QuotationCheckerTool />
      </section>
    </div>
  );
}

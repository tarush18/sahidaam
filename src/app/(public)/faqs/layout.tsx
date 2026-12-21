import { JsonLd } from "@/components/shared/json-ld";
import { mockFaqs } from "@/mocks/faqs";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Frequently Asked Questions About SahiDaam",
  description:
    "Find clear answers about SahiDaam's independent buying advice, quotation checks, repair-vs-replace guidance, warranty clarity and consultation process.",
  path: "/faqs",
  keywords: [
    "SahiDaam FAQ",
    "independent consumer advisor India",
    "repair quotation review questions",
    "repair or replace FAQ",
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  const publicFaqs = mockFaqs.filter((faq) => faq.id !== "faq-7");

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "FAQs", path: "/faqs" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: publicFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question.en,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer.en,
              },
            })),
          },
        ]}
      />
      {children}
    </>
  );
}

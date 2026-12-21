import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "How SahiDaam Consumer Advice Works",
  description:
    "See how to share your purchase or repair concern, provide relevant details and receive structured independent guidance before spending.",
  path: "/how-it-works",
  keywords: [
    "how consumer advice works",
    "independent purchase review",
    "repair quotation guidance process",
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "How It Works", path: "/how-it-works" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to Get Independent Buying or Repair Advice with SahiDaam",
            description:
              "Four simple steps to verify a repair quotation or compare products before spending money in India.",
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Share Your Problem",
                text: "Pick the advisory service you need — buying advice, product comparison, quotation verification, warranty review or repair-vs-replace guidance.",
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Provide Relevant Details",
                text: "Share your city, budget or quote amount, short question and attach supporting bills or screenshots when relevant.",
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Receive Independent Advice",
                text: "A human advisor reviews your inputs, flags unclear or optional expenses, and prepares practical questions to ask.",
              },
              {
                "@type": "HowToStep",
                position: 4,
                name: "Make an Informed Decision",
                text: "Use the clear summary and trade-off comparison to decide confidently — your money, your choice.",
              },
            ],
          },
        ]}
      />
      {children}
    </>
  );
}

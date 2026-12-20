import type { Metadata } from "next";
import { HomeContent } from "@/components/public/home-sections";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "SahiDaam — Independent Buying & Repair Advice in India",
  description:
    "Compare products, verify repair quotations, understand warranties and decide whether to repair or replace before you spend.",
  path: "/",
  keywords: [
    "independent buying advice India",
    "repair quotation check",
    "product comparison",
    "repair or replace",
    "consumer advisory India",
  ],
});

export default function HomePage() {
  return <HomeContent />;
}

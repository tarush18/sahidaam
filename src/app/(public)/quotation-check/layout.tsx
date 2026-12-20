import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Repair Quotation Checker — Review Parts, Labour & Tax",
  description: "Break down repair and service quotations by parts, labour, additional charges, warranty and tax before approving the work.",
  path: "/quotation-check",
  keywords: ["repair quotation checker", "service estimate review", "repair bill check India", "labour charge calculator"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

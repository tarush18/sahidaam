import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Consumer Advisory Services — Buying, Repair & Warranty",
  description: "Explore independent buying advice, product comparison, quotation checks, fair-price guidance, warranty review and repair-vs-replace support.",
  path: "/services",
  keywords: ["consumer advisory services", "buying advice India", "repair quote review", "warranty guidance"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

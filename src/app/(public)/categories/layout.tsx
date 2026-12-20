import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Product & Repair Advice by Category",
  description: "Find practical buying and repair guidance for phones, laptops, TVs, ACs, refrigerators, washing machines, vehicles and home services.",
  path: "/categories",
  keywords: ["product buying guides India", "appliance repair advice", "electronics comparison", "vehicle service quote"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

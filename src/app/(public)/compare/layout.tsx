import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Product Comparison Tool — Compare Specs, Price & Warranty",
  description: "Compare up to four products side by side across quoted price, specifications, warranty and the features that matter to your usage.",
  path: "/compare",
  keywords: ["product comparison tool India", "compare product specs", "compare warranty and price"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

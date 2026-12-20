import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Consumer Buying & Repair Guides for India",
  description: "Read practical guides for comparing products, checking repair quotations, understanding warranties and avoiding unnecessary service costs.",
  path: "/guides",
  keywords: ["consumer guides India", "buying guides", "repair guides", "quotation checklist"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

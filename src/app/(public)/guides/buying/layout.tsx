import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Buying Guides — Compare Products Before You Buy",
  description: "Use independent product buying guides to compare real usage, warranty, repairability, service support and total ownership cost.",
  path: "/guides/buying",
  keywords: ["product buying guides India", "compare products before buying", "electronics buying advice"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

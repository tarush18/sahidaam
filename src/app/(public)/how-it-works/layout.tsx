import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "How SahiDaam Consumer Advice Works",
  description: "See how to share your purchase or repair concern, provide relevant details and receive structured independent guidance before spending.",
  path: "/how-it-works",
  keywords: ["how consumer advice works", "independent purchase review", "repair quotation guidance process"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

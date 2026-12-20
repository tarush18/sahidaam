import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Become a SahiDaam Consumer Advisor",
  description: "Apply to contribute practical, independent guidance across product buying, repair quotations, warranties and consumer decisions.",
  path: "/become-advisor",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

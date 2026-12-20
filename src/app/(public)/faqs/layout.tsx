import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Frequently Asked Questions About SahiDaam",
  description: "Find clear answers about SahiDaam's independent advice, quotation reviews, repair-vs-replace guidance, scope and consultation process.",
  path: "/faqs",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

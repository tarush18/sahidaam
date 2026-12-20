import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Request Independent Buying or Repair Advice",
  description: "Share your product purchase, repair quotation, servicing or warranty concern and organize the details needed for independent advice.",
  path: "/ask",
  keywords: ["ask consumer advisor", "buying consultation India", "repair quotation advice"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

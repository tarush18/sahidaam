import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Repair Guides — Check Quotes & Service Costs",
  description: "Learn how to review repair estimates, question unclear charges, verify warranties and decide whether an appliance is worth repairing.",
  path: "/guides/repair",
  keywords: ["repair guides India", "repair estimate check", "appliance repair quotation", "repair or replace"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Repair or Replace Calculator for Appliances",
  description: "Compare appliance age, repair cost, original price, replacement estimate and warranty to frame a repair-versus-replace decision.",
  path: "/repair-vs-replace",
  keywords: ["repair or replace calculator", "appliance repair decision", "AC repair or replace", "repair cost ratio"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

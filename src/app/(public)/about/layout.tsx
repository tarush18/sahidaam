import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "About SahiDaam — Independent Consumer Advice",
  description: "Learn how SahiDaam helps Indian households evaluate purchases, repair quotations, warranties and servicing without seller pressure.",
  path: "/about",
  keywords: ["about SahiDaam", "independent consumer advisor India", "unbiased buying advice"],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

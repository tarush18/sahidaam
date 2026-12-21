import { JsonLd } from "@/components/shared/json-ld";
import { mockCategories } from "@/mocks/categories";
import { absoluteUrl, breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Product & Repair Advice by Category",
  description:
    "Find practical buying and repair guidance for phones, laptops, TVs, ACs, refrigerators, washing machines, RO purifiers, cars, bikes and electrical services.",
  path: "/categories",
  keywords: [
    "product buying guides India",
    "appliance repair advice",
    "electronics comparison India",
    "vehicle service quote check",
    "electrical wiring quotation",
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Categories", path: "/categories" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "SahiDaam Consumer Advice Categories",
            itemListElement: mockCategories.map((category, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: category.title.en,
              url: absoluteUrl(`/categories/${category.slug}`),
            })),
          },
        ]}
      />
      {children}
    </>
  );
}

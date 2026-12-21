import { JsonLd } from "@/components/shared/json-ld";
import { mockServices } from "@/mocks/services";
import { absoluteUrl, breadcrumbJsonLd, createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Consumer Advisory Services — Buying, Repair & Warranty",
  description:
    "Explore independent buying advice, product comparison, quotation checks, fair-price guidance, warranty review and repair-vs-replace support in India.",
  path: "/services",
  keywords: [
    "consumer advisory services India",
    "buying advice India",
    "repair quote review",
    "warranty guidance",
    "second hand buying checklist",
  ],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "SahiDaam Independent Advisory Services",
            itemListElement: mockServices.map((service, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: service.title.en,
              url: absoluteUrl(`/services/${service.slug}`),
            })),
          },
        ]}
      />
      {children}
    </>
  );
}

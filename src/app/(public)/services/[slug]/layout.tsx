import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { mockServices } from "@/mocks/services";
import { absoluteUrl, breadcrumbJsonLd, createMetadata } from "@/lib/seo";

type Props = { children: React.ReactNode; params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return mockServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = mockServices.find((item) => item.slug === slug);
  if (!service) notFound();

  return createMetadata({
    title: `${service.title.en} — Independent Consumer Guidance | SahiDaam`,
    description: service.shortDescription.en,
    path: `/services/${service.slug}`,
    keywords: [service.title.en, "consumer advice India", "independent buying and repair guidance"],
  });
}

export default async function Layout({ children, params }: Props) {
  const { slug } = await params;
  const service = mockServices.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title.en, path: `/services/${service.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title.en,
            alternateName: service.title.hi,
            description: service.fullDescription.en,
            url: absoluteUrl(`/services/${service.slug}`),
            provider: { "@type": "Organization", name: "SahiDaam", url: absoluteUrl("/") },
            areaServed: { "@type": "Country", name: "India" },
            serviceType: service.title.en,
          },
        ]}
      />
      {children}
    </>
  );
}

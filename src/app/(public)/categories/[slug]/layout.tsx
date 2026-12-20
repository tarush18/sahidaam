import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { mockCategories } from "@/mocks/categories";
import { absoluteUrl, breadcrumbJsonLd, createMetadata } from "@/lib/seo";

type Props = { children: React.ReactNode; params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return mockCategories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = mockCategories.find((item) => item.slug === slug);
  if (!category) notFound();
  const description = `${category.shortDescription.en} Explore practical buying, repair, warranty and quotation checks for Indian consumers.`;

  return createMetadata({
    title: `${category.title.en} Buying & Repair Advice | SahiDaam`,
    description: description.length > 160 ? `${description.slice(0, 157).trimEnd()}...` : description,
    path: `/categories/${category.slug}`,
    keywords: [`${category.title.en} buying advice`, `${category.title.en} repair guidance`, "consumer advice India"],
  });
}

export default async function Layout({ children, params }: Props) {
  const { slug } = await params;
  const category = mockCategories.find((item) => item.slug === slug);
  if (!category) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Categories", path: "/categories" },
            { name: category.title.en, path: `/categories/${category.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${category.title.en} Buying & Repair Advice`,
            description: category.fullDescription.en,
            url: absoluteUrl(`/categories/${category.slug}`),
            inLanguage: ["en-IN", "hi-IN"],
            about: { "@type": "Thing", name: category.title.en },
          },
        ]}
      />
      {children}
    </>
  );
}

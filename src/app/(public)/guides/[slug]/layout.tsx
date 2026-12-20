import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { mockArticles } from "@/mocks/articles";
import { absoluteUrl, breadcrumbJsonLd, createMetadata } from "@/lib/seo";

type Props = { children: React.ReactNode; params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return mockArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = mockArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return createMetadata({
    title: article.title.en,
    description: article.summary.en,
    path: `/guides/${article.slug}`,
    keywords: article.tags,
    image: article.image,
    type: "article",
  });
}

export default async function Layout({ children, params }: Props) {
  const { slug } = await params;
  const article = mockArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: article.title.en, path: `/guides/${article.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title.en,
            description: article.summary.en,
            image: article.image ? absoluteUrl(article.image) : absoluteUrl("/opengraph-image"),
            mainEntityOfPage: absoluteUrl(`/guides/${article.slug}`),
            inLanguage: ["en-IN", "hi-IN"],
            author: { "@type": "Organization", name: "SahiDaam Editorial Team" },
            publisher: {
              "@type": "Organization",
              name: "SahiDaam",
              logo: { "@type": "ImageObject", url: absoluteUrl("/images/sahidaam-logo.png") },
            },
            keywords: article.tags.join(", "),
          },
        ]}
      />
      {children}
    </>
  );
}

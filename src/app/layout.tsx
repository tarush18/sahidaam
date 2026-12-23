import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import { Providers } from "@/components/shared/providers";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: `${siteConfig.brandName} — Independent Buying & Repair Advisor`,
    template: `%s | ${siteConfig.brandName}`,
  },
  description:
    "SahiDaam helps Indian households verify repair quotations, compare products and evaluate purchases independently before spending money.",
  applicationName: siteConfig.brandName,
  authors: [{ name: "SahiDaam Editorial Team", url: siteConfig.baseUrl }],
  creator: "SahiDaam",
  publisher: "SahiDaam",
  category: "Consumer advisory",
  keywords: [
    "SahiDaam",
    "Sahi Daam",
    "consumer advice India",
    "independent buying advisor India",
    "repair quotation check India",
    "product comparison India",
    "repair or replace calculator",
    "AC repair bill check",
    "car service job card check",
    "extended warranty worth it India",
    "buying advice Hindi English",
    "kharch karne se pehle humse pucho",
  ],
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "SahiDaam — खर्च करने से पहले, हमसे पूछो।",
    description:
      "Independent human guidance for buying decisions, repair quotations, servicing and warranties.",
    type: "website",
    locale: "en_IN",
    siteName: "SahiDaam",
    url: "/",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "SahiDaam independent buying and repair advisory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SahiDaam — Independent Buying & Repair Advisor",
    description:
      "Compare products, understand repair quotations and make informed spending decisions.",
    images: ["/opengraph-image"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${notoDevanagari.variable}`}>
      <body className="min-h-screen bg-[#fcfaf4] text-[#16241f] antialiased">
        <JsonLd
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${absoluteUrl("/")}#organization`,
              name: siteConfig.brandName,
              alternateName: "Sahi Daam",
              slogan: siteConfig.taglineHi,
              url: absoluteUrl("/"),
              logo: absoluteUrl("/images/sahidaam-logo.png"),
              description:
                "Independent consumer advisory for buying decisions, repair quotations, warranties and servicing in India.",
              areaServed: { "@type": "Country", name: "India" },
              knowsLanguage: ["en-IN", "hi-IN"],
              sameAs: [siteConfig.social.instagram],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${absoluteUrl("/")}#website`,
              name: siteConfig.brandName,
              alternateName: "Sahi Daam",
              url: absoluteUrl("/"),
              inLanguage: ["en-IN", "hi-IN"],
              publisher: { "@id": `${absoluteUrl("/")}#organization` },
            },
          ]}
        />
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}

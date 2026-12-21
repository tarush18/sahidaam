import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { mockServices } from "@/mocks/services";
import { mockCategories } from "@/mocks/categories";
import { mockArticles } from "@/mocks/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21T00:00:00.000Z");
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/categories",
    "/how-it-works",
    "/guides",
    "/guides/buying",
    "/guides/repair",
    "/faqs",
    "/contact",
    "/become-advisor",
    "/ask",
    "/compare",
    "/quotation-check",
    "/repair-vs-replace",
    "/privacy-policy",
    "/terms",
  ].map((path) => ({
    url: `${siteConfig.baseUrl}${path}`,
    lastModified,
    changeFrequency: path === "" || path === "/guides" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : path === "/privacy-policy" || path === "/terms" ? 0.3 : 0.7,
  }));

  const serviceRoutes = mockServices.map((s) => ({
    url: `${siteConfig.baseUrl}/services/${s.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryRoutes = mockCategories.map((c) => ({
    url: `${siteConfig.baseUrl}/categories/${c.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const articleRoutes = mockArticles.map((a) => ({
    url: `${siteConfig.baseUrl}/guides/${a.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...serviceRoutes, ...categoryRoutes, ...articleRoutes];
}

import type { MetadataRoute } from "next";
import { catalogueProducts } from "../data/catalogue";
import { blogArticles } from "./blog/blog-data";

const siteUrl = "https://rajlaxmibosch.com";

function validDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/catalogue`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/bosch-appliances-cuttack`, changeFrequency: "weekly", priority: 0.85 },
    ...[
      "washing-machines-bhubaneswar",
      "refrigerators-bhubaneswar",
      "dishwashers-bhubaneswar",
      "ovens-cooking-bhubaneswar",
      "chimneys-bhubaneswar",
      "gas-hobs-bhubaneswar",
      "vacuum-cleaners-bhubaneswar",
    ].map((category) => ({
      url: `${siteUrl}/bosch/${category}`,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    { url: `${siteUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}/warranty`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const articlePages: MetadataRoute.Sitemap = blogArticles.map((article) => ({
    url: `${siteUrl}/blog/${article.slug}`,
    lastModified: validDate(article.updatedAt || article.publishedAt),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const productPages: MetadataRoute.Sitemap = catalogueProducts.map((product) => ({
    url: `${siteUrl}/catalogue/${product.model.toLowerCase()}`,
    lastModified: validDate(product.sourceChecked),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // Keep the XML clean if a product or article is accidentally listed twice.
  const uniquePages = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const page of [...staticPages, ...articlePages, ...productPages]) {
    uniquePages.set(page.url, page);
  }

  return [...uniquePages.values()];
}

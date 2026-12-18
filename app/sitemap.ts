import type { MetadataRoute } from "next";
import { catalogueProducts } from "../data/catalogue";
import { blogArticles } from "./blog/blog-data";

const siteUrl = "https://rajlaxmibosch.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/catalogue`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...blogArticles.map((article) => ({
      url: `${siteUrl}/blog/${article.slug}`,
      lastModified: new Date(article.updatedAt || article.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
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
    ...catalogueProducts.map((product) => ({
      url: `${siteUrl}/catalogue/${product.model.toLowerCase()}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}

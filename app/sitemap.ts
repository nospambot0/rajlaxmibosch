import type { MetadataRoute } from "next";
import { catalogueProducts } from "../data/catalogue";

const siteUrl = "https://rajlaxmibosch.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/catalogue`, changeFrequency: "daily", priority: 0.9 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...["bosch-washing-machine-buying-guide-india","bosch-refrigerator-buying-guide-india","bosch-front-load-vs-top-load-washing-machine","where-to-buy-bosch-appliances-bhubaneswar-cuttack","bosch-dishwasher-buying-guide-india","bosch-refrigerator-not-cooling-safe-checks","bosch-washing-machine-e18-error-drainage-guide","bosch-vacuum-cleaner-losing-suction-safe-checks","bosch-built-in-oven-cutout-measurement-guide","bosch-clothes-smell-after-washing"].map((slug) => ({ url: `${siteUrl}/blog/${slug}`, changeFrequency: "monthly" as const, priority: 0.75 })),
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

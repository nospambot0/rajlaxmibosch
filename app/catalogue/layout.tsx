import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bosch Home Appliances Catalogue",
  description:
    "Browse Bosch refrigerators, dishwashers, ovens, chimneys and washing machines at Rajlaxmi Bosch in Bhubaneswar. Enquire for price and availability.",
  alternates: { canonical: "/catalogue" },
  openGraph: {
    title: "Bosch Home Appliances Catalogue | Rajlaxmi Bosch",
    description:
      "Explore selected Bosch Home Appliances models at Rajlaxmi Bosch in Bhubaneswar. Enquire for current prices and availability.",
    url: "/catalogue",
    type: "website",
  },
};

export default function CatalogueLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

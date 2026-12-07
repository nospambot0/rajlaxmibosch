import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bosch Home Appliances Catalogue | Rajlaxmi Bosch",
  description:
    "Browse Bosch washing machines, refrigerators, dishwashers and kitchen appliances at Rajlaxmi Bosch. Check specifications and enquire for price and availability.",
  alternates: { canonical: "/catalogue" },
  openGraph: {
    title: "Bosch Home Appliances Catalogue | Rajlaxmi Bosch",
    description:
      "Browse Bosch home appliances with verified specifications. Enquire with Rajlaxmi Bosch for current prices and local availability.",
    url: "/catalogue",
    type: "website",
  },
};

export default function CatalogueLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

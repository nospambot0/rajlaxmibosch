import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Bosch Home Appliances Catalogue | RAJLAXMI ENTERPRISES" },
  description:
    "Browse BOSCH HOME appliances at RAJLAXMI ENTERPRISES in Bhubaneswar. Compare models and enquire for current prices and availability.",
  alternates: { canonical: "/catalogue" },
  openGraph: {
    title: "Bosch Home Appliances Catalogue | RAJLAXMI ENTERPRISES",
    description:
      "Explore selected BOSCH HOME models at RAJLAXMI ENTERPRISES in Bhubaneswar. Enquire for prices and availability.",
    url: "/catalogue",
    type: "website",
  },
};

export default function CatalogueLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

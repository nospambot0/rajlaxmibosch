import type { Metadata } from "next";
import CatalogueBrowser from "./catalogue-browser";

const siteUrl = "https://rajlaxmibosch.com";

export const metadata: Metadata = {
  title: { absolute: "Bosch Home Appliances Catalogue | RAJLAXMI ENTERPRISES" },
  description: "Browse Bosch washing machines, refrigerators, dishwashers, chimneys, gas hobs and cooking appliances at RAJLAXMI ENTERPRISES in Bhubaneswar, Odisha. Compare model details and verified Bosch MRP; enquire for current offers and availability in Bhubaneswar and Cuttack.",
  alternates: { canonical: "/catalogue" },
  keywords: [
    "Bosch appliances catalogue Odisha",
    "Bosch home appliances Bhubaneswar",
    "Bosch chimney Bhubaneswar",
    "Bosch gas hob Bhubaneswar",
    "Bosch gas stove Cuttack",
    "Bosch authorised retailer Odisha",
    "RAJLAXMI ENTERPRISES",
  ],
  openGraph: {
    type: "website",
    url: `${siteUrl}/catalogue`,
    title: "Bosch Home Appliances Catalogue | RAJLAXMI ENTERPRISES",
    description: "Explore Bosch home appliances at Rajlaxmi Enterprises, Bhubaneswar. Serving Bhubaneswar and Cuttack, Odisha.",
    siteName: "RAJLAXMI ENTERPRISES",
    locale: "en_IN",
  },
};

export default function CataloguePage() {
  return <CatalogueBrowser />;
}

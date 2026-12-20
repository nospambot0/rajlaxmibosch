import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

const siteUrl = "https://rajlaxmibosch.com";

const businessStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "RAJLAXMI ENTERPRISES",
      legalName: "RAJLAXMI ENTERPRISES",
      url: siteUrl,
      description:
        "RAJLAXMI ENTERPRISES is a BOSCH BRAND STORE for BOSCH HOME appliances, with a showroom in Bhubaneswar and service coverage in Bhubaneswar and Cuttack, Odisha.",
      brand: { "@type": "Brand", name: "BOSCH HOME" },
    },
    {
      "@type": "Store",
      "@id": `${siteUrl}/#store`,
      name: "RAJLAXMI ENTERPRISES",
      url: siteUrl,
      description:
        "BOSCH BRAND STORE for BOSCH HOME appliances, with a showroom in Bhubaneswar and service coverage in Bhubaneswar and Cuttack, Odisha.",
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      brand: { "@type": "Brand", name: "BOSCH HOME" },
      areaServed: [
        { "@type": "City", name: "Bhubaneswar" },
        { "@type": "City", name: "Cuttack" },
      ],
      knowsAbout: [
        "Bosch refrigerators",
        "Bosch washing machines",
        "Bosch dishwashers",
        "Bosch built-in ovens",
        "Bosch kitchen chimneys and hobs",
        "Bosch coffee machines",
        "Bosch vacuum cleaners",
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bosch Appliances Bhubaneswar & Cuttack | Rajlaxmi",
    template: "%s | RAJLAXMI ENTERPRISES",
  },
  description:
    "Explore Bosch home appliances at Rajlaxmi Enterprises, a BOSCH BRAND STORE with a showroom in Bhubaneswar serving Bhubaneswar and Cuttack. Compare models and enquire for price, stock and delivery.",
  alternates: { canonical: "/" },
  verification: { google: "97Q7YWUF2MzlQnEH-LH5F8VyE3Z2r1Y-3BhClkbL6MU" },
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
    title: "Bosch Appliances Bhubaneswar & Cuttack | Rajlaxmi",
    description:
      "Explore Bosch washing machines, refrigerators, dishwashers and kitchen appliances at Rajlaxmi Enterprises in Bhubaneswar, serving Cuttack, Odisha. Enquire for current price and availability.",
    url: siteUrl,
    siteName: "RAJLAXMI ENTERPRISES",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Bosch Appliances Bhubaneswar & Cuttack | Rajlaxmi",
    description:
      "Explore Bosch home appliances at Rajlaxmi Enterprises in Bhubaneswar, serving Cuttack, Odisha.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessStructuredData).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}

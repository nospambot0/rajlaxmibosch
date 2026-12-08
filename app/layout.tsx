import type { Metadata } from "next";
import "./globals.css";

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
        "RAJLAXMI ENTERPRISES is an independently owned authorised retailer of BOSCH HOME appliances, with a showroom in Bhubaneswar and service coverage in Bhubaneswar and Cuttack, Odisha.",
      brand: { "@type": "Brand", name: "BOSCH HOME" },
    },
    {
      "@type": "Store",
      "@id": `${siteUrl}/#store`,
      name: "RAJLAXMI ENTERPRISES",
      url: siteUrl,
      description:
        "Independently owned authorised retailer of BOSCH HOME appliances, with a showroom in Bhubaneswar and service coverage in Bhubaneswar and Cuttack, Odisha.",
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
    default: "Bosch Home Appliances Bhubaneswar | RAJLAXMI ENTERPRISES",
    template: "%s | RAJLAXMI ENTERPRISES",
  },
  description:
    "Shop BOSCH HOME appliances at RAJLAXMI ENTERPRISES in Bhubaneswar. Serving Cuttack too. Explore models and enquire for price and availability.",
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
    title: "Bosch Home Appliances Bhubaneswar | RAJLAXMI ENTERPRISES",
    description:
      "Explore BOSCH HOME appliances at RAJLAXMI ENTERPRISES in Bhubaneswar, serving Cuttack, Odisha.",
    url: siteUrl,
    siteName: "RAJLAXMI ENTERPRISES",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Bosch Home Appliances Bhubaneswar | RAJLAXMI ENTERPRISES",
    description:
      "Explore BOSCH HOME appliances at RAJLAXMI ENTERPRISES in Bhubaneswar, Odisha.",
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
        {children}
      </body>
    </html>
  );
}

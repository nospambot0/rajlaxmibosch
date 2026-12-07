import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://rajlaxmibosch.com";

const businessStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Rajlaxmi Bosch",
      legalName: "Rajlaxmi Enterprises",
      url: siteUrl,
      description:
        "Rajlaxmi Bosch is the customer-facing name of Rajlaxmi Enterprises, an independently owned authorised Bosch Home Appliances retailer.",
      brand: { "@type": "Brand", name: "Bosch" },
    },
    {
      "@type": "Store",
      "@id": `${siteUrl}/#store`,
      name: "Rajlaxmi Bosch",
      alternateName: "Rajlaxmi Enterprises",
      url: siteUrl,
      description:
        "Independently owned authorised Bosch Home Appliances retailer with a showroom in Bhubaneswar, serving Bhubaneswar and Cuttack, Odisha.",
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      brand: { "@type": "Brand", name: "Bosch" },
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
    default: "Bosch Showroom in Bhubaneswar",
    template: "%s | Rajlaxmi Bosch",
  },
  description:
    "Rajlaxmi Bosch is an authorised Bosch Home Appliances retailer in Bhubaneswar, serving Bhubaneswar and Cuttack. Explore products and enquire.",
  alternates: { canonical: "/" },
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
    title: "Bosch Showroom in Bhubaneswar | Rajlaxmi Bosch",
    description:
      "Explore Bosch Home Appliances at Rajlaxmi Bosch, an independently owned authorised retailer serving Bhubaneswar and Cuttack, Odisha.",
    url: siteUrl,
    siteName: "Rajlaxmi Bosch",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Bosch Showroom in Bhubaneswar | Rajlaxmi Bosch",
    description:
      "Explore Bosch Home Appliances at Rajlaxmi Bosch in Bhubaneswar, Odisha.",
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

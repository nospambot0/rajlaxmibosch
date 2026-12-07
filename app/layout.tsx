import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rajlaxmibosch.com"),
  title: {
    default: "Rajlaxmi Bosch | Authorised Bosch Home Appliances Retailer",
    template: "%s | Rajlaxmi Enterprises",
  },
  description:
    "Explore Bosch home appliances at Rajlaxmi Bosch in Bhubaneswar. Browse verified products and enquire about pricing, stock and delivery across Bhubaneswar and Cuttack.",
  openGraph: {
    title: "Rajlaxmi Bosch | Bosch Home Appliances in Bhubaneswar",
    description:
      "Explore Bosch home appliances with Rajlaxmi Bosch, an independently owned authorised retailer serving Bhubaneswar and Cuttack, Odisha.",
    url: "https://rajlaxmibosch.com",
    siteName: "Rajlaxmi Enterprises",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

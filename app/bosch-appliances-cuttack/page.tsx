import type { Metadata } from "next";

const siteUrl = "https://rajlaxmibosch.com";

export const metadata: Metadata = {
  title: { absolute: "Bosch Home Appliances in Cuttack | Rajlaxmi" },
  description: "Explore Bosch home appliances for Cuttack with Rajlaxmi Enterprises, Bhubaneswar. Compare models and enquire about offers, stock and delivery.",
  alternates: { canonical: "/bosch-appliances-cuttack" },
  openGraph: {
    type: "website",
    url: `${siteUrl}/bosch-appliances-cuttack`,
    title: "Bosch Home Appliances in Cuttack | Rajlaxmi",
    description: "Explore Bosch home appliances for Cuttack with Rajlaxmi Enterprises, Bhubaneswar. Enquire about models, offers and delivery.",
    siteName: "RAJLAXMI ENTERPRISES",
    locale: "en_IN",
  },
};

const categories = [
  { label: "Kitchen chimneys", href: "/bosch/chimneys-bhubaneswar", text: "Compare Bosch wall-mounted and island cooker hoods, model dimensions and installation details." },
  { label: "Built-in gas hobs", href: "/bosch/gas-hobs-bhubaneswar", text: "Explore Bosch gas hob models and check worktop dimensions and gas compatibility before installation." },
  { label: "Washing machines", href: "/bosch/washing-machines-bhubaneswar", text: "Compare front-load models, capacities and product specifications." },
  { label: "Refrigerators", href: "/bosch/refrigerators-bhubaneswar", text: "Review refrigerator models, dimensions and available product features." },
  { label: "Dishwashers", href: "/bosch/dishwashers-bhubaneswar", text: "Explore freestanding and built-in dishwasher options." },
  { label: "Ovens & cooking appliances", href: "/bosch/ovens-cooking-bhubaneswar", text: "Explore Bosch ovens and cooking appliances, model details and verified MRP information." },
  { label: "Vacuum cleaners", href: "/bosch/vacuum-cleaners-bhubaneswar", text: "Compare Bosch vacuum cleaner models and enquire about local availability." },
];

export default function CuttackBoschAppliancesPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Bosch Home Appliances in Cuttack",
    description: "Bosch Home appliance enquiries for customers in Cuttack through Rajlaxmi Enterprises, based in Bhubaneswar, Odisha.",
    url: `${siteUrl}/bosch-appliances-cuttack`,
    about: { "@type": "Thing", name: "Bosch Home Appliances" },
    provider: {
      "@type": "Organization",
      name: "RAJLAXMI ENTERPRISES",
      url: siteUrl,
    },
  };

  return (
    <main className="catalogue-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="catalogue-topline">
        <a className="catalogue-back" href="/">← RAJLAXMI ENTERPRISES</a>
        <span>BOSCH BRAND STORE</span>
      </div>
      <section className="catalogue-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> BOSCH HOME · CUTTACK, ODISHA</p>
        <h1>Bosch Home Appliances<br /><em>for Cuttack homes.</em></h1>
        <p>Explore Bosch home appliances with Rajlaxmi Enterprises. Our showroom is in Bhubaneswar, and we also serve customers in Cuttack. Browse product categories, compare model details and contact our team to confirm current offers, stock and delivery for your location.</p>
        <div className="catalogue-meta">
          <span>BHUBANESWAR SHOWROOM</span>
          <span>SERVING CUTTACK, ODISHA</span>
        </div>
      </section>
      <section className="catalogue-source-panel">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> EXPLORE BOSCH CATEGORIES</p>
          <h2>Find the right<br /><em>appliance.</em></h2>
        </div>
        <div className="catalogue-source-list">
          {categories.map((category) => (
            <a key={category.href} href={category.href}>
              <span>{category.label}</span>
              <strong>Explore ↗</strong>
              <p>{category.text}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="catalogue-note-panel">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> ENQUIRIES FOR CUTTACK</p>
          <h2>Compare models.<br /><em>Enquire with confidence.</em></h2>
        </div>
        <div>
          <p>RAJLAXMI ENTERPRISES is based in Bhubaneswar and serves customers in Cuttack. Share the Bosch model number or appliance category with our team to confirm the current offer price, availability and delivery arrangements before making a visit or purchase.</p>
          <a className="button button-dark" href="/#contact">Enquire for price &amp; availability ↗</a>
          <p><a className="text-link" href="/catalogue">Browse the full Bosch catalogue →</a></p>
        </div>
      </section>
      <footer className="catalogue-footer">
        <a href="/">RAJLAXMI<span>.</span> ENTERPRISES</a>
        <span>BOSCH HOME · Bhubaneswar showroom · Serving Cuttack</span>
        <a href="/catalogue">Full product catalogue ↗</a>
      </footer>
    </main>
  );
}

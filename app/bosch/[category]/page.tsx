import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalogueProducts } from "../../../data/catalogue";

const siteUrl = "https://rajlaxmibosch.com";

const categoryPages = [
  {
    slug: "washing-machines-bhubaneswar",
    category: "Washing machines",
    title: "Bosch Washing Machines in Bhubaneswar",
    intro: "Explore Bosch front-loading washing machines at RAJLAXMI ENTERPRISES in Bhubaneswar. Compare verified model details, capacities and Bosch-published MRPs, then enquire for the current offer price and local availability.",
    localCopy: "RAJLAXMI ENTERPRISES is an independently owned authorised retailer of BOSCH HOME appliances, with a showroom in Bhubaneswar and customer coverage across Bhubaneswar and Cuttack, Odisha. Contact the team for model guidance, offer pricing, stock confirmation and delivery details.",
  },
  {
    slug: "refrigerators-bhubaneswar",
    category: "Refrigerators",
    title: "Bosch Refrigerators in Bhubaneswar",
    intro: "Discover Bosch refrigerators and fridge-freezers available in the RAJLAXMI ENTERPRISES catalogue. Review model features, dimensions and verified Bosch MRP information before enquiring about current offers and availability.",
    localCopy: "Visit or contact RAJLAXMI ENTERPRISES in Bhubaneswar for guidance on choosing a Bosch refrigerator. The retailer serves customers in Bhubaneswar and Cuttack, Odisha; stock, delivery and current offer prices are confirmed on enquiry.",
  },
  {
    slug: "dishwashers-bhubaneswar",
    category: "Dishwashers",
    title: "Bosch Dishwashers in Bhubaneswar",
    intro: "Compare Bosch freestanding and built-in dishwashers listed by RAJLAXMI ENTERPRISES. Explore available model details, place settings and installation formats, and enquire for current pricing and availability in Bhubaneswar and Cuttack.",
    localCopy: "RAJLAXMI ENTERPRISES is an independently owned authorised retailer of BOSCH HOME appliances with a showroom in Bhubaneswar. Contact the team for dishwasher selection guidance, current offer prices, stock and delivery information across Bhubaneswar and Cuttack.",
  },
  {
    slug: "ovens-cooking-bhubaneswar",
    category: "Ovens & cooking",
    title: "Bosch Ovens & Cooking Appliances in Bhubaneswar",
    intro: "Explore Bosch ovens and cooking appliances in the RAJLAXMI ENTERPRISES catalogue. Review verified model information and Bosch-published MRPs where available, then enquire for current offers and local availability.",
    localCopy: "Customers in Bhubaneswar and Cuttack can contact RAJLAXMI ENTERPRISES for help exploring Bosch cooking appliances. The Bhubaneswar showroom offers an in-person point of contact; please enquire before visiting to confirm a model is available to view.",
  },
  {
    slug: "vacuum-cleaners-bhubaneswar",
    category: "Vacuum cleaners",
    title: "Bosch Vacuum Cleaners in Bhubaneswar",
    intro: "See Bosch vacuum cleaner models currently listed in the RAJLAXMI ENTERPRISES catalogue. Check model information and enquire directly for the latest offer price, stock status and delivery options.",
    localCopy: "RAJLAXMI ENTERPRISES serves Bosch Home appliance customers in Bhubaneswar and Cuttack from its Bhubaneswar showroom. Contact the retailer to confirm vacuum cleaner model availability and current pricing before placing an order.",
  },
] as const;

const formatRupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

function getCategory(slug: string) {
  return categoryPages.find((item) => item.slug === slug);
}

export const revalidate = 3600;

export function generateStaticParams() {
  return categoryPages.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const page = getCategory(category);
  if (!page) return { title: "Category not found" };

  const title = `${page.title} | RAJLAXMI ENTERPRISES`;
  const description = `${page.intro} Serving Bhubaneswar and Cuttack, Odisha.`;
  const canonical = `/bosch/${page.slug}`;

  return {
    title: { absolute: title },
    description,
    keywords: [
      `Bosch ${page.category.toLowerCase()} Bhubaneswar`,
      `Bosch ${page.category.toLowerCase()} Cuttack`,
      `buy Bosch ${page.category.toLowerCase()} Odisha`,
      "RAJLAXMI ENTERPRISES",
      "BOSCH HOME appliances",
    ],
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: "RAJLAXMI ENTERPRISES",
      locale: "en_IN",
    },
  };
}

export default async function BoschCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const page = getCategory(category);
  if (!page) notFound();

  const products = catalogueProducts.filter(
    (product) => product.category === page.category,
  );

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: page.title,
      description: page.intro,
      url: `${siteUrl}/bosch/${page.slug}`,
      about: { "@type": "Thing", name: `BOSCH HOME ${page.category}` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/catalogue/${product.model.toLowerCase()}`,
          name: `Bosch ${product.name}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Bosch catalogue", item: `${siteUrl}/catalogue` },
        { "@type": "ListItem", position: 3, name: page.category, item: `${siteUrl}/bosch/${page.slug}` },
      ],
    },
  ];

  return (
    <main className="catalogue-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <div className="catalogue-topline">
        <a className="catalogue-back" href="/">← RAJLAXMI ENTERPRISES</a>
        <span>INDEPENDENTLY OWNED AUTHORISED BOSCH HOME RETAILER</span>
      </div>
      <section className="catalogue-hero">
        <p className="eyebrow"><span className="eyebrow-line" /> BOSCH HOME · {page.category.toUpperCase()}</p>
        <h1>{page.title.replace(" in Bhubaneswar", "")}<br /><em>in Bhubaneswar.</em></h1>
        <p>{page.intro}</p>
        <div className="catalogue-meta">
          <span>{products.length} LISTED MODELS</span>
          <span>SERVING BHUBANESWAR &amp; CUTTACK</span>
        </div>
      </section>
      <section className="catalogue-browser">
        <div className="catalogue-toolbar">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> EXPLORE THE RANGE</p>
            <h2>Bosch {page.category}</h2>
          </div>
          <a className="text-link" href="/catalogue">View all catalogue categories →</a>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.model}>
              <a className="product-image" href={`/catalogue/${product.model.toLowerCase()}`}>
                <img src={product.image} alt={product.imageAlt} loading="lazy" decoding="async" />
                <span className="product-image-cta">View product ↗</span>
              </a>
              <div className="product-card-copy">
                <div className="product-card-meta">
                  <span>{product.categoryLabel} / {product.series}</span>
                  <span>MODEL {product.model}</span>
                </div>
                <h3>{product.name}</h3>
                <p>{product.summary}</p>
                <div className="product-highlights">
                  {product.highlights.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
                </div>
                <div className="product-price-block">
                  <div className="product-price-line">
                    <span>Bosch MRP</span>
                    <strong>{product.manufacturerMrp != null ? formatRupees(product.manufacturerMrp) : "MRP on enquiry"}</strong>
                  </div>
                  <div className="product-price-line retailer-price">
                    <span>RAJLAXMI ENTERPRISES offer price</span>
                    <strong>Enquire for price</strong>
                  </div>
                </div>
                <div className="product-card-bottom">
                  <span>Stock &amp; delivery on enquiry</span>
                  <a href={`/catalogue/${product.model.toLowerCase()}`}>View details ↗</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="catalogue-note-panel">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> LOCAL BOSCH HOME APPLIANCE ENQUIRIES</p>
          <h2>Visit or enquire.<br /><em>Choose with confidence.</em></h2>
        </div>
        <div>
          <p>{page.localCopy}</p>
          <a className="button button-dark" href="/#contact">Enquire for price &amp; availability ↗</a>
        </div>
      </section>
      <section className="catalogue-source-panel">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> MORE BOSCH CATEGORIES</p>
          <h2>Explore the<br /><em>collection.</em></h2>
        </div>
        <div className="catalogue-source-list">
          {categoryPages.filter((item) => item.slug !== page.slug).map((item) => (
            <a key={item.slug} href={`/bosch/${item.slug}`}>
              <span>{item.category}</span>
              <strong>Explore ↗</strong>
            </a>
          ))}
        </div>
      </section>
      <footer className="catalogue-footer">
        <a href="/">RAJLAXMI<span>.</span> ENTERPRISES</a>
        <span>BOSCH HOME · Serving Bhubaneswar &amp; Cuttack</span>
        <a href="/catalogue">Full product catalogue ↗</a>
      </footer>
    </main>
  );
}

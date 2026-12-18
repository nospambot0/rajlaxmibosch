import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { catalogueProducts } from "../../../data/catalogue";
import ProductGallery from "./product-gallery";

const formatRupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const siteUrl = "https://rajlaxmibosch.com";
const specSections = [
 {title:"General",test:(s:string)=>!/(dimension|size|weight|cool|refriger|freez|connect|wifi|wi-fi|bluetooth|app|home.?connect|feature|function|technology|programme|program|mode)/i.test(s)},
 {title:"Size and weight",test:(s:string)=>/(dimension|size|weight|height|width|depth)/i.test(s)},
 {title:"Specific Features",test:(s:string)=>/(feature|function|technology|programme|program|mode|compressor|cool.?extend|vario.?zone|super.?cooling|super.?freezing|no.?frost)/i.test(s)},
 {title:"Cooling",test:(s:string)=>/(cool|refriger|freshness|temperature|compressor)/i.test(s)},
 {title:"Freezing",test:(s:string)=>/(freez|freezer)/i.test(s)},
 {title:"Connectivity",test:(s:string)=>/(connect|wifi|wi-fi|bluetooth|app|home.?connect)/i.test(s)},
];

export const revalidate = 86400;

type ProductParams = { model: string };

function findProduct(model: string) {
  return catalogueProducts.find((item) => item.model.toLowerCase() === model.toLowerCase());
}

export async function generateMetadata({ params }: { params: Promise<ProductParams> }): Promise<Metadata> {
  const { model } = await params;
  const product = findProduct(model);
  if (!product) return { title: "Product not found" };

  const productType = product.officialUrl.includes("/gas-hobs/")
    ? "Gas Hob"
    : product.officialUrl.includes("/built-in-hoods/")
      ? "Kitchen Chimney"
      : ({
          "Washing machines": "Washing Machine",
          "Refrigerators": "Refrigerator",
          "Dishwashers": "Dishwasher",
          "Ovens & cooking": "Cooking Appliance",
          "Vacuum cleaners": "Vacuum Cleaner",
        }[product.category] || "Home Appliance");
  const capacity = product.specs.find((spec) => /^(capacity|load capacity)$/i.test(spec.label))?.value;
  const isWashingMachine = product.category === "Washing machines";
  const isDishwasher = product.category === "Dishwashers";
  const isRefrigerator = product.category === "Refrigerators";
  const isChimney = product.officialUrl.includes("/built-in-hoods/");
  const isGasHob = product.officialUrl.includes("/gas-hobs/");
  const placeSettings = product.specs.find((spec) => /place settings/i.test(spec.label))?.value;
  const title = isWashingMachine && capacity
    ? `Bosch ${capacity} Front Load Washing Machine ${product.model} | Rajlaxmi`
    : isDishwasher
      ? `Bosch Dishwasher ${product.model}${placeSettings ? ` ${placeSettings} Place` : ""} | Rajlaxmi Bhubaneswar`
      : isRefrigerator
      ? `Bosch Refrigerator ${product.model} | Rajlaxmi Bhubaneswar & Cuttack`
      : isChimney
        ? `Bosch Kitchen Chimney ${product.model} | Rajlaxmi Bhubaneswar & Cuttack`
        : isGasHob
          ? `Bosch Gas Hob ${product.model} | Rajlaxmi Bhubaneswar & Cuttack`
          : `Bosch ${product.model} ${productType} in Bhubaneswar | Rajlaxmi`;
  const description = isWashingMachine && capacity
    ? `Bosch ${capacity} front-load washing machine ${product.model} at Rajlaxmi Enterprises, Bhubaneswar. ${product.summary} Enquire for price in Bhubaneswar or Cuttack.`.slice(0, 160)
    : isDishwasher
      ? `Explore Bosch dishwasher ${product.model} at Rajlaxmi Enterprises. ${product.summary} Check Bosch MRP and enquire for price in Bhubaneswar or Cuttack.`.slice(0, 160)
      : isRefrigerator
        ? `Explore Bosch refrigerator ${product.model} at Rajlaxmi Enterprises. ${product.summary} Enquire for price in Bhubaneswar or Cuttack.`.slice(0, 160)
        : isChimney
          ? `Explore Bosch kitchen chimney ${product.model} at Rajlaxmi Enterprises. ${product.summary} Enquire for price in Bhubaneswar or Cuttack.`.slice(0, 160)
          : isGasHob
            ? `Explore Bosch built-in gas hob ${product.model} at Rajlaxmi Enterprises. ${product.summary} Enquire for price in Bhubaneswar or Cuttack.`.slice(0, 160)
            : `Explore Bosch ${product.model} at Rajlaxmi Enterprises, Bhubaneswar. ${product.summary} Enquire for current price, stock and delivery in Bhubaneswar or Cuttack.`.slice(0, 160);
  const canonical = `/catalogue/${product.model.toLowerCase()}`;

  return {
    title: { absolute: title },
    description,
    keywords: [
      `Bosch ${product.model}`,
      product.name,
      ...(isWashingMachine ? [
        "Bosch washing machine",
        "Bosch front load washing machine",
        ...(capacity ? [`Bosch washing machine ${capacity.replace(/\s+/g, "")}`, `Bosch ${capacity} front load washing machine`] : []),
        `Bosch ${product.series.toLowerCase()} washing machine`,
        "Bosch washing machine price",
        "Bosch washing machine specifications",
      ] : []),
      ...(isDishwasher ? [
        "Bosch dishwasher",
        "Bosch dishwasher price",
        `Bosch ${product.series.toLowerCase()} dishwasher`,
        ...(placeSettings ? [`Bosch ${placeSettings} place dishwasher`] : []),
        product.officialUrl.includes("/built-in-dishwashers/") ? "Bosch built in dishwasher" : "Bosch freestanding dishwasher",
        "Bosch dishwasher dimensions",
      ] : []),
      ...(isRefrigerator ? [
        "Bosch refrigerator",
        "Bosch fridge",
        "Bosch refrigerator price",
        "Bosch double door refrigerator",
        "Bosch refrigerator Bhubaneswar",
        "Bosch refrigerator Cuttack",
      ] : []),
      ...(isChimney ? [
        "Bosch chimney",
        "Bosch kitchen chimney",
        "Bosch cooker hood",
        "Bosch chimney price",
        "Bosch chimney Bhubaneswar",
        "Bosch chimney Cuttack",
      ] : []),
      ...(isGasHob ? [
        "Bosch gas hob",
        "Bosch built in gas hob",
        "Bosch gas stove",
        "Bosch hob price",
        "Bosch gas hob Bhubaneswar",
        "Bosch gas hob Cuttack",
      ] : []),
      `Bosch ${product.categoryLabel}`,
      "Bosch appliances Bhubaneswar",
      "RAJLAXMI ENTERPRISES",
      "Bosch Home Appliances Bhubaneswar",
    ],
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: `${siteUrl}${canonical}`,
      title,
      description,
      siteName: "RAJLAXMI ENTERPRISES",
      locale: "en_IN",
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  };
}

async function getBoschGallery(product: (typeof catalogueProducts)[number]) {
  try {
    const response = await fetch(product.officialUrl, {
      next: { revalidate: 86400 },
      headers: { "User-Agent": "Mozilla/5.0 (compatible; RajlaxmiCatalogue/1.0)" }
    });
    if (!response.ok) return [product.image];
    const html = await response.text();
    // Read all Bosch Product_Shots URLs, not only the 5120x rendition.
    const matches = [...html.matchAll(/https?:\\?\/\\?\/media3\.bsh-group\.com\\?\/Product_Shots\\?\/[^"'<>\\s]+?\.(?:webp|jpg|png)(?:\?[^"'<>\\s]*)?/gi)]
      .map((match) => match[0].replace(/\\/g, "/").replace(/&amp;/g, "&"));
    const gallery = [...new Set(matches)].filter((url) => url.toUpperCase().includes(product.model.toUpperCase()));
    // Prefer a model-specific studio pack-shot (STP) over lifestyle/gallery (PGA) imagery.
    const primary =
      gallery.find((url) => new RegExp(product.model + "_STP_D_def\\.(?:webp|jpg|png)(?:\\?.*)?$", "i").test(url)) ||
      gallery.find((url) => new RegExp(product.model + "_STP_def\\.(?:webp|jpg|png)(?:\\?.*)?$", "i").test(url)) ||
      gallery.find((url) => new RegExp(product.model + "_PGA1_def\\.(?:webp|jpg|png)(?:\\?.*)?$", "i").test(url)) ||
      gallery.find((url) => /_STP_D_def\.(?:webp|jpg|png)(?:\?.*)?$/i.test(url)) ||
      gallery.find((url) => /_STP_def\.(?:webp|jpg|png)(?:\?.*)?$/i.test(url)) ||
      gallery[0] ||
      product.image;
    return [primary, ...gallery.filter((url) => url !== primary)];
  } catch {
    return [product.image];
  }
}

export function generateStaticParams() {
  return catalogueProducts.map((product) => ({ model: product.model.toLowerCase() }));
}

export default async function ProductDetailPage({ params }: { params: Promise<ProductParams> }) {
  const { model } = await params;
  const product = findProduct(model);
  if (!product) notFound();

  const galleryImages = await getBoschGallery(product);
  const verifiedSpecs = product.specs.length ? product.specs : [
    { label: "Appliance type", value: product.name },
    { label: "Product series", value: product.series },
    ...product.highlights.map((feature, index) => ({ label: `Key feature ${index + 1}`, value: feature }))
  ];

  const dimensionAndCapacitySpecs = verifiedSpecs.filter((spec) =>
    /(dimension|size|weight|height|width|depth|capacity|volume|place settings|load)/i.test(spec.label)
  );
  const modelAtAGlance = verifiedSpecs
    .filter((spec) => spec.label && spec.value && !/^(not applicable|n\/a)$/i.test(spec.value.trim()))
    .slice(0, 5);
  const modelBuyingFocus: Record<string, string> = {
    "Washing machines": "Compare this model's stated load capacity, spin speed and installation dimensions with your regular laundry volume and available space.",
    "Refrigerators": "Check this model's dimensions, cooling system and compressor details against your kitchen space, storage needs and ventilation clearances.",
    "Dishwashers": "Confirm this model's installation format, width, place settings and water connection requirements before planning a kitchen installation.",
    "Ovens & cooking": "Confirm this appliance's exact type, cavity capacity, cooking functions and cabinet dimensions before planning a built-in installation.",
    "Vacuum cleaners": "Compare this model's cleaning format, stated power, filtration and included accessories with the floor surfaces and cleaning tasks in your home."
  };
  const buyingFocus = product.category === "Dishwashers"
    ? "For everyday use, compare the stated water consumption, basket capacity or place settings where published, programme options, noise information where available and whether the model's finish suits your kitchen. Check the exact model details rather than assuming every Series 6 dishwasher has the same functions."
    : modelBuyingFocus[product.category] || "Compare the exact model specifications, dimensions and included features with your installation space and intended use.";
  const dishwasherDetails = product.category === "Dishwashers" ? verifiedSpecs.filter((spec) => /(water consumption|home connect|place settings|noise|dimensions|main colour)/i.test(spec.label)) : [];

  const energySpecs = verifiedSpecs.filter((spec) =>
    /(energy|star rating|efficien|consumption|kwh|electricity)/i.test(spec.label)
  );
  const technicalSpecs = verifiedSpecs.filter(
    (spec) => !dimensionAndCapacitySpecs.includes(spec) && !energySpecs.includes(spec)
  );
  const energyRatingApplies = /(washing|washer|refrigerator|dishwasher|air conditioner|cooling)/i.test(product.category);
  const sameCategoryProducts = catalogueProducts.filter(
    (item) => item.model !== product.model && item.category === product.category
  );
  const relatedProducts = (sameCategoryProducts.length
    ? sameCategoryProducts
    : catalogueProducts.filter((item) => item.model !== product.model && item.categoryLabel === product.categoryLabel)
  ).slice(0, 4);

  const categoryLanding = product.officialUrl.includes("/gas-hobs/")
    ? { href: "/bosch/gas-hobs-bhubaneswar", label: "Explore Bosch gas hobs and gas stoves in Bhubaneswar & Cuttack" }
    : product.officialUrl.includes("/built-in-hoods/")
      ? { href: "/bosch/chimneys-bhubaneswar", label: "Explore Bosch kitchen chimneys and cooker hoods in Bhubaneswar & Cuttack" }
      : ({
          "Washing machines": { href: "/bosch/washing-machines-bhubaneswar", label: "Explore Bosch washing machines in Bhubaneswar & Cuttack" },
          "Refrigerators": { href: "/bosch/refrigerators-bhubaneswar", label: "Explore Bosch refrigerators in Bhubaneswar & Cuttack" },
          "Dishwashers": { href: "/bosch/dishwashers-bhubaneswar", label: "Explore Bosch dishwashers in Bhubaneswar & Cuttack" },
          "Ovens & cooking": { href: "/bosch/ovens-cooking-bhubaneswar", label: "Explore Bosch ovens and cooking appliances in Bhubaneswar & Cuttack" },
          "Vacuum cleaners": { href: "/bosch/vacuum-cleaners-bhubaneswar", label: "Explore Bosch vacuum cleaners in Bhubaneswar & Cuttack" },
        }[product.category] || null);

  const productUrl = `${siteUrl}/catalogue/${product.model.toLowerCase()}`;
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `Bosch ${product.model} ${product.name}`,
      model: product.model,
      productID: product.model,
      sku: product.model,
      brand: { "@type": "Brand", name: "BOSCH HOME" },
      category: product.category,
      description: product.summary,
      image: galleryImages,
      url: productUrl,
      ...(product.retailer.offerPrice != null
        ? {
            offers: {
              "@type": "Offer",
              url: productUrl,
              priceCurrency: "INR",
              price: product.retailer.offerPrice,
              seller: {
                "@type": "Organization",
                name: "Rajlaxmi Enterprises",
                url: siteUrl,
              },
            },
          }
        : {}),
      additionalProperty: verifiedSpecs.map((spec) => ({
        "@type": "PropertyValue",
        name: spec.label,
        value: spec.value,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Bosch home appliances catalogue", item: `${siteUrl}/catalogue` },
        { "@type": "ListItem", position: 3, name: `Bosch ${product.model}`, item: productUrl },
      ],
    },
  ];

  return (
    <main className="product-detail-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="catalogue-topline"><a className="catalogue-back" href="/catalogue">← Back to catalogue</a><span>RAJLAXMI ENTERPRISES · BOSCH HOME APPLIANCES</span></div>
      <nav className="product-detail-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/catalogue">Bosch home appliances</a><span aria-hidden="true">/</span><span aria-current="page">{product.model}</span></nav>
      <section className="product-detail-layout" aria-labelledby="product-title">
        <ProductGallery images={galleryImages} alt={product.imageAlt} model={product.model} />
        <div className="product-detail-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> {product.categoryLabel} / {product.series}</p>
          <p className="product-model">BOSCH MODEL {product.model}</p>
          <h1 id="product-title">Bosch {product.model} – {product.name}</h1>
          <p className="product-detail-summary">{product.summary}</p>
          <section className="product-classification" aria-label="Product series and category">
            <div><span>Series</span><strong>{product.series}</strong></div>
            <div><span>Product category</span><strong>{product.category}</strong></div>
          </section>
          <section className="product-local-buying-note" aria-label={`Local buying information for Bosch ${product.model}`}>
            <h2>Buy Bosch {product.model} in Bhubaneswar &amp; Cuttack</h2>
            <p>Explore the Bosch {product.series} {product.category.toLowerCase()} at Rajlaxmi Bosch. Review the model-specific features, dimensions and technical details published by Bosch before choosing the appliance. Our Bhubaneswar showroom can help with product comparisons, installation questions and local delivery enquiries.</p>
            <p><strong>Bosch India MRP: {product.manufacturerMrp != null ? formatRupees(product.manufacturerMrp) : "MRP on enquiry"}.</strong> Contact Rajlaxmi Enterprises for the current offer price, stock status and delivery availability in Bhubaneswar or Cuttack.</p>
          </section>
          <section className="product-detail-feature-section" aria-labelledby="product-features-title">
            <h2 id="product-features-title">Key features of Bosch {product.model}</h2>
            <ul className="product-highlights product-detail-highlights">{product.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          {product.category === "Dishwashers" && (
            <section className="product-detail-feature-section" aria-labelledby="dishwasher-use-title">
              <h2 id="dishwasher-use-title">Using and comparing this Bosch dishwasher</h2>
              <p>Before choosing, compare the verified model details below with your household's usual dish load and kitchen routine. Water consumption and connectivity are shown only when present in the Bosch catalogue record; unavailable specifications are not assumed.</p>
              {dishwasherDetails.length > 0 ? (
                <dl className="product-extra-spec-grid">
                  {dishwasherDetails.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
                </dl>
              ) : <p>Additional everyday-use details are not yet available in the verified catalogue record. Check the official Bosch product information for the complete programme and operating details.</p>}
              <p>For the full range, compare other <a href="/bosch/dishwashers-bhubaneswar">Bosch dishwashers in Bhubaneswar and Cuttack</a>. Confirm current stock and offer price with Rajlaxmi Enterprises.</p>
            </section>
          )}
          <section className="product-detail-feature-section" aria-labelledby="model-at-a-glance-title">
            <h2 id="model-at-a-glance-title">Bosch {product.model}: model details at a glance</h2>
            <p>{buyingFocus}</p>
            {modelAtAGlance.length ? (
              <dl className="product-extra-spec-grid">
                {modelAtAGlance.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
              </dl>
            ) : (
              <p>Detailed values for this model are not yet available in the verified catalogue record. Please check the official Bosch product information before purchase.</p>
            )}
          </section>
          <section className="detail-pricing" aria-label="Product pricing">
            <div className="detail-price-row"><span>Bosch MRP</span><strong>{product.manufacturerMrp != null ? formatRupees(product.manufacturerMrp) : "MRP on enquiry"}</strong></div>
            <div className="detail-price-row"><span>Rajlaxmi Enterprise offer price</span><strong>Enquire for price</strong></div>
            <p>Ask Rajlaxmi Enterprises for our current offer, stock and delivery details.</p>
          </section>
          <div className="product-detail-actions"><a className="button button-dark" href="/#contact">Enquire for Price <span aria-hidden="true">↗</span></a><a className="text-link" href="/catalogue">Explore more models →</a></div>
          <p className="product-source-note">Rajlaxmi stock &amp; delivery: {product.retailer.availability === "enquiry" ? "Please enquire for local availability." : product.retailer.availability}</p>
          <p className="product-source-note">Product information checked against Bosch Home Appliances India on {product.sourceChecked}. Specifications shown are those published for this model; contact Rajlaxmi for clarification or current availability.</p>
          {categoryLanding && <p className="product-source-note"><a href={categoryLanding.href}>{categoryLanding.label} →</a></p>}
          <p className="product-source-note"><a href="/bosch-appliances-cuttack">Bosch appliance enquiries for Cuttack →</a></p>
        </div>
      </section>
      <section className="product-spec-section" aria-labelledby="product-specs-title">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> BOSCH PRODUCT DETAILS</p>
          <h2 id="product-specs-title">Technical<br /><em>specifications.</em></h2>
          <p className="product-spec-intro">Model-specific technical information published for Bosch {product.model}. Only verified values are shown; unavailable values are not guessed.</p>
        </div>
        <div className="product-spec-groups">
          {specSections.map((section) => {
            const rows = technicalSpecs.filter((spec) => section.test(spec.label));
            return rows.length ? (
              <section className="product-spec-group" key={section.title}>
                <h3>{section.title}</h3>
                <dl className="product-spec-table">
                  {rows.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
                </dl>
              </section>
            ) : null;
          })}
          {!technicalSpecs.length && <p className="product-data-note">Detailed technical specifications have not yet been verified for this model.</p>}
        </div>
      </section>

      <section className="product-detail-extra-section" aria-labelledby="product-dimensions-title">
        <div className="product-detail-extra-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> FIT &amp; CAPACITY</p>
          <h2 id="product-dimensions-title">Dimensions<br /><em>&amp; capacity.</em></h2>
        </div>
        {dimensionAndCapacitySpecs.length ? (
          <dl className="product-extra-spec-grid">
            {dimensionAndCapacitySpecs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
          </dl>
        ) : (
          <p className="product-data-note">Dimensions and capacity details are not currently verified in the catalogue for this model. Please refer to the official Bosch product documentation or ask our team before planning installation.</p>
        )}
      </section>

      {(energyRatingApplies || energySpecs.length > 0) && (
        <section className="product-energy-section" aria-labelledby="product-energy-title">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> EFFICIENCY INFORMATION</p>
            <h2 id="product-energy-title">Energy<br /><em>rating.</em></h2>
          </div>
          {energySpecs.length ? (
            <dl className="product-extra-spec-grid">
              {energySpecs.map((spec) => <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
            </dl>
          ) : (
            <p className="product-data-note">An energy label or consumption value has not yet been verified for this exact model. Where applicable, check the product's current BEE label and Bosch documentation before comparing ratings.</p>
          )}
        </section>
      )}

      <section className="product-documents-section" aria-labelledby="product-documents-title">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" /> OFFICIAL PRODUCT DOCUMENTS</p>
          <h2 id="product-documents-title">Guides for<br /><em>your appliance.</em></h2>
          <p>Open the official Bosch product information and support resources for this exact model.</p>
        </div>
        <div className="product-document-links">
          <a href={product.officialUrl} target="_blank" rel="noreferrer">
            <span className="product-document-icon" aria-hidden="true">↗</span>
            <span><strong>Product brochure &amp; information</strong><small>Open the official Bosch product page for available product literature</small></span>
            <span className="product-document-arrow" aria-hidden="true">↗</span>
          </a>
          <a href={product.documentsUrl} target="_blank" rel="noreferrer">
            <span className="product-document-icon" aria-hidden="true">PDF</span>
            <span><strong>User manual</strong><small>Find the manual using model number {product.model} on Bosch support</small></span>
            <span className="product-document-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="rajlaxmi-reasons" aria-labelledby="rajlaxmi-reasons-title">
        <div className="rajlaxmi-reasons-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> THE RAJLAXMI PROMISE</p>
          <h2 id="rajlaxmi-reasons-title">Why buy from<br /><em>RAJLAXMI ENTERPRISES?</em></h2>
          <p>More than appliances. A trusted local team to help you choose with confidence.</p>
        </div>
        <div className="rajlaxmi-reasons-grid">
          <article><span aria-hidden="true">🚚</span><div><h3>Delivery across Bhubaneswar &amp; Cuttack</h3><p>Convenient local delivery for your Bosch home appliance. Contact us to confirm availability and timelines.</p></div></article>
          <article><span aria-hidden="true">🛠️</span><div><h3>Installation assistance</h3><p>Installation assistance is available on request to help you get started with your new appliance.</p></div></article>
          <article><span aria-hidden="true">🧾</span><div><h3>GST invoice available</h3><p>Get a GST invoice for eligible purchases, including business requirements.</p></div></article>
          <article><span aria-hidden="true">💯</span><div><h3>100% genuine Bosch products</h3><p>Shop genuine Bosch home appliances with applicable manufacturer warranty support.</p></div></article>
          <article><span aria-hidden="true">🏬</span><div><h3>Visit our Bhubaneswar store</h3><p>Visit us for product guidance, questions and in-person support before or after your purchase.</p></div></article>
          <article><span aria-hidden="true">💬</span><div><h3>Personal product guidance</h3><p>Ask our team to compare model features, dimensions, installation requirements and local availability.</p></div></article>
        </div>
      </section>
      <style>{`
        .product-local-buying-note{margin:20px 0;padding:20px 22px;background:#f1f2ef;border-left:3px solid #c82026}.product-local-buying-note h2{font-size:18px;line-height:1.35;margin:0 0 9px}.product-local-buying-note p{font-size:14px;line-height:1.75;color:#4f514d;margin:7px 0}.product-model-faq{padding:56px 8.3%;background:#f7f7f4}.product-model-faq h2{font-size:clamp(26px,3vw,38px);margin:0 0 24px}.product-model-faq-list{display:grid;grid-template-columns:1fr 1fr;gap:12px}.product-model-faq-list article{padding:18px;background:#fff;border:1px solid #e2e2dc}.product-model-faq-list h3{font-size:15px;margin:0 0 8px}.product-model-faq-list p{font-size:14px;line-height:1.7;color:#5c5e58;margin:0}@media(max-width:600px){.product-model-faq{padding:42px 6%}.product-model-faq-list{grid-template-columns:1fr}}
        .rajlaxmi-reasons{padding:64px 8.3%;background:#eae9e3;display:grid;grid-template-columns:.8fr 1.2fr;gap:7%;align-items:start}
        .rajlaxmi-reasons-heading h2{font-size:clamp(30px,3.5vw,44px);line-height:1.12;letter-spacing:-.04em;margin:0 0 18px}
        .rajlaxmi-reasons-heading>p:last-child{font-size:15px;line-height:1.8;color:#62645e;max-width:340px}
        .rajlaxmi-reasons-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
        .rajlaxmi-reasons-grid article{display:flex;gap:13px;align-items:flex-start;padding:18px;background:#f8f8f5;border:1px solid #deded7;min-width:0}
        .rajlaxmi-reasons-grid article>span{font-size:24px;line-height:1.3;flex:0 0 auto}
        .rajlaxmi-reasons-grid h3{font-size:15px;line-height:1.4;margin:0 0 7px;font-weight:600}
        .rajlaxmi-reasons-grid p{font-size:13px;line-height:1.65;color:#62645e;margin:0}
        @media(max-width:760px){.rajlaxmi-reasons{padding:48px 6%;grid-template-columns:1fr;gap:20px}.rajlaxmi-reasons-grid{grid-template-columns:1fr 1fr;gap:8px}.rajlaxmi-reasons-grid article{padding:13px;gap:9px}.rajlaxmi-reasons-grid article>span{font-size:21px}.rajlaxmi-reasons-grid h3{font-size:14px}.rajlaxmi-reasons-grid p{font-size:12px}}
        @media(max-width:420px){.rajlaxmi-reasons-grid{grid-template-columns:1fr}}
      `}</style>

      <section className="product-related-section" aria-labelledby="product-related-title">
        <div className="product-related-heading">
          <div><p className="eyebrow"><span className="eyebrow-line" /> KEEP EXPLORING</p><h2 id="product-related-title">Related<br /><em>products.</em></h2></div>
          <a className="text-link" href="/catalogue">View full catalogue →</a>
        </div>
        {relatedProducts.length ? (
          <div className="product-related-grid">
            {relatedProducts.map((item) => (
              <a className="product-related-card" href={`/catalogue/${item.model.toLowerCase()}`} key={item.model}>
                <div className="product-related-image"><img src={item.image} alt={item.imageAlt} loading="lazy" /></div>
                <div className="product-related-copy"><span>{item.series} · {item.category}</span><h3>{item.name}</h3><p>Model {item.model}</p><strong>View product ↗</strong></div>
              </a>
            ))}
          </div>
        ) : <p className="product-data-note">More related models will appear as the verified catalogue expands.</p>}
      </section>

<section className="product-model-faq" aria-labelledby="product-model-faq-title">
        <p className="eyebrow"><span className="eyebrow-line" /> MODEL INFORMATION</p>
        <h2 id="product-model-faq-title">Bosch {product.model} – common questions</h2>
        <div className="product-model-faq-list">
          <article><h3>What type of appliance is Bosch {product.model}?</h3><p>It is a {product.series} {product.name.toLowerCase()} in the {product.category.toLowerCase()} category. Refer to the official Bosch product information for the model's intended use and compatibility.</p></article>
          <article><h3>What are the key features of this model?</h3><p>{product.highlights.length ? product.highlights.join("; ") + "." : "Review the verified model specifications shown above and the official Bosch product page."}</p></article>
          <article><h3>Where can I check the technical specifications?</h3><p>The specifications on this page are referenced from the Bosch India product catalogue for model {product.model}. {verifiedSpecs.slice(0,4).map((spec) => spec.label + ": " + spec.value).join("; ")}.</p></article>
          <article><h3>What is the Bosch MRP for {product.model}?</h3><p>{product.manufacturerMrp != null ? `The Bosch India catalogue lists an MRP of ${formatRupees(product.manufacturerMrp)}.` : "A verified manufacturer MRP is not currently available in this catalogue record. Please enquire for the latest MRP."} Rajlaxmi's current offer price is available on enquiry.</p></article>
          <article><h3>Can I buy this Bosch appliance in Bhubaneswar or Cuttack?</h3><p>Contact Rajlaxmi Enterprises, Bosch Brand Store in Bhubaneswar, to check current stock, offer price, delivery options and installation guidance for Bhubaneswar and Cuttack.</p></article>
        </div>
        <p className="product-source-note">Product details are referenced from Bosch Home Appliances India. Catalogue record last checked: {product.sourceChecked}. Specifications, MRP and availability can change; confirm before purchase.</p>
      </section>
            <section className="product-warranty-note"><div><p className="eyebrow">BOSCH MANUFACTURER WARRANTY</p><h2>Warranty coverage, clearly explained.</h2><p>Warranty duration and covered components depend on the appliance category and, in some cases, the exact model. Confirm coverage against the product warranty card and Bosch’s current terms.</p></div><a className="text-link" href="/warranty">View Bosch warranty information →</a></section>
      <footer className="catalogue-footer"><a href="/">rajlaxmi<span>.</span> ENTERPRISES</a><span>Bosch Brand Store · Serving Bhubaneswar & Cuttack</span><div className="catalogue-footer-links"><a href="/terms">Terms &amp; Conditions</a><a href="/warranty">Warranty Information</a><a href={product.officialUrl} target="_blank" rel="noreferrer">Official Bosch details ↗</a></div></footer>
    </main>
  );
}

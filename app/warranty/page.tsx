import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Bosch Appliance Warranty in India | Bhubaneswar & Cuttack | Rajlaxmi" },
  description: "Understand Bosch washing machine, refrigerator and dishwasher warranty periods, coverage conditions and official service contacts. Serving Bhubaneswar and Cuttack.",
  alternates: { canonical: "/warranty" },
  openGraph: {
    type: "website",
    url: "https://rajlaxmibosch.com/warranty",
    title: "Bosch Appliance Warranty in India | Rajlaxmi Bosch",
    description: "Review Bosch Home Appliances warranty periods, additional component coverage and official service information.",
    siteName: "RAJLAXMI ENTERPRISES",
    locale: "en_IN",
  },
};

const source = "https://www.bosch-home.in/experience-bosch/warranty-terms-and-conditions";
const faqs = [
  { question: "How long is the standard Bosch home appliance warranty?", answer: "The standard period depends on the appliance category. The Bosch India warranty table summarised here lists 2 years for dishwashers and most washing machine categories, and 1 year for refrigerators. Check the exact model and current Bosch warranty terms before relying on a period." },
  { question: "Do Bosch appliances have additional motor or compressor warranty?", answer: "Some categories and selected models have additional coverage for named components, such as washing machine motors or refrigerator compressors. Additional coverage is not universal and may have separate conditions. Confirm the exact E-Nr/model and warranty card." },
  { question: "Does Bosch warranty cover every repair?", answer: "No. Bosch warranty is subject to its terms and exclusions. Consumables, normal wear, routine maintenance, misuse and unauthorised repairs may not be covered. Labour, visit or transport charges may also be treated differently under additional component coverage." },
  { question: "Where can I contact Bosch for warranty service in India?", answer: "Bosch Home Appliances India lists toll-free support at 1800 266 1880, Monday to Saturday, 8 am to 8 pm, email service.in@bosch-home.com and WhatsApp +91 84510 00555. Confirm current contact details on Bosch's official website." },
  { question: "Can Rajlaxmi Enterprises extend the Bosch manufacturer warranty?", answer: "No. Rajlaxmi Enterprises is an independently owned authorised retailer. Bosch Home Appliances India governs manufacturer warranty obligations and service conditions. Rajlaxmi does not independently alter or extend that warranty." },
];
const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function WarrantyPage() {
  return (
    <main className="legal-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className="catalogue-topline"><a className="catalogue-back" href="/">← Rajlaxmi Enterprises</a><span>BOSCH HOME APPLIANCES · CUSTOMER INFORMATION</span></div>
      <header className="legal-hero">
        <p className="eyebrow">BOSCH HOME APPLIANCES · INDIA</p>
        <h1>Bosch warranty<br/><em>information.</em></h1>
        <p>Check the published warranty periods for Bosch washing machines, refrigerators, dishwashers and other home appliances. Bosch’s current terms, the exact model and the warranty documents supplied with the appliance always take precedence.</p>
      </header>
      <article className="legal-content">
        <div className="legal-callout"><p><strong>Important:</strong> This page is a customer-friendly summary of Bosch India warranty information, not a separate warranty promise from Rajlaxmi Enterprises. Additional coverage is generally limited to the named component and may apply only to selected models. Confirm the exact E-Nr/model and warranty card.</p></div>
        <h2>Standard Bosch warranty by appliance category</h2>
        <p>The table below summarises the warranty periods published by Bosch India. The additional coverage column refers only to the component or condition stated; it should not be read as an extension of the full-appliance warranty.</p>
        <table className="legal-table"><thead><tr><th>Appliance category</th><th>Standard warranty</th><th>Additional coverage</th></tr></thead><tbody>
          <tr><td>Top-load washing machines</td><td>2 years</td><td>8 years on motor</td></tr>
          <tr><td>Semi-automatic washing machines</td><td>2 years</td><td>5 years on wash motor</td></tr>
          <tr><td>Front-load washing machines – listed entry models</td><td>2 years</td><td>10 years on motor</td></tr>
          <tr><td>Front-load washing machines – listed mid/premium models</td><td>3 years</td><td>9 years on motor</td></tr>
          <tr><td>Washer dryers</td><td>2 years</td><td>10 years on motor</td></tr>
          <tr><td>Dryers</td><td>2 years</td><td>Not applicable</td></tr>
          <tr><td>Refrigerators</td><td>1 year</td><td>9 years on compressor</td></tr>
          <tr><td>Dishwashers</td><td>2 years</td><td>8 years against rust-through on inner tub</td></tr>
          <tr><td>Hoods, hobs, ovens and microwaves</td><td>2 years</td><td>3 years on motor, subject to Bosch conditions and model exceptions</td></tr>
          <tr><td>Freestanding microwave cookers</td><td>2 years</td><td>5 years on magnetron, PCB and transformer</td></tr>
        </tbody></table>
        <p>Source: Bosch India’s published warranty table. Bosch’s terms contain model-specific exceptions and selected-model lists. Do not assume a category-level additional warranty applies to every model.</p>
        <h2>What Bosch warranty generally covers</h2>
        <p>Standard warranty covers manufacturing defects in materials, parts and workmanship under normal use as described in the instruction manual. The first-purchase warranty period starts on the purchase date and is non-transferable.</p>
        <h2>Important warranty conditions and exclusions</h2>
        <ul>
          <li>Installation, repairs and removal must be carried out by Bosch-authorised service personnel.</li>
          <li>Additional warranty is limited to the component stated by Bosch. Labour, visit, transport or other charges may apply under Bosch’s terms.</li>
          <li>Consumables, normal wear and tear, routine maintenance, cleaning and certain plastic, glass or rubber parts are excluded.</li>
          <li>Misuse, unauthorised repairs or modifications, unsuitable detergents, abnormal power supply, pests, accidents, transport damage and improper storage may not be covered.</li>
          <li>Bosch states these warranty conditions apply to appliances purchased in India; shipping an appliance abroad voids the warranty.</li>
        </ul>
        <h2>How to prepare for a Bosch warranty claim</h2>
        <p>Keep the purchase invoice, warranty card, appliance model or E-Nr and serial details ready. For model-specific confirmation, warranty registration or service booking, contact Bosch directly.</p>
        <h2>Official Bosch service contact in India</h2>
        <ul>
          <li>Toll-free: <strong>1800 266 1880</strong></li>
          <li>Service hours: Monday–Saturday, 8 am–8 pm</li>
          <li>Email: <a className="legal-source-link" href="mailto:service.in@bosch-home.com">service.in@bosch-home.com</a></li>
          <li>WhatsApp: <a className="legal-source-link" href="https://wa.me/918451000555">+91 84510 00555</a></li>
        </ul>
        <h2>Bosch warranty questions answered</h2>
        {faqs.map((item) => <section key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></section>)}
        <p><a className="legal-source-link" href={source} target="_blank" rel="noreferrer">Read the complete Bosch India Warranty Terms &amp; Conditions ↗</a></p>
        <div className="legal-callout"><p>Rajlaxmi Enterprises is an independently owned authorised retailer with a showroom in Bhubaneswar, serving Bhubaneswar and Cuttack. Manufacturer warranty obligations and after-sales service are governed by Bosch Home Appliances India. Rajlaxmi does not independently extend or alter Bosch’s manufacturer warranty.</p></div>
      </article>
      <footer className="legal-footer"><a href="/">Rajlaxmi Enterprises</a><span>Independently owned authorised retailer · Bhubaneswar &amp; Cuttack</span><a href="/terms">Terms &amp; Conditions</a></footer>
    </main>
  );
}

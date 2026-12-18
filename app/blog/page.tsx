import type { Metadata } from "next";
import Link from "next/link";
import { blogArticles } from "./blog-data";

// Ensure the journal landing page is emitted as a static route by Next.js/Vercel.
export const dynamic = "force-static";
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Bosch Appliance Guides & Buying Advice | Rajlaxmi Enterprises" },
  description: "Detailed Bosch appliance buying guides, comparisons and local advice for customers in Bhubaneswar and Cuttack, Odisha.",
  alternates: { canonical: "/blog" },
  openGraph: { type: "website", url: "https://rajlaxmibosch.com/blog", title: "Bosch Appliance Guides | Rajlaxmi Enterprises", description: "Buying guides and practical advice for Bosch home appliances in Odisha.", siteName: "Rajlaxmi Enterprises", locale: "en_IN" },
};

export default function BlogIndexPage() {
  return (
    <main className="blog-page">
      <header className="blog-topbar"><Link href="/" className="blog-brand">rajlaxmi<span>.</span><small>ENTERPRISES · BOSCH HOME APPLIANCES</small></Link><nav><Link href="/catalogue">Catalogue</Link><Link href="/blog" aria-current="page">Guides &amp; advice</Link><Link href="/#contact">Enquire</Link></nav></header>
      <section className="blog-hero">
        <p className="blog-eyebrow">THE RAJLAXMI JOURNAL · BHUBANESWAR &amp; CUTTACK</p>
        <h1>Choose with<br/><em>confidence.</em></h1>
        <p>Practical guides to Bosch home appliances, written to help you compare features, plan your space and make a considered choice for your home.</p>
        <div className="blog-hero-meta"><span>BUYING GUIDES</span><i/> <span>PRODUCT COMPARISONS</span><i/> <span>LOCAL ADVICE</span></div>
      </section>
      <section className="blog-listing">
        <div className="blog-section-heading"><div><p className="blog-eyebrow">EXPLORE THE JOURNAL</p><h2>Ideas for better<br/><em>everyday living.</em></h2></div><p>Clear explanations, model-specific pointers and practical questions to ask before you buy.</p></div>
        <div className="blog-grid">
          {blogArticles.map((article, index) => (
            <article className={index === 0 ? "blog-card blog-card-featured" : "blog-card"} key={article.slug}>
              <Link href={`/blog/${article.slug}`} className="blog-card-image"><img src={article.image} alt={article.imageAlt} loading={index < 2 ? "eager" : "lazy"}/><span>{article.category}</span></Link>
              <div className="blog-card-copy"><div className="blog-card-meta"><span>{new Date(article.publishedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase()}</span><span>{article.readTime}</span></div><h3><Link href={`/blog/${article.slug}`}>{article.title}</Link></h3><p>{article.description}</p><Link className="blog-read-link" href={`/blog/${article.slug}`}>Read the guide <span>↗</span></Link></div>
            </article>
          ))}
        </div>
      </section>
      <section className="blog-cta"><div><p className="blog-eyebrow">NEED HELP CHOOSING?</p><h2>Talk to the<br/><em>Rajlaxmi team.</em></h2></div><div><p>Share a model number or tell us what you need. We can help you check current pricing, availability and delivery arrangements in Bhubaneswar and Cuttack.</p><a className="blog-button" href="https://wa.me/?text=Hello%20Rajlaxmi%20Enterprises%2C%20I%20would%20like%20help%20choosing%20a%20Bosch%20home%20appliance.">Enquire on WhatsApp ↗</a></div></section>
      <footer className="blog-footer"><Link href="/">Rajlaxmi Enterprises</Link><span>Bosch Brand Store · Bhubaneswar, Odisha</span><Link href="/catalogue">Explore catalogue ↗</Link></footer>
    </main>
  );
}

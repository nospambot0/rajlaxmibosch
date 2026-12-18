import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogArticles, getBlogArticle } from "../blog-data";

const siteUrl = "https://rajlaxmibosch.com";

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) return { title: "Article not found" };
  const canonical = `/blog/${article.slug}`;
  return {
    title: { absolute: `${article.title} | Rajlaxmi Enterprises` },
    description: article.description,
    keywords: [article.keyword, "Bosch appliances Bhubaneswar", "Bosch appliances Cuttack", "Rajlaxmi Enterprises"],
    alternates: { canonical },
    openGraph: { type: "article", url: `${siteUrl}${canonical}`, title: article.title, description: article.description, siteName: "Rajlaxmi Enterprises", locale: "en_IN", publishedTime: new Date(article.publishedAt).toISOString(), images: [{ url: article.image, alt: article.imageAlt }] },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [article.image] },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) notFound();
  const articleUrl = `${siteUrl}/blog/${article.slug}`;
  const publishedDate = new Date(article.publishedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" }).toUpperCase();
  const structuredData = [
    { "@context": "https://schema.org", "@type": "BlogPosting", "@id": `${articleUrl}#article`, headline: article.title, description: article.description, image: [article.image], datePublished: new Date(article.publishedAt).toISOString(), dateModified: new Date(article.updatedAt || article.publishedAt).toISOString(), author: { "@type": "Organization", name: "Rajlaxmi Enterprises Editorial Team", url: siteUrl }, publisher: { "@type": "Organization", name: "Rajlaxmi Enterprises", url: siteUrl }, mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl }, inLanguage: "en-IN", keywords: article.keyword },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }, { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` }, { "@type": "ListItem", position: 3, name: article.shortTitle, item: articleUrl }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: article.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }
  ];
  return (
    <main className="blog-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className="blog-topbar"><Link href="/" className="blog-brand">rajlaxmi<span>.</span><small>ENTERPRISES · BOSCH HOME APPLIANCES</small></Link><nav><Link href="/catalogue">Catalogue</Link><Link href="/blog">Guides &amp; advice</Link><Link href="/#contact">Enquire</Link></nav></header>
      <article className="blog-article">
        <div className="blog-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/blog">Blog</Link><span>/</span><span>{article.shortTitle}</span></div>
        <header className="blog-article-header"><p className="blog-eyebrow">{article.category.toUpperCase()} · RAJLAXMI ENTERPRISES</p><h1>{article.title}</h1><p className="blog-article-intro">{article.intro}</p><div className="blog-card-meta"><span>{publishedDate}</span><span>{article.readTime}</span><span>BHUBANESWAR · CUTTACK · ODISHA</span></div></header>
        <figure className="blog-article-hero"><img src={article.image} alt={article.imageAlt}/><figcaption>{article.imageAlt}. Image source: Bosch Home Appliances product imagery.</figcaption></figure>
        <div className="blog-article-layout">
          <aside className="blog-toc"><strong>IN THIS GUIDE</strong><ol>{article.sections.map((section, index) => <li key={section.heading}><a href={`#section-${index+1}`}>{section.heading.replace(/^\d+\.\s*/, "")}</a></li>)}<li><a href="#frequently-asked-questions">Frequently asked questions</a></li></ol><Link href="/catalogue" className="blog-toc-cta">Browse catalogue ↗</Link></aside>
          <div className="blog-article-content">
            {article.sections.map((section, index) => (
              <section id={`section-${index+1}`} key={section.heading} className="blog-content-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
                {section.table && <div className="blog-table-wrap"><table><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row) => <tr key={row[0]}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody></table></div>}
                {section.note && <div className="blog-note">{section.note}</div>}
              </section>
            ))}
            <section className="blog-faq" id="frequently-asked-questions"><p className="blog-eyebrow">GOOD TO KNOW</p><h2>Frequently asked questions</h2>{article.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</section>
            <section className="blog-related"><p className="blog-eyebrow">KEEP EXPLORING</p><h2>Related pages</h2><div>{article.related.map((item) => <Link key={item.href} href={item.href}>{item.label}<span>↗</span></Link>)}</div></section>
            <section className="blog-article-cta"><p className="blog-eyebrow">PERSONAL GUIDANCE IN ODISHA</p><h2>Still deciding?<br/><em>Let's talk it through.</em></h2><p>Send Rajlaxmi Enterprises the model number or your requirements. Ask us to confirm current price, stock and delivery arrangements for Bhubaneswar or Cuttack.</p><a className="blog-button" href="https://wa.me/?text=Hello%20Rajlaxmi%20Enterprises%2C%20I%20read%20your%20guide%20and%20would%20like%20to%20enquire%20about%20Bosch%20appliances.">Enquire on WhatsApp ↗</a></section>
          </div>
        </div>
      </article>
      <footer className="blog-footer"><Link href="/">Rajlaxmi Enterprises</Link><span>Bosch Brand Store · Bhubaneswar, Odisha</span><Link href="/blog">More buying guides ↗</Link></footer>
    </main>
  );
}

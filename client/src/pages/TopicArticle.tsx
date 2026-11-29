import { Link } from "wouter";
import { articleBySlug, HUBS } from "../data/expansionTopics";

export function TopicArticle({ hub, slug }: { hub: "space-weather" | "exoplanets"; slug: string }) {
  const article = articleBySlug(slug);
  if (!article || article.hub !== hub) {
    return <p style={{ color: "var(--text-primary)" }}>This article is not on the site.</p>;
  }
  return (
    <article className="mx-auto max-w-3xl space-y-4">
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        <Link href={`/${hub}`}><a style={{ color: "var(--accent-cyan)" }}>{HUBS[hub].title}</a></Link>
      </p>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.description,
        dateModified: article.updated,
        author: { "@type": "Organization", name: "Orbital Simulator Hub" },
        citation: article.sourceUrl,
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.orbitalsimulatorhub.com/" },
          { "@type": "ListItem", position: 2, name: HUBS[hub].title, item: `https://www.orbitalsimulatorhub.com/${hub}` },
          { "@type": "ListItem", position: 3, name: article.title, item: `https://www.orbitalsimulatorhub.com/${hub}/${article.slug}` },
        ],
      })}</script>
      <h1 className="text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>{article.title}</h1>
      <p style={{ color: "var(--text-secondary)" }}>{article.question}</p>
      {article.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 24)} className="leading-7" style={{ color: "var(--text-secondary)" }}>{paragraph}</p>
      ))}
      {article.simulator && (
        <p><Link href={article.simulator}><a className="font-semibold" style={{ color: "var(--accent-cyan)" }}>Open the model</a></Link></p>
      )}
      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
        Source: <a href={article.sourceUrl} style={{ color: "var(--accent-cyan)" }}>{article.sourceName}</a>. Updated {article.updated}. Written by Orbital Simulator Hub. Not a peer-reviewed paper.
      </p>
      <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>Related</h2>
      <ul>
        {article.related.map((slug) => (
          <li key={slug}><Link href={`/${hub}/${slug}`}><a style={{ color: "var(--accent-cyan)" }}>{slug.replace(/-/g, " ")}</a></Link></li>
        ))}
      </ul>
    </article>
  );
}

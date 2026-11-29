import { Link } from "wouter";
import { articlesFor, HUBS, type ExpansionArticle } from "../data/expansionTopics";

export function TopicHub({ hub }: { hub: ExpansionArticle["hub"] }) {
  const info = HUBS[hub];
  const articles = articlesFor(hub);
  const tool = hub === "space-weather" ? "/simulators/solar-storm" : "/simulators/habitable-zone";
  const toolLabel = hub === "space-weather" ? "Solar storm model" : "Habitable zone calculator";
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <p className="text-xs uppercase tracking-widest" style={{ color: "var(--accent-cyan)" }}>Topic hub</p>
      <h1 className="text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>{info.title}</h1>
      <p style={{ color: "var(--text-secondary)" }}>{info.description}</p>
      <p><Link href={tool}><a className="font-semibold" style={{ color: "var(--accent-cyan)" }}>{toolLabel}</a></Link></p>
      <ul className="space-y-3">
        {articles.map((article) => (
          <li key={article.slug}>
            <Link href={`/${hub}/${article.slug}`}><a className="font-semibold" style={{ color: "var(--text-primary)" }}>{article.title}</a></Link>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{article.description}</p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function ExoplanetHub() {
  return <TopicHub hub="exoplanets" />;
}

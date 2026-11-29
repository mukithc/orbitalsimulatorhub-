import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { BLOG_POSTS, isSubstantialPost } from "../client/src/data/blogPosts";
import { ALL_ASTRONAUTS } from "../client/src/data/astronauts";
import { ALL_PLANETS } from "../client/src/data/planets";
import { ALL_MISSIONS } from "../client/src/data/missions";
import { SEO_CONFIGS } from "../client/src/data/seo-config";
import { EXPANSION_ARTICLES } from "../client/src/data/expansionTopics";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = fs.readFileSync(path.join(root, "client/src/App.tsx"), "utf8");
const paths = new Set<string>(["/"]);
for (const match of app.matchAll(/path="([^"]+)"/g)) {
  if (!match[1].includes(":")) paths.add(match[1]);
}
for (const key of Object.keys(SEO_CONFIGS)) paths.add(key);
for (const post of BLOG_POSTS) {
  if (isSubstantialPost(post)) paths.add(`/blog/${post.slug}`);
}
for (const person of ALL_ASTRONAUTS) paths.add(`/astronauts/${person.slug}`);
for (const planet of ALL_PLANETS) paths.add(`/planets/${planet.slug}`);
for (const mission of ALL_MISSIONS) paths.add(`/missions/${mission.slug}`);
for (const article of EXPANSION_ARTICLES) paths.add(`/${article.hub}/${article.slug}`);
paths.add("/exoplanets");
paths.add("/simulators/solar-storm");
paths.add("/simulators/habitable-zone");
const categories = new Set(BLOG_POSTS.map((post) => post.category));
for (const category of categories) paths.add(`/blog/category/${category}`);

const outDir = path.join(root, "netlify/edge-functions");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "paths.json"), JSON.stringify([...paths].sort()));
console.log(`Wrote ${paths.size} indexable paths.`);

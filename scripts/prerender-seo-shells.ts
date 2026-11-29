/**
 * Writes a unique index.html for key routes so the first HTML response
 * is not a copy of the homepage. Netlify serves dist/<route>/index.html
 * before the SPA fallback because the catch-all rewrite is not forced.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getSEOConfig } from "../client/src/data/seo-config";
import { ALL_ASTRONAUTS } from "../client/src/data/astronauts";
import { ALL_PLANETS } from "../client/src/data/planets";
import { ALL_MISSIONS } from "../client/src/data/missions";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distIndex = path.join(root, "dist", "index.html");
const SITE = "https://www.orbitalsimulatorhub.com";

const DROP = [
  "<!-- Structured Data: FAQ",
  "<!-- Structured Data: HowTo",
  "<!-- Structured Data: BreadcrumbList",
  "<!-- Structured Data: ItemList",
  "<!-- Structured Data: Course",
  "<!-- Structured Data: SoftwareApplication",
];

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripMarked(html: string): string {
  let out = html;
  for (const marker of DROP) {
    const start = out.indexOf(marker);
    if (start < 0) continue;
    const scriptEnd = out.indexOf("</script>", start);
    if (scriptEnd < 0) continue;
    out = out.slice(0, start) + out.slice(scriptEnd + "</script>".length);
  }
  return out;
}

function replaceTag(html: string, pattern: RegExp, replacement: string, label: string): string {
  if (!pattern.test(html)) throw new Error(`Missing ${label} in dist/index.html`);
  return html.replace(pattern, replacement);
}

function shell(html: string, page: { path: string; title: string; description: string; h1: string; body: string; jsonLd?: object }): string {
  const url = `${SITE}${page.path}/`;
  let out = stripMarked(html);
  out = replaceTag(out, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`, "title");
  out = replaceTag(
    out,
    /<meta name="title" content="[^"]*" \/>/,
    `<meta name="title" content="${esc(page.title)}" />`,
    "meta title",
  );
  out = replaceTag(
    out,
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${esc(page.description)}" />`,
    "description",
  );
  out = replaceTag(out, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`, "canonical");
  out = out.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g, (tag) =>
    tag.replace(/href="[^"]*"/, `href="${url}"`),
  );
  out = replaceTag(out, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(page.title)}" />`, "og:title");
  out = replaceTag(
    out,
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    "og:description",
  );
  out = replaceTag(out, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`, "og:url");
  out = replaceTag(out, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(page.title)}" />`, "twitter:title");
  out = replaceTag(
    out,
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    "twitter:description",
  );

  const open = out.indexOf('<div id="seo-static"');
  const innerStart = out.indexOf(">", open) + 1;
  const innerEnd = out.indexOf("</div>", innerStart);
  if (open < 0 || innerEnd < 0) throw new Error("seo-static block missing");
  const crumbs = page.path.split("/").filter(Boolean);
  const links = `<p><a href="/simulator">3D orbit simulator</a> · <a href="/calculators">Orbit calculators</a> · <a href="/astronauts">Astronaut database</a> · <a href="/compare/orbits">LEO vs MEO vs GEO</a></p>`;
  const block = `\n      <h1 style="font-size:1.75rem;margin:0 0 0.75rem;color:#fff;">${esc(page.h1)}</h1>\n      ${page.body}\n      ${links}\n    `;
  out = out.slice(0, innerStart) + block + out.slice(innerEnd);
  out = out.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><div style="padding:2rem;font-family:system-ui;max-width:48rem;margin:2rem auto;color:#e2e8f0;background:#0f172a;"><h1 style="font-size:1.5rem;margin-bottom:0.75rem;color:#fff;">${esc(page.h1)}</h1><p style="line-height:1.6;">${esc(page.description)}</p></div></noscript>`,
  );

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      ...crumbs.map((seg, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: seg.replace(/-/g, " "),
        item: `${SITE}/${crumbs.slice(0, i + 1).join("/")}`,
      })),
    ],
  };
  const extra = page.jsonLd ? `\n    <script type="application/ld+json">${JSON.stringify(page.jsonLd)}</script>` : "";
  const ld = `\n    <script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>${extra}\n  `;
  out = out.replace("</head>", `${ld}</head>`);
  return out;
}

function p(text: string): string {
  return `<p style="margin:0 0 0.75rem;font-size:1rem;line-height:1.6;">${text}</p>`;
}

const STATIC: { path: string; h1: string; body: string; jsonLd?: object }[] = [
  {
    path: "/simulator",
    h1: "Orbit Bench",
    body: p("Add a LEO, MEO, or GEO satellite and read altitude, speed, and period in the browser. A 400 km circular orbit is about 7.67 km/s and about 92 minutes. No download and no signup.") +
      p("Use this page for the interactive tool. Lessons on Kepler's laws, the ISS, and the calculators are separate pages."),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Orbital Simulator Hub 3D orbit simulator",
      url: `${SITE}/simulator`,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web Browser",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: "Free browser simulator for LEO, MEO, and GEO satellite orbits.",
      isAccessibleForFree: true,
    },
  },
  {
    path: "/astronauts",
    h1: "Astronaut Database",
    body: p("Profiles of the Apollo moonwalkers and other flown astronauts, with biography, missions, and EVA notes. Start with Neil Armstrong, Buzz Aldrin, Yuri Gagarin, Sally Ride, or Mae Jemison."),
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Astronaut Database",
      url: `${SITE}/astronauts`,
      description: "Astronaut profiles including all 12 Apollo moonwalkers.",
      isPartOf: { "@type": "WebSite", name: "Orbital Simulator Hub", url: SITE },
    },
  },
  {
    path: "/planets",
    h1: "Planet Facts and Weight on Other Worlds",
    body: p("Distance, gravity, temperature, and visiting missions for the planets, the Moon, and Pluto. Mars surface gravity is about 0.38 times Earth's, so a person weighs about 38% as much there."),
  },
  {
    path: "/missions",
    h1: "Space Mission Database",
    body: p("Apollo, Gemini, Mercury, and Shuttle missions with crew, launch date, and landing notes. Apollo 11 is the first crewed lunar landing. STS-1 is the first Space Shuttle flight."),
  },
  {
    path: "/calculators",
    h1: "Orbital Velocity, Escape Speed, and Period",
    body: p("Work orbital speed from v = √(μ/r), escape speed from √(2μ/r), and period from a circular orbit. The ISS example on this site is about 7.66 km/s with a period near 92 minutes."),
  },
  {
    path: "/learn/orbital-mechanics",
    h1: "Orbital Mechanics for Beginners",
    body: p("Satellites stay up because they move forward as they fall, matching Earth's curve. Kepler's laws describe the shape, the sweep of area, and the link between period and orbit size. Then try the numbers in the simulator."),
  },
  {
    path: "/compare/orbits",
    h1: "LEO vs MEO vs GEO",
    body: p("Low Earth orbit is fast and close, like the ISS. GPS uses medium Earth orbit. A geostationary satellite matches Earth's spin and stays over one longitude. Compare altitude, speed, and period, then open the same cases in the simulator."),
  },
  {
    path: "/satellites",
    h1: "ISS, Starlink, and GPS Orbit Data",
    body: p("The ISS flies near 408 km at about 7.66 km/s. Starlink satellites are also in low Earth orbit. GPS satellites orbit near 20,200 km. Open any of them in the 3D simulator."),
  },
  {
    path: "/astrobot",
    h1: "Ask AstroBot",
    body: p("Questions about orbits, the ISS, satellites, and rockets. Answers point back to the lessons and calculators on this site."),
  },
  {
    path: "/blog",
    h1: "Space Blog",
    body: p("Notes on NASA missions, orbital mechanics, and satellites. Each article should lead to a simulator, a calculator, or a lesson."),
  },
  {
    path: "/formulas-library",
    h1: "Orbital Mechanics Formulas",
    body: p("Circular speed √(μ/r), escape speed √(2μ/r), Kepler's third law, and the rocket equation. Use the calculators when you want a number for a chosen altitude."),
  },
  {
    path: "/learn/how-iss-works",
    h1: "How the ISS Stays in Orbit",
    body: p("At about 408 km the station moves near 7.66 km/s and completes an orbit in about 92 minutes. That sideways speed, not the absence of gravity, is why it does not fall to the ground."),
  },
];

function main() {
  if (!fs.existsSync(distIndex)) {
    console.error("dist/index.html missing. Run vite build first.");
    process.exit(1);
  }
  const base = fs.readFileSync(distIndex, "utf8");
  let count = 0;
  for (const page of STATIC) {
    const seo = getSEOConfig(page.path);
    if (!seo) throw new Error(`No SEO config for ${page.path}`);
    const file = path.join(root, "dist", page.path.slice(1), "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      shell(base, { path: page.path, title: seo.title, description: seo.description, h1: page.h1, body: page.body, jsonLd: page.jsonLd }),
    );
    count += 1;
  }
  for (const astronaut of ALL_ASTRONAUTS) {
    const route = `/astronauts/${astronaut.slug}`;
    const title = `${astronaut.name} | Astronaut Profile`.slice(0, 60);
    const description = astronaut.bioShort.slice(0, 160);
    const file = path.join(root, "dist", "astronauts", astronaut.slug, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      shell(base, {
        path: route,
        title,
        description,
        h1: astronaut.name,
        body: p(esc(astronaut.bioShort)) + (astronaut.kidsExplanation ? p(esc(astronaut.kidsExplanation)) : ""),
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "Person",
          name: astronaut.name,
          jobTitle: "Astronaut",
          nationality: astronaut.nationality,
          birthDate: astronaut.birthDate,
          ...(astronaut.deathDate ? { deathDate: astronaut.deathDate } : {}),
          description: astronaut.bioShort,
          url: `${SITE}${route}`,
          memberOf: { "@type": "Organization", name: astronaut.agency },
        },
      }),
    );
    count += 1;
  }
  for (const planet of ALL_PLANETS) {
    const route = `/planets/${planet.slug}`;
    const title = `${planet.name} Facts | Gravity and Distance`.slice(0, 60);
    const description = `${planet.name} surface gravity is ${planet.surfaceGravityG} g. Average temperature ${planet.avgTemperatureC} °C. ${planet.kidsExplanation}`.slice(0, 160);
    const file = path.join(root, "dist", "planets", planet.slug, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      shell(base, {
        path: route,
        title,
        description,
        h1: `${planet.name} Facts`,
        body: p(`${esc(planet.name)} has surface gravity of ${planet.surfaceGravityG} g and an average temperature near ${planet.avgTemperatureC} °C. Atmosphere: ${esc(planet.atmosphere)}.`) + p(esc(planet.kidsExplanation)),
      }),
    );
    count += 1;
  }
  for (const mission of ALL_MISSIONS) {
    const route = `/missions/${mission.slug}`;
    const title = `${mission.name} | Crew and Timeline`.slice(0, 60);
    const description = mission.seoDescription.slice(0, 160);
    const file = path.join(root, "dist", "missions", mission.slug, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(
      file,
      shell(base, {
        path: route,
        title,
        description,
        h1: mission.name,
        body: p(esc(mission.highlights[0] ?? mission.seoDescription)) + p(`Launched ${esc(mission.launch.date)} on ${esc(mission.launch.vehicle)} from ${esc(mission.launch.site)}.`),
      }),
    );
    count += 1;
  }
  console.log(`Wrote ${count} unique SEO shells.`);
}

main();

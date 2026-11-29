import { lazy, Suspense } from "react";
import { Link } from "wouter";
import { DailyTopicIcon } from "../components/DailyTopicIcon";
import { EARTH_RADIUS_KM, MU_EARTH_KM3_S2 } from "../../../shared/const";
import { BLOG_POSTS } from "../data/blogPosts";
import { getBlogImage } from "../data/blogImages";

const HomeSpaceScene = lazy(() => import("../components/HomeSpaceScene").then((module) => ({ default: module.HomeSpaceScene })));

const FEATURES = [
  { href: "/simulator", icon: "🛸", title: "3D Simulator", desc: "Add LEO, MEO, GEO satellites. Watch orbits in real time.", color: "cyan" },
  { href: "/simulator/ai-astronaut-robot", icon: "🤖", title: "AI Robot Lab", desc: "Build and train AI space robots. Humanoid, rover, vision AI.", color: "purple" },
  { href: "/astrobot", icon: "🤖", title: "AstroBot", desc: "Your AI Space Professor. Orbital mechanics, satellites, missions.", color: "gold" },
  { href: "/learn/orbital-mechanics", icon: "🧠", title: "Orbital Mechanics", desc: "Master orbits, escape velocity, Hohmann transfer.", color: "cyan" },
  { href: "/ai-in-aerospace", icon: "🚀", title: "AI in Space", desc: "Autonomous spacecraft, Mars rover AI, Space AGI.", color: "pink" },
  { href: "/research/space-agi-lab", icon: "🔬", title: "Space-AGI Lab", desc: "5 pillars, humanoid robotics, multi-gravity AGI, live swarm simulator.", color: "cyan" },
  { href: "/marketing-ai-agent", icon: "📣", title: "Marketing AI Agent", desc: "Launch campaigns, content strategy, brand messaging, and growth ideas.", color: "pink" },
];

const QUICK_LINKS = [
  { href: "/astronauts", label: "Astronauts" },
  { href: "/planets", label: "Planets" },
  { href: "/missions", label: "Missions" },
  { href: "/calculators", label: "Calculators" },
  { href: "/satellites", label: "Satellite Data" },
  { href: "/blog", label: "Blog" },
  { href: "/space-news", label: "Space News" },
  { href: "/research", label: "Research" },
  { href: "/simulator/ai-astronaut-robot", label: "AI Robot Simulator" },
  { href: "/research/space-agi-lab", label: "Space-AGI Lab" },
  { href: "/research/math-history#space-agi-math", label: "Space-AGI Math" },
  { href: "/research/asi-astronaut-mathematics", label: "ASI Astronaut Math" },
  { href: "/recommended-books", label: "Books" },
  { href: "/space-shop", label: "Space Shop" },
  { href: "/privacy-policy", label: "Privacy" },
];

// Sort by date descending so newest is first (content-agent appends to end of array)
const LATEST_POSTS = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

// Build dynamic updates: latest 3 blog posts first, then featured research, then static links
function getTodaysUpdates() {
  const latest = LATEST_POSTS.slice(0, 3).map((p) => ({
    href: `/blog/${p.slug}`,
    label: `🆕 ${p.title.length > 45 ? p.title.slice(0, 42) + "…" : p.title}`,
    desc: p.excerpt.slice(0, 80) + (p.excerpt.length > 80 ? "…" : ""),
    isNew: true,
  }));
  const featuredResearch = [
    { href: "/simulator/ai-astronaut-robot", label: "🤖 AI Astronaut Robot Lab", desc: "Build and train AI space robots. World-first Space-AGI simulator.", isNew: true },
    { href: "/blog/how-space-will-build-ai-based-astronaut-robots-for-future-missions", label: "📄 AI Astronaut Robots", desc: "How NASA & SpaceX will build AI robots for Moon, Mars, deep space.", isNew: true },
    { href: "/research/math-history#space-agi-math", label: "🧮 Space-AGI Mathematics", desc: "MPC, LQR, Pontryagin, optimal control — graduate-level", isNew: false },
  ];
  const staticLinks = [
    { href: "/space-news", label: "📰 Daily Space News", desc: "NASA, Artemis, SpaceX, James Webb — updated daily", isNew: false },
    { href: "/research/space-agi-lab", label: "🧠 Space-AGI Lab", desc: "5 pillars, autonomous spacecraft, decision intelligence", isNew: false },
    { href: "/learn/quantum-space", label: "⚛ Quantum & Space", desc: "Quantum physics, atomic clocks, GPS, quantum sensors", isNew: false },
    { href: "/blog", label: "📚 All Articles", desc: "Space engineering, AI, formulas — fresh content every day", isNew: false },
    { href: "/space-shop", label: "🛒 Space Shop", desc: "NASA t-shirts, toys, books — verified Amazon", isNew: false },
  ];
  return [...latest, ...featuredResearch, ...staticLinks];
}

const EXPLORE_BY_TOPIC = [
  { href: "/simulator/ai-astronaut-robot", icon: "🤖", title: "AI Astronaut Robots" },
  { href: "/blog/category/space-agi", icon: "🧠", title: "Space AGI" },
  { href: "/blog/category/space-engineering", icon: "⚙️", title: "Space Engineering" },
  { href: "/research/space-agi-lab", icon: "🔬", title: "Space-AGI Lab" },
  { href: "/research/math-history#space-agi-math", icon: "🧮", title: "Space-AGI Math" },
  { href: "/research/asi-astronaut-mathematics", icon: "🛰", title: "ASI Astronaut Math" },
  { href: "/learn/quantum-space", icon: "⚛", title: "Quantum & Space" },
  { href: "/ai-in-aerospace", icon: "🤖", title: "AI in Aerospace" },
  { href: "/learn/orbital-mechanics", icon: "🌌", title: "Orbital mechanics" },
  { href: "/formulas-library", icon: "🧮", title: "Formulas & calculators" },
  { href: "/calculators", icon: "📐", title: "Orbit calculator" },
  { href: "/research/future-civilization", icon: "🚀", title: "Future Civilization" },
  { href: "/space-news", icon: "📰", title: "Daily Space News" },
];

const LEO_ALTITUDE_KM = 400;
const LEO_RADIUS_KM = EARTH_RADIUS_KM + LEO_ALTITUDE_KM;
const LEO_SPEED_KM_S = Math.sqrt(MU_EARTH_KM3_S2 / LEO_RADIUS_KM);
const LEO_PERIOD_MIN = (2 * Math.PI * Math.sqrt(LEO_RADIUS_KM ** 3 / MU_EARTH_KM3_S2)) / 60;
export function Home() {
  return (
    <div className="home-page-wrapper -mx-4 px-4 py-2 rounded-2xl">
      <div className="max-w-5xl mx-auto">
        <section className="home-hero" aria-label="Orbit Bench">
          <Suspense fallback={<div className="home-hero-scene" aria-hidden="true" />}>
            <div className="home-hero-scene">
              <HomeSpaceScene />
            </div>
          </Suspense>
          <div className="home-hero-copy">
            <p className="home-kicker">Orbital Simulator Hub</p>
            <h1>Orbit Bench for Earth orbits</h1>
            <p>
              Set a height and a speed. The bench draws the path with RK4 and checks it against a separate Kepler solution. A {LEO_ALTITUDE_KM} km circle moves at {LEO_SPEED_KM_S.toFixed(2)} km/s and returns in {LEO_PERIOD_MIN.toFixed(0)} minutes.
            </p>
            <div className="home-actions">
              <Link href="/simulator"><a className="home-btn">Open Orbit Bench</a></Link>
              <Link href="/planets"><a className="home-btn home-btn-ghost">Planet weather</a></Link>
            </div>
            <p className="home-stat">
              {LEO_ALTITUDE_KM} km · {LEO_SPEED_KM_S.toFixed(2)} km/s · {LEO_PERIOD_MIN.toFixed(0)} min
            </p>
          </div>
        </section>
        <p className="home-section-label">Go to a page</p>
        <nav className="home-grid" aria-label="Site pages">
          {[
            { href: "/simulator", title: "Orbit Bench", text: "Set altitude, speed, and inclination." },
            { href: "/planets", title: "Planets", text: "Earth weather sample and notes for the other worlds." },
            { href: "/missions", title: "Missions", text: "Apollo, Gemini, and Shuttle." },
            { href: "/astronauts", title: "Astronauts", text: "Moonwalker profiles." },
            { href: "/calculators", title: "Calculators", text: "Circular speed, escape speed, Hohmann." },
            { href: "/exoplanets", title: "Exoplanets", text: "Other stars and the habitable-zone calculator." },
            { href: "/games/space-math", title: "Orbit Score", text: "Space-math practice." },
            { href: "/blog", title: "Blog", text: "Articles stay on the blog." },
            { href: "/advanced-space", title: "Advanced topics", text: "Astrodynamics, control, robotics, and Space-AGI. Topic pages open only where one already exists." },
            { href: "/research", title: "Research", text: "Papers and the lab live here." },
            { href: "/astrobot", title: "AstroBot", text: "Ask about orbits and satellites." },
            { href: "/learn/orbital-mechanics", title: "Learn", text: "Orbital mechanics lessons." },
          ].map((item) => (
            <Link key={item.href} href={item.href}>
              <a className="home-card">
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </a>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

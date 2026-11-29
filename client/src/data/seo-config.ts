/**
 * SEO Configuration for Pages
 * This file stores SEO meta tags for each page
 * Can be updated via API for n8n automation
 */

import { getPostBySlug } from "./blogPosts";
import { articleBySlug, HUBS } from "./expansionTopics";
import { ALL_ASTRONAUTS } from "./astronauts";
import { ALL_PLANETS } from "./planets";
import { ALL_MISSIONS } from "./missions";

export interface SEOConfig {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogTitle?: string;
  ogDescription?: string;
  lastUpdated: string; // ISO date string
}

export const SEO_CONFIGS: Record<string, SEOConfig> = {
  "/games/space-math": {
    path: "/games/space-math",
    title: "Orbit Score Lab | Orbital Simulator Hub",
    description: "Play six advanced space-math missions: orbits, Hohmann transfers, plane changes and rocket propulsion. Timed daily challenges, hints and worked solutions. Free to participate.",
    keywords: "space math game, orbital mechanics challenge, Hohmann transfer game, rocket equation game, daily science challenge",
    lastUpdated: "2026-10-24T00:00:00Z",
  },

  "/research/autonomous-space-robots": {
    path: "/research/autonomous-space-robots",
    title: "Autonomous Humanoid Robotics for Space Exploration | Research Paper",
    description: "Read the research concept on heterogeneous space robots, bounded autonomy, mission optimization and readiness gates. Explore an interactive lunar task-budget model.",
    keywords: "space robotics research, humanoid robots, lunar mission planning, bounded autonomy, robot task allocation",
    lastUpdated: "2026-10-23T00:00:00Z",
  },
  "/": {
    path: "/",
    title: "Orbital Simulator — Free 3D Orbit Sandbox",
    description: "Free orbital simulator and orbit sandbox. Watch an Earth orbit, then open the satellite simulator for LEO, MEO, and GEO. No signup.",
    keywords: "orbital simulator, orbit sandbox, earth orbit simulator, satellite simulator, Orbit Bench",
    ogTitle: "Orbital Mechanics Simulator — Free 3D Orbit & Swarm Simulator | 110+ Articles",
    lastUpdated: "2026-04-06T00:00:00Z",
  },
  "/welcome": {
    path: "/welcome",
    title: "Welcome | Community Hub | Orbital Simulator Hub",
    description: "Welcome to Orbital Simulator Hub community. Explore the 3D simulator, Ask AstroBot, space blog, research hub, astronaut database, and planet explorer.",
    keywords: "space community, orbital simulator hub, space learning, simulator, AstroBot, space blog, research hub",
    ogTitle: "Welcome | Orbital Simulator Hub Community",
    lastUpdated: "2026-02-19T00:00:00Z",
  },
  "/learn/aerospace": {
    path: "/learn/aerospace",
    title: "Space Study & Aerospace Engineering Reference | NASA, Orbital Mechanics | Orbital Simulator Hub",
    description: "Aerospace engineering reference: space study, NASA missions, orbital mechanics, Newton's laws, algorithms, rovers. For students, scientists, and PhD researchers. NTRS, SPICE, Horizons.",
    keywords: "space study, aerospace engineering, NASA, aerospace reference, space missions, Newton laws, orbital mechanics, PhD research, aerospace algorithms, space rovers, NTRS, SPICE, Horizons",
    ogTitle: "Aerospace Reference — PhD Research Resources",
    lastUpdated: "2026-02-15T00:00:00Z",
  },
  "/simulator": {
    path: "/simulator",
    title: "Orbit Bench | Free 3D LEO, MEO, GEO",
    description: "Add a LEO, MEO, or GEO satellite in the browser and read altitude, speed, and period. Free orbital mechanics simulator. No download or signup.",
    keywords: "satellite orbit simulator, 3D orbit simulator free, orbit simulator online no download, add ISS Starlink GPS satellite, LEO MEO GEO simulator, how to simulate satellite orbit, swarm simulator AI collision avoidance, Starlink constellation simulator 6000, ISS orbit speed 7.66 km/s, satellite collision probability calculator, space traffic management AI, orbital debris avoidance, free space simulator browser, orbit visualization tool, satellite tracking simulator real-time, how fast does ISS orbit, orbital period calculator, perigee apogee explained, J2 perturbation simulation, geostationary orbit simulator",
    lastUpdated: "2026-04-06T00:00:00Z",
  },
  "/simulator/spacecraft": {
    path: "/simulator/spacecraft",
    title: "Spacecraft Operations Simulator – Ground Control vs Onboard AGI",
    description: "Compare ground control, hypothetical onboard AGI, and a conceptual ASI repair timeline on a 3D spacecraft. Mars light-time delay, system faults, and a humanoid repair robot. Educational simulation.",
    keywords: "spacecraft operations simulator, ground control vs onboard AGI, Mars signal delay, spacecraft fault repair, educational space simulator",
    lastUpdated: "2026-11-04T00:00:00Z",
  },
  "/simulator/quantum-lab": {
    path: "/simulator/quantum-lab",
    title: "Quantum Laboratory — Hydrogen Orbitals and a Bell State",
    description: "Explore hydrogen 1s, 2s, and 2p radial probability, the textbook 13.6 eV energy, and an ideal Bell state. The Coulomb model limits are labeled on the page.",
    keywords: "hydrogen orbital simulator, radial probability, Bell state, quantum laboratory, Bohr radius",
    lastUpdated: "2026-11-12T00:00:00Z",
  },
  "/simulator/euler-lab": {
    path: "/simulator/euler-lab",
    title: "Euler Orbital Mechanics Laboratory | Orbital Simulator Hub",
    description: "Compare explicit Euler, semi-implicit Euler, and RK4 on Earth orbit. Live altitude, energy, angular momentum, and the analytical circular period.",
    keywords: "Euler method orbit, semi-implicit Euler, Runge-Kutta 4 orbit, orbital mechanics laboratory, circular orbit period",
    lastUpdated: "2026-11-06T00:00:00Z",
  },
  "/simulator/swarm": {
    path: "/simulator/swarm",
    title: "Swarm Simulator — AI Satellite Collision Avoidance | 500+ Satellites, J2, Pc, OSQP",
    description: "World-first AI swarm collision avoidance simulator. 500+ satellites, J2 propagation, covariance, collision probability Pc, OSQP control. Research-grade autonomous space traffic. Free online.",
    keywords: "swarm simulator, satellite collision avoidance, AI space traffic, orbital collision probability, J2 propagation, OSQP satellite control, Starlink constellation simulator, space debris avoidance, autonomous satellite navigation, collision probability Pc, mega-constellation simulator, 500 satellites simulator, space traffic management AI, collision avoidance algorithm, MPC satellite control",
    ogTitle: "Swarm Simulator — AI Collision Avoidance for 500+ Satellites",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/quantum-space-agi/scenario": {
    path: "/quantum-space-agi/scenario",
    title: "Choose Scenario — Quantum Space AGI Lab",
    description: "Select Schwarzschild, Kerr, or Wormhole scenario for the quantum space simulator.",
    keywords: "quantum space scenario, Schwarzschild, Kerr, wormhole",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/quantum-space-agi/sim": {
    path: "/quantum-space-agi/sim",
    title: "Quantum Space AGI Simulator — Black Hole Flyby",
    description: "Quantum-assisted black hole flyby simulator. Schwarzschild, Kerr, wormhole scenarios.",
    keywords: "quantum space simulator, black hole flyby, Schwarzschild, Kerr",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/quantum-space-agi/compare": {
    path: "/quantum-space-agi/compare",
    title: "Compare Runs — Quantum Space AGI Lab",
    description: "Comparison is available inside the Simulator when you run Quantum Assist.",
    keywords: "quantum space compare, classical vs quantum",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/simulator/quantum-space-agi": {
    path: "/simulator/quantum-space-agi",
    title: "Quantum Space AGI Simulator — Black Hole Flyby, Schwarzschild, Kerr, Wormhole",
    description: "Quantum-assisted black hole flyby simulator. Schwarzschild, Kerr, wormhole scenarios. Compare classical vs quantum-optimized trajectories. Tidal limits, horizon margin, fuel budget. GR-inspired toy physics for learning.",
    keywords: "quantum space simulator, black hole flyby, Schwarzschild, Kerr black hole, wormhole simulator, quantum assist space, GR simulator, general relativity toy, tidal limit, event horizon, space AGI",
    ogTitle: "Quantum Space AGI — Black Hole Flyby Simulator",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/play": {
    path: "/play",
    title: "Play & Learn Space – 3D Simulator, Solar System, Astronauts | Orbital Simulator Hub",
    description: "Play and learn: 3D orbit simulator, space missions, solar system, astronauts, rovers. Fun space learning for kids and students.",
    keywords: "space for kids, play and learn space, orbit simulator, solar system, space learning",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/formulas-library": {
    path: "/formulas-library",
    title: "Orbital Mechanics Formulas | Velocity, Kepler, Rockets",
    description: "Reference formulas for orbital speed, escape speed, Kepler's third law, period, and the rocket equation, with links to the free calculators.",
    keywords: "orbital mechanics formulas, orbital velocity formula, v equals root mu over r, escape velocity formula, Kepler laws, Kepler third law, rocket equation, Tsiolkovsky equation, orbital period formula, gravity formula space, space physics formulas, orbital mechanics equations",
    lastUpdated: "2026-02-19T00:00:00Z",
  },
  "/satellites": {
    path: "/satellites",
    title: "ISS, Starlink, and GPS Orbit Data | Speeds",
    description: "Compare ISS, Starlink, and GPS altitude, speed, and period. The ISS case is about 7.66 km/s. Open the same orbits in the free 3D simulator.",
    keywords: "ISS orbit, ISS speed 7.66 km/s, how fast does ISS orbit, Starlink satellites altitude, GPS orbit altitude, satellite altitude data, real satellite orbit data, ISS orbital period 92 minutes, satellite tracking data, LEO satellite speed",
    lastUpdated: "2026-02-19T00:00:00Z",
  },
  "/calculators": {
    path: "/calculators",
    title: "Orbital Velocity Calculator | ISS Speed and Escape",
    description: "Calculate orbital speed, escape speed, period, and a Hohmann transfer. The ISS case is about 7.66 km/s with a period near 92 minutes. Free, no signup.",
    keywords: "orbit calculator free, orbital velocity calculator, how fast does ISS orbit Earth km/s, ISS speed 7.66 km/s 27600 km/h, orbital period calculator, escape velocity calculator Earth Mars Moon, gravity calculator planet, Hohmann transfer calculator delta v, collision probability calculator, Mars communication delay calculator, orbital period formula T equals 2 pi r over v, v equals root mu over r, free orbit calculator online, satellite speed calculator, delta v budget calculator, specific impulse calculator, how to calculate orbital velocity, weight on other planets calculator",
    lastUpdated: "2026-04-06T00:00:00Z",
  },
  "/guide": {
    path: "/guide",
    title: "Space & Orbital Mechanics Guide for Beginners | Orbital Simulator Hub",
    description: "Beginner guide to space and orbital mechanics. Learn how satellites orbit, what is LEO, and explore the simulator step by step.",
    keywords: "orbital mechanics guide, space guide for beginners, how to use orbit simulator, space for kids guide, learn space free, satellite guide, LEO MEO GEO guide",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/astrobot": {
    path: "/astrobot",
    title: "Ask AstroBot | Free Answers on Orbits and the ISS",
    description: "Ask about orbits, the ISS, satellites, and rockets. AstroBot answers from the same lessons and calculators on this site. Free, no signup.",
    keywords: "space chatbot, ask space questions, space Q&A free, orbital mechanics help, why do satellites fall, how does ISS orbit, space AI assistant, astronaut facts, planet questions, Mars rover questions, space homework help, space quiz answers",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/research": {
    path: "/research",
    title: "Space Research & PhD Resources – Algorithms, Real Data | Orbital Simulator Hub",
    description: "Research hub: space agency resources, orbital mechanics algorithms, real mission data. For students, PhD researchers, and space scientists.",
    keywords: "space research, orbital mechanics research, PhD aerospace, space agency resources, NASA research, orbital mechanics algorithms, space mission data, aerospace research papers, space science resources",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/research/future-civilization": {
    path: "/research/future-civilization",
    title: "Future of Space Civilization – From Earth to Interstellar | Orbital Simulator Hub",
    description: "Vision for humanity's space future: lunar presence, Mars, solar system economy, interstellar. Phases of space civilization. Global Space Research Hub.",
    keywords: "future space civilization, space future, interstellar, Mars colonization, lunar base, space habitat",
    lastUpdated: "2026-02-19T00:00:00Z",
  },
  "/research/next-100-years": {
    path: "/research/next-100-years",
    title: "Next 100 Years of Humanity – Space Roadmap 2025–2125 | Orbital Simulator Hub",
    description: "Strategic roadmap for space exploration: Moon, Mars, solar system, interstellar. Decade-by-decade vision. Based on publicly available space agency research.",
    keywords: "next 100 years space, space roadmap, Mars 2030s, interstellar 2100, space future",
    lastUpdated: "2026-02-19T00:00:00Z",
  },
  "/research/neuro-space": {
    path: "/research/neuro-space",
    title: "Light-Speed Constraints, Neuro-Space Cognition & Aerospace Dynamics | Orbital Simulator Hub Research",
    description: "Unified framework for future space navigation: relativistic aerospace, signal delay, neuro-space AI, autonomous spacecraft. OrbitalSimulatorHub Research Division.",
    keywords: "neuro-space, light-speed constraints, autonomous spacecraft, aerospace AI, deep space navigation, relativistic aerospace, quantum space communication",
    lastUpdated: "2026-02-19T00:00:00Z",
  },
  "/research/supersymmetry": {
    path: "/research/supersymmetry",
    title: "Supersymmetry Research Laboratory",
    description: "An educational supersymmetry lab: fermions, bosons, and hypothetical superpartners. ATLAS and CMS have not established supersymmetry.",
    keywords: "supersymmetry, superpartners, selectron, neutralino, educational particle physics",
    lastUpdated: "2026-11-18T00:00:00Z",
  },
  "/research/particle-physics": {
    path: "/research/particle-physics",
    title: "Particle Comparison — Supersymmetry Laboratory",
    description: "Compare observed Standard Model particles with hypothetical superpartners. The classroom cloud is not an LHC collision.",
    keywords: "particle physics, fermions, bosons, squark, gluino, photino",
    lastUpdated: "2026-11-18T00:00:00Z",
  },
  "/research/dark-matter": {
    path: "/research/dark-matter",
    title: "Neutralino Hypothesis — Dark Matter Note",
    description: "A short note on the neutralino as a hypothetical dark-matter candidate. It has not been discovered.",
    keywords: "dark matter, neutralino, supersymmetry, hypothesis",
    lastUpdated: "2026-11-18T00:00:00Z",
  },
  "/research/quantum-field-theory": {
    path: "/research/quantum-field-theory",
    title: "Supersymmetry Equations — Field Theory Notes",
    description: "Schematic supersymmetry equations for students. They are models, not a fit to collider data.",
    keywords: "quantum field theory, supersymmetric Lagrangian, supercharge",
    lastUpdated: "2026-11-18T00:00:00Z",
  },
  "/research/space-agi-lab": {
    path: "/research/space-agi-lab",
    title: "Space-AGI Engineering Lab — Autonomous Spacecraft, AI, Orbital Math | Orbital Simulator Hub",
    description: "World-first platform: real simulations, real mathematics, real engineering logic, future AGI for space. 5 pillars: autonomous spacecraft, decision intelligence, orbital math, future systems, live simulation lab.",
    keywords: "Space-AGI, autonomous spacecraft, AI satellites, Mars rover AI, swarm satellites, orbital mechanics AI, space decision intelligence, delayed MDP, Mars delay, autonomous navigation, space AI lab, future spacecraft",
    ogTitle: "Space-AGI Engineering Lab — Intelligence for the Space Age",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/research/math-history": {
    path: "/research/math-history",
    title: "Ancient Mathematics to Spacecraft Engineering | Orbital Simulator Hub",
    description: "Timeline from Babylonian astronomy, Euclid, Apollonius, Aryabhata, Kepler, Newton, Euler, and Lagrange to modern orbit and control math, with a conic simulator.",
    keywords: "history of orbital mechanics, conic sections orbit, Apollonius ellipse, Kepler laws, Euler method satellite, Lagrange spacecraft",
    lastUpdated: "2026-11-06T00:00:00Z",
  },
  "/research/space-agi-explanation": {
    path: "/research/space-agi-explanation",
    title: "Space-AGI Explanations — Math Explained for Teens & College | Orbital Simulator Hub",
    description: "Plain-language Space-AGI guides. Math Explained tab: optimal control, MPC, LQR, Pontryagin — ISS docking, Starlink, Mars rover examples. No PhD required.",
    keywords: "orbital mechanics for beginners, optimal control explained, MPC LQR explained, Pontryagin explained simply, satellite math easy, space AI for students, Space-AGI for teens, control theory for beginners, how satellites avoid collisions",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/research/space-agi-roadmap": {
    path: "/research/space-agi-roadmap",
    title: "Space-AGI Engineering Roadmap — Future of Autonomous Space Systems | Orbital Simulator Hub",
    description: "Phase 1 (2025–2030): AI orbit correction, collision avoidance, predictive navigation under delay, space traffic AI. Mathematical foundations. Real engineering future.",
    keywords: "Space-AGI roadmap, AI satellites 2025, autonomous Mars missions, self-repair spacecraft, interstellar probes, space AGI future",
    ogTitle: "Space-AGI Roadmap — From AI Satellites to Interstellar",
    lastUpdated: "2026-02-23T00:00:00Z",
  },
  "/research/agi-asi-framework": {
    path: "/research/agi-asi-framework",
    title: "AGI and ASI in Space — Future AI Concepts for Autonomous Missions | Orbital Simulator Hub",
    description: "A dedicated explainer for AGI and ASI in space, covering general autonomy, mission intelligence, and long-term visions for coordinated planetary and interplanetary systems.",
    keywords: "AGI in space, ASI in space, artificial general intelligence space, artificial superintelligence space, future space AI, autonomous space intelligence",
    lastUpdated: "2026-08-01T00:00:00Z",
  },
  "/research/asi-astronaut-mathematics": {
    path: "/research/asi-astronaut-mathematics",
    title: "ASI Astronaut Mathematics — Mars Autonomous Mission Equations and AI Control Stack | Orbital Simulator Hub",
    description: "A dedicated module for ASI-oriented astronaut autonomy: 15-level AI math foundations, spacecraft dynamics, PMP, HJB, MPC, Bayesian estimation, and conceptual unified mission objective for Mars travel.",
    keywords: "ASI astronaut mathematics, mars autonomous spacecraft math, AI astronaut equations, PMP HJB MPC Mars mission, spacecraft dynamics ASI, Bayesian estimation space autonomy, multi-agent ASI space",
    lastUpdated: "2026-08-04T00:00:00Z",
  },
  "/research/pmp-nmpc-autonomous-control": {
    path: "/research/pmp-nmpc-autonomous-control",
    title: "PMP–NMPC Autonomous Control Framework — Resilient Spacecraft Guidance | Orbital Simulator Hub",
    description: "Hybrid autonomous guidance architecture: PMP reference trajectory, EKF/UKF/MHE estimation, NMPC tracking, reachability guarantees, and CBF safety filtering for resilient space missions.",
    keywords: "PMP NMPC spacecraft, autonomous spacecraft control, nonlinear model predictive control space, Pontryagin maximum principle trajectory, control barrier function spacecraft, reachability analysis space guidance, EKF UKF MHE navigation",
    lastUpdated: "2026-07-23T00:00:00Z",
  },
  "/careers": {
    path: "/careers",
    title: "Space Careers – How to Become Astronaut, Aerospace Engineer | Free Guide",
    description: "Space careers: how to become astronaut, aerospace engineer, space scientist. NASA, SpaceX, space industry jobs. Salary, requirements, internships.",
    keywords: "space careers, how to become astronaut, aerospace engineer career, NASA careers, SpaceX jobs, astronaut requirements, space industry jobs, space scientist salary, space internships, aerospace engineering degree",
    lastUpdated: "2026-02-19T00:00:00Z",
  },
  "/research/program": {
    path: "/research/program",
    title: "Research Program | Eight Space Science Divisions",
    description: "Quantum computing, materials, Space AGI, orbital physics, robotics, space science, propulsion, and mission engineering. Each page states what is live and what is still a note.",
    keywords: "space research program, orbital mechanics research, space propulsion rocket equation, Mars InSight notes, solid-state battery notes",
    lastUpdated: "2026-11-28T00:00:00Z",
  },
  "/learn/orbital-mechanics": {
    path: "/learn/orbital-mechanics",
    title: "Orbital Mechanics for Beginners | Kepler and Orbits",
    description: "Kepler's laws, gravity, and LEO, MEO, and GEO in plain language, with the ISS as the worked example. Then open the free 3D orbit simulator.",
    keywords: "orbital mechanics for beginners, learn orbital mechanics free, how satellites orbit Earth, Kepler three laws explained simply, Kepler first law ellipse, Kepler second law equal areas, Kepler third law T squared a cubed, LEO MEO GEO explained for students, orbital velocity formula v equals root mu over r, Newton law of gravitation, gravity and orbits explained, why dont satellites fall, orbital mechanics tutorial pdf, space physics for students, how to learn orbital mechanics, vis-viva equation explained, Hohmann transfer orbit formula, escape velocity Earth, orbital period formula, semi-major axis, eccentricity, perigee apogee, circular orbit, elliptical orbit, delta v budget",
    lastUpdated: "2026-04-06T00:00:00Z",
  },
  "/blog": {
    path: "/blog",
    title: "Space Blog | NASA, Orbits, and Mission Notes",
    description: "Articles on NASA missions, orbital mechanics, satellites, and spacecraft. Each post links to the simulator, calculators, or a related lesson. Free to read.",
    keywords: "space blog, space news today 2026, NASA news Artemis, ISS news, Starlink satellite news, Mars rover Perseverance, James Webb telescope discoveries, space facts for students, satellite tutorials how satellites work, astronomy lessons free, orbital mechanics blog, space physics explained, space exploration news, daily space updates, space news 2026, AGI research blog, artificial general intelligence space, robot engineering NASA Valkyrie, nuclear propulsion DRACO blog, swarm robotics blog, SpaceX Starship news, Kepler laws explained, vis-viva equation tutorial, how GPS works, how ISS works, black hole explained",
    ogTitle: "Space Blog — 110+ Articles on NASA, AGI, Robotics | Updated Daily",
    lastUpdated: "2026-04-06T00:00:00Z",
  },
  "/recommended-books": {
    path: "/recommended-books",
    title: "Recommended Space & Aerospace Books — Orbital Mechanics, Astrophysics | Orbital Simulator Hub",
    description: "Curated space, aerospace, and physics books for students and enthusiasts. Orbital mechanics, astrophysics, NASA history, quantum physics. Purchases support OrbitalSimulatorHub.",
    keywords: "space books, orbital mechanics books, astrophysics books, aerospace engineering books, NASA books, space science books, physics books for students, recommended space books",
    ogTitle: "Recommended Space & Aerospace Books | Orbital Simulator Hub",
    lastUpdated: "2026-02-25T00:00:00Z",
  },
  "/space-shop": {
    path: "/space-shop",
    title: "Space Shop — NASA T-Shirts, Toys, Books | Verified Amazon | Orbital Simulator Hub",
    description: "NASA t-shirts, space toys, LEGO rockets, orbital mechanics books. All products verified available on Amazon. Purchases support OrbitalSimulatorHub.",
    keywords: "NASA t-shirt, NASA toy, space toy, LEGO NASA, orbital mechanics book, NASA merchandise, space shop",
    ogTitle: "Space Shop — NASA T-Shirts, Toys, Books | Orbital Simulator Hub",
    lastUpdated: "2026-02-25T00:00:00Z",
  },
  "/learn/nasa-study-guide": {
    path: "/learn/nasa-study-guide",
    title: "Space Study Guide – NASA Missions, Aerospace Engineering | Orbital Simulator Hub",
    description: "Space study guide: NASA missions, aerospace engineering, orbital mechanics, ISS, Mars rovers, GPS. For students and teachers. Free simulator and quiz.",
    keywords: "space study, space study guide, NASA, aerospace engineering, space missions, orbital mechanics study, space for students",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/learn/how-satellites-work": {
    path: "/learn/how-satellites-work",
    title: "Why Don't Satellites Fall? LEO vs MEO vs GEO Explained",
    description: "Why satellites don't fall — simple answer. LEO, MEO, GEO explained. ISS, Starlink, GPS. Try the free 3D simulator and see for yourself.",
    keywords: "why dont satellites fall, how satellites work, LEO MEO GEO explained, satellite orbit explained, how GPS works, Starlink orbit altitude, ISS orbit, gravity and satellites, orbital velocity explained",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/learn/astronomy-for-kids": {
    path: "/learn/astronomy-for-kids",
    title: "Astronomy for Kids – Space Made Fun | Orbital Simulator Hub",
    description: "Astronomy for kids: Solar System, Moon, planets, astronauts. Fun space learning and 3D orbit simulator for kids and families.",
    keywords: "astronomy for kids, space for kids, solar system kids, space learning kids",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/learn/nasa-for-students": {
    path: "/learn/nasa-for-students",
    title: "Space for Students – Resources & Learning | Orbital Simulator Hub",
    description: "Space for students: free resources, orbital mechanics, AI in space, careers, internships. From high school to PhD.",
    keywords: "space for students, orbital mechanics students, space internships, space careers",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/space-news": {
    path: "/space-news",
    title: "Space News Today 2026 — Artemis II, ISS, Mars Perseverance, SpaceX Starship, JWST | Updated Daily",
    description: "Latest space news: Artemis II Moon mission, ISS crew updates, Mars Perseverance rover discoveries, SpaceX Starship launches, James Webb Telescope images, Starlink expansion. Updated daily. Free — no paywall.",
    keywords: "space news, space news today 2026, what is happening in space today, Artemis II launch date 2026, ISS news crew rotation, Mars rover Perseverance news, James Webb telescope new images 2026, SpaceX news Starship launch, SpaceX Falcon 9 launch schedule, NASA news today, space mission updates latest, daily space news, space exploration 2026 timeline, astronomy news discoveries, Starlink launch date, Europa Clipper mission, lunar Gateway construction, space debris news, rocket launch schedule 2026, ISRO Chandrayaan, China space station Tiangong",
    ogTitle: "Space News Today 2026 — Artemis, ISS, Mars, SpaceX, JWST",
    lastUpdated: "2026-04-06T00:00:00Z",
  },
  "/learn/nasa-for-kids": {
    path: "/learn/nasa-for-kids",
    title: "Space for Kids – Space Learning Made Fun | Orbital Simulator Hub",
    description: "Space for kids: astronauts, Moon, Mars rovers, Solar System. Free games, quizzes, and activities for kids and families. Learn space the fun way.",
    keywords: "space for kids, astronomy for kids, space learning kids",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/ai-in-aerospace": {
    path: "/ai-in-aerospace",
    title: "AI in Aerospace – MPC, LQR, Space AGI, Delayed MDP, Autonomous Satellites | Orbital Simulator Hub",
    description: "Mission-grade AI in space: Model Predictive Control (MPC), Linear Quadratic Regulator (LQR), Space AGI five pillars, delayed MDP for Mars. Autonomous orbit determination, collision avoidance, Mars rover AI. ChatGPT, Claude, Ollama. Free learning hub.",
    keywords: "AI in aerospace, AI in space, Space AGI, MPC satellite control, LQR orbital mechanics, delayed MDP Mars, autonomous spacecraft, AI satellites, collision avoidance AI, Mars rover AI, reinforcement learning space, model predictive control orbit, Pontryagin maximum principle, FDIR spacecraft, anomaly detection AI, SpaceX AI, NASA AI missions",
    ogTitle: "AI in Aerospace – MPC, LQR, Space AGI, Autonomous Satellites",
    lastUpdated: "2026-02-25T00:00:00Z",
  },
  "/ai-in-space": {
    path: "/ai-in-space",
    title: "AI in Space – MPC, LQR, Space AGI, Autonomous Satellites | Orbital Simulator Hub",
    description: "AI in space: satellite navigation, autonomous spacecraft, Mars rovers, MPC, LQR, Space AGI. How space agencies and SpaceX use artificial intelligence.",
    keywords: "AI in space, Space AGI, MPC LQR, autonomous spacecraft, AI satellites, Mars rover AI",
    lastUpdated: "2026-02-25T00:00:00Z",
  },
  "/learn/satellite-tutorial": {
    path: "/learn/satellite-tutorial",
    title: "Satellite Tutorial – Learn How Satellites Work | Orbital Simulator Hub",
    description: "Free satellite tutorials: how satellites work, GPS, ISS, Starlink, orbital mechanics. Step-by-step guides for students and space fans.",
    keywords: "satellite tutorial, how satellites work, satellite tutorials, learn satellites, GPS tutorial, orbital mechanics tutorial",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/space-quiz": {
    path: "/space-quiz",
    title: "Space Quiz – Test Your Space Knowledge | Orbital Simulator Hub",
    description: "Free space quiz: orbital mechanics, satellites, astronomy. Test your knowledge and learn with our tutorials and 3D simulator.",
    keywords: "space quiz, space quiz for kids, orbital mechanics quiz, astronomy quiz",
    lastUpdated: "2026-02-17T00:00:00Z",
  },
  "/astronauts": {
    path: "/astronauts",
    title: "Astronaut Database — Profiles and All Moonwalkers",
    description: "Browse astronaut profiles, including all 12 Apollo moonwalkers. Each page has a biography, missions, and EVA notes. Free for students. No signup.",
    keywords: "astronaut database, all astronauts list, how many astronauts walked on the moon, Neil Armstrong first man on moon, Buzz Aldrin moonwalker, Apollo 11 crew members, 12 moonwalkers names, ISS astronauts current, space missions by astronaut, astronaut biography profiles, who walked on moon first, all astronaut names, NASA astronauts list, female astronauts in space, astronaut facts for kids, Yuri Gagarin first human in space, Sally Ride first American woman, John Glenn, Alan Shepard, Apollo 17 Gene Cernan Harrison Schmitt, how to become an astronaut, astronaut training",
    lastUpdated: "2026-04-06T00:00:00Z",
  },
  "/planets": {
    path: "/planets",
    title: "Planet Facts and Weight Calculator | Mars to Pluto",
    description: "Distance, gravity, temperature, and missions for the planets, the Moon, and Pluto. Mars surface gravity is about 0.38 g. Free weight comparison. No signup.",
    keywords: "planet explorer, solar system planets facts, all 8 planets data, Mercury Venus Earth Mars Jupiter Saturn Uranus Neptune, planet facts for kids, planet distance from Sun chart, planet gravity comparison, how much would I weigh on Mars calculator, how much would I weigh on Jupiter, planet quiz for kids, solar system for students, Mars facts water, Jupiter Great Red Spot, Saturn rings, planet atmosphere, planet temperature, planet moons count, dwarf planet Pluto, Moon facts distance, planets in order from sun, smallest planet Mercury, largest planet Jupiter, planet orbital period, space for kids planets",
    ogTitle: "Planet Study Hub — All 8 Planets + Moon + Pluto | Weight Calculator",
    lastUpdated: "2026-04-06T00:00:00Z",
  },
  "/missions": {
    path: "/missions",
    title: "Space Mission Database | Apollo Crews and Timelines",
    description: "Apollo, Gemini, Mercury, and Shuttle missions with crew, launch dates, and landing notes. Open a mission, then try the orbit in the simulator.",
    keywords: "space missions, Apollo missions, Apollo 11, Moon landing missions, space missions history, Gemini missions, Mercury missions, Space Shuttle missions",
    ogTitle: "Space Mission Database — Apollo, Gemini, Mercury, Shuttle",
    lastUpdated: "2026-02-18T00:00:00Z",
  },
  "/artifacts": {
    path: "/artifacts",
    title: "What Humans Brought Back From Space – Moon Rocks, Asteroid Samples | Orbital Simulator Hub",
    description: "381.7 kg of lunar samples from Apollo missions. Asteroid samples from Hayabusa2 and OSIRIS-REx. Comet dust from Stardust. Explore what astronauts brought back from space and why it matters for science.",
    keywords: "lunar samples, Moon rocks, Apollo samples, what astronauts brought back, Hayabusa2 samples, OSIRIS-REx Bennu, Stardust comet, space samples, lunar geology",
    ogTitle: "What Humans Brought Back From Space — Moon Rocks & Beyond",
    lastUpdated: "2026-02-18T00:00:00Z",
  },
  "/learn/lunar-geology": {
    path: "/learn/lunar-geology",
    title: "Lunar Geology & Fra Mauro Formation – Apollo Landing Sites | Orbital Simulator Hub",
    description: "Complete guide to lunar geology: Fra Mauro formation, all 6 Apollo landing site geologies, rock types (basalt, breccia, anorthosite), geological timeline. The Fra Mauro formation is Imbrium Basin ejecta ~3.85 Ga. Kids, General, and Research modes.",
    keywords: "Fra Mauro formation, lunar geology, Apollo landing sites, Moon geology, Imbrium Basin, lunar breccia, anorthosite, KREEP, Moon rocks, lunar geological timeline, Apollo 14 geology",
    ogTitle: "Lunar Geology & Fra Mauro Formation — Apollo Landing Sites",
    lastUpdated: "2026-02-18T00:00:00Z",
  },
  "/learn/how-solar-system-works": {
    path: "/learn/how-solar-system-works",
    title: "How the Solar System Works – Planets, Orbits, Gravity | Orbital Simulator Hub",
    description: "Learn how the solar system works: planet orbits, gravity, Kepler's laws, tidal forces. Interactive guide for students and space fans.",
    keywords: "how solar system works, planet orbits, solar system gravity, Kepler laws, solar system for students",
    lastUpdated: "2026-02-18T00:00:00Z",
  },
  "/learn/astrophysics": {
    path: "/learn/astrophysics",
    title: "Astrophysics – Stars, Galaxies, Black Holes, Cosmology | Orbital Simulator Hub",
    description: "Learn astrophysics: stars, galaxies, black holes, dark matter, cosmology. From stellar evolution to the expanding universe. For students and researchers.",
    keywords: "astrophysics, stars, galaxies, black holes, dark matter, cosmology, stellar evolution, space physics",
    lastUpdated: "2026-02-18T00:00:00Z",
  },
  "/learn/quantum-physics": {
    path: "/learn/quantum-physics",
    title: "Quantum Physics for Space – Wave-Particle Duality, Entanglement | Orbital Simulator Hub",
    description: "Quantum physics concepts relevant to space: wave-particle duality, quantum entanglement, tunneling. How quantum effects impact GPS, atomic clocks, and satellite navigation.",
    keywords: "quantum physics, quantum mechanics, wave-particle duality, quantum entanglement, quantum space, quantum GPS",
    lastUpdated: "2026-02-18T00:00:00Z",
  },
  "/learn/aerodynamics": {
    path: "/learn/aerodynamics",
    title: "Aerodynamics – Lift, Drag, Bernoulli's Principle, Rocket Design | Orbital Simulator Hub",
    description: "Learn aerodynamics: lift, drag, Bernoulli's principle, rocket design, re-entry physics. From aircraft to spacecraft aerodynamics.",
    keywords: "aerodynamics, lift and drag, Bernoulli principle, rocket aerodynamics, re-entry physics, spacecraft design",
    lastUpdated: "2026-02-18T00:00:00Z",
  },
  "/compare/orbits": {
    path: "/compare/orbits",
    title: "LEO vs MEO vs GEO | Free Orbit Comparison",
    description: "Compare low, medium, and geostationary orbits by altitude, speed, and period. Open the same cases in the free 3D satellite simulator.",
    keywords: "compare orbits, LEO vs MEO vs GEO, orbit comparison, satellite orbit types, orbit altitude comparison",
    lastUpdated: "2026-02-18T00:00:00Z",
  },
  "/missions/timeline": {
    path: "/missions/timeline",
    title: "Space Mission Timeline – From Sputnik to Artemis | Orbital Simulator Hub",
    description: "Complete timeline of space missions from Sputnik (1957) to Artemis. Apollo, Gemini, Shuttle, ISS, Mars rovers, and future missions. Interactive timeline.",
    keywords: "space mission timeline, Apollo timeline, space history, mission history, Sputnik to Artemis",
    lastUpdated: "2026-02-18T00:00:00Z",
  },
  "/simulator/ai-astronaut-robot": {
    path: "/simulator/ai-astronaut-robot",
    title: "AI Astronaut Robot Simulator — Build & Train Space Robots | Space-AGI Robotics Lab",
    description: "Build humanoid, rover, drone robots. Train computer vision AI. Simulate ISS, Moon, Mars, deep space environments. Object detection, autonomous navigation, satellite repair. World-first Space-AGI Robotics Lab.",
    keywords: "AI astronaut robot simulator, space robot simulator, humanoid robot space, build space robot online, space AGI robotics, NASA Valkyrie robot, Robonaut 2, Mars rover AI, ISS robot, computer vision space, robot engineering, space robotics training, autonomous robot space, AI humanoid robot, robot manipulation space, bipedal robot Mars, space construction robot, swarm robotics orbit",
    ogTitle: "AI Astronaut Robot Simulator — World First Space-AGI Robotics Lab",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/quantum-space-agi": {
    path: "/quantum-space-agi",
    title: "Quantum Space AGI Lab — Curvature-Aware Navigation, Black Hole Flyby Simulator | OrbitalSimulatorHub",
    description: "Quantum-assisted black hole flyby simulator with curvature-aware navigation, safety shields, Schwarzschild/Kerr/Wormhole scenarios. Educational sandbox for general relativity and quantum computing in space.",
    keywords: "quantum space AGI, quantum navigation space, black hole simulator, Schwarzschild metric, Kerr black hole, wormhole simulator, quantum computing space, general relativity simulator, curvature navigation, quantum assist planner, event horizon simulation, tidal forces simulator, spacetime curvature, gravitational lensing, quantum gravity",
    ogTitle: "Quantum Space AGI Lab — Black Hole Flyby Simulator",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/learn/how-gps-works": {
    path: "/learn/how-gps-works",
    title: "How GPS Works — Satellite Trilateration, Atomic Clocks & Relativity | Orbital Simulator Hub",
    description: "How GPS satellites use trilateration, atomic clocks, and relativistic corrections to pinpoint your location. 31 satellites at 20,200 km altitude. Interactive guide.",
    keywords: "how GPS works, GPS satellite trilateration, GPS atomic clock, GPS relativistic correction, satellite navigation, GPS accuracy, 31 GPS satellites, MEO orbit GPS, GPS signal travel time, how does GPS calculate position",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/learn/how-iss-works": {
    path: "/learn/how-iss-works",
    title: "How the ISS Stays in Orbit | Speed and Period",
    description: "The ISS circles Earth near 7.66 km/s at about 408 km, with a period near 92 minutes. See why that speed keeps it in orbit, then open the simulator.",
    keywords: "how ISS works, International Space Station, ISS life support, ISS orbit altitude 408 km, ISS speed 7.66 km/s, ISS crew, ISS solar panels, ISS modules, space station science, ISS experiments, microgravity research",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/learn/how-starlink-works": {
    path: "/learn/how-starlink-works",
    title: "How Starlink Works — SpaceX Satellite Internet Constellation Explained | Orbital Simulator Hub",
    description: "How SpaceX Starlink delivers broadband internet from 550 km LEO orbit. 6,000+ satellites, laser inter-satellite links, phased array antennas. Complete technical guide.",
    keywords: "how Starlink works, Starlink satellite internet, SpaceX Starlink constellation, Starlink LEO orbit, satellite internet explained, Starlink phased array, Starlink laser links, Starlink coverage, low latency satellite internet, Starlink 6000 satellites",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/learn/how-spacex-lands-rockets": {
    path: "/learn/how-spacex-lands-rockets",
    title: "How SpaceX Lands Rockets — Falcon 9 Boostback, Reentry & Landing Burns | Orbital Simulator Hub",
    description: "The engineering behind SpaceX Falcon 9 rocket landing: boostback burn, reentry burn, landing burn, grid fins, cold gas thrusters. Why reusability changes everything.",
    keywords: "how SpaceX lands rockets, Falcon 9 landing, rocket landing explained, SpaceX reusability, boostback burn, reentry burn, landing burn, grid fins, SpaceX drone ship, Starship catch, rocket propulsive landing",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/learn/how-mars-rovers-work": {
    path: "/learn/how-mars-rovers-work",
    title: "How Mars Rovers Work — Perseverance, Curiosity, Spirit & Opportunity | Orbital Simulator Hub",
    description: "How NASA Mars rovers explore the Red Planet: autonomous navigation, sample collection, nuclear power (RTG), communication via relay satellites. From Spirit to Perseverance.",
    keywords: "how Mars rovers work, Perseverance rover, Curiosity rover, Mars rover autonomous navigation, RTG nuclear power Mars, Mars sample return, Mars helicopter Ingenuity, Spirit Opportunity rover, Mars rover communication delay",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/learn/how-nasa-launches-satellite": {
    path: "/learn/how-nasa-launches-satellite",
    title: "How NASA Launches Satellites — From Assembly to Orbit Insertion | Orbital Simulator Hub",
    description: "Step-by-step guide to satellite launch: clean room assembly, rocket integration, countdown, ascent, fairing separation, orbit insertion. How NASA gets payloads to space.",
    keywords: "how NASA launches satellites, satellite launch process, rocket launch explained, orbit insertion, fairing separation, launch countdown, satellite clean room, launch vehicle selection, Delta V budget launch",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/research/space-agi-doctrine": {
    path: "/research/space-agi-doctrine",
    title: "Space-AGI Doctrine — Engineering Principles for Autonomous Space Intelligence | Orbital Simulator Hub",
    description: "The Space-AGI Doctrine: foundational engineering principles for building autonomous space intelligence. From delayed communication to self-healing spacecraft systems.",
    keywords: "Space-AGI doctrine, autonomous space intelligence, spacecraft autonomy principles, space AI engineering, delayed communication space, self-healing spacecraft, space intelligence framework, autonomous navigation principles",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/learn/experiments": {
    path: "/learn/experiments",
    title: "Space Experiments — ISS Science, Microgravity Research & Space Biology | Orbital Simulator Hub",
    description: "Space experiments aboard the ISS: microgravity crystal growth, space biology, fluid physics, combustion science. How experiments in space advance Earth science.",
    keywords: "space experiments, ISS science experiments, microgravity research, space biology, crystal growth space, combustion science space, fluid physics microgravity, space station experiments, zero gravity experiments",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
  "/learn/space-questions": {
    path: "/learn/space-questions",
    title: "Space Questions Answered — Why Do Satellites Float? How Fast Is Light? | Orbital Simulator Hub",
    description: "Common space questions answered: Why don't satellites fall? How fast is light? What is zero gravity? How do astronauts breathe in space? Clear, scientific answers for students.",
    keywords: "space questions, why dont satellites fall, how fast is light, what is zero gravity, how do astronauts breathe, space FAQ, space questions for kids, astronomy questions answered, why is space dark, can you hear sound in space",
    lastUpdated: "2026-04-04T00:00:00Z",
  },
};

export function getSEOConfig(path: string): SEOConfig | null {
  const cleanPath = path.split('#')[0];
  if (SEO_CONFIGS[cleanPath]) return SEO_CONFIGS[cleanPath];

  const astronautMatch = cleanPath.match(/^\/astronauts\/(.+)$/);
  if (astronautMatch) {
    const slug = astronautMatch[1];
    if (!ALL_ASTRONAUTS.some((person) => person.slug === slug)) return null;
    const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      path: cleanPath,
      title: `${name} – Astronaut Profile, Missions & Biography | Orbital Simulator Hub`,
      description: `Explore ${name}'s complete astronaut profile: biography, space missions, EVA details, Moon experience, fun facts. Kids Mode and Research Mode available. Orbital Simulator Hub astronaut database.`,
      keywords: `${name}, astronaut, space missions, astronaut biography, ${name} missions`,
      ogTitle: `${name} — Astronaut Profile & Missions`,
      lastUpdated: "2026-02-18T00:00:00Z",
    };
  }

  const planetMatch = cleanPath.match(/^\/planets\/(.+)$/);
  if (planetMatch) {
    const slug = planetMatch[1];
    if (!ALL_PLANETS.some((planet) => planet.slug === slug)) return null;
    const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      path: cleanPath,
      title: `${name} – Planet Facts, Distance, Gravity | Orbital Simulator Hub`,
      description: `Explore ${name} with real mission data: distance from Sun, gravity, temperature, atmosphere, missions. Weight calculator, AI quiz, Kids Mode, Research Mode with orbital equations.`,
      keywords: `${name}, planet, ${name} distance, ${name} gravity, ${name} temperature, ${name} moons, solar system`,
      ogTitle: `${name} — Planet Explorer`,
      lastUpdated: "2026-02-18T00:00:00Z",
    };
  }

  const missionMatch = cleanPath.match(/^\/missions\/(.+)$/);
  if (missionMatch) {
    const slug = missionMatch[1];
    if (slug !== "timeline" && !ALL_MISSIONS.some((mission) => mission.slug === slug)) return null;
    const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      path: cleanPath,
      title: `${name} Mission – Crew, Timeline, Samples, Geology | Orbital Simulator Hub`,
      description: `Complete ${name} mission details: crew, launch data, surface operations, landing site geology, samples returned, highlights. Explore the ${name} mission.`,
      keywords: `${name}, space mission, ${name} crew, ${name} mission details, Apollo mission`,
      ogTitle: `${name} — Mission Details`,
      lastUpdated: "2026-02-18T00:00:00Z",
    };
  }

  const blogCategoryMatch = cleanPath.match(/^\/blog\/category\/(.+)$/);
  if (blogCategoryMatch) {
    const cat = blogCategoryMatch[1];
    const labels: Record<string, { title: string; desc: string; kw: string }> = {
      "space-agi": { title: "Space AGI", desc: "AI satellites, autonomous spacecraft, Space AGI. MPC, LQR, collision avoidance. The future of space intelligence.", kw: "Space AGI, AI satellites, autonomous spacecraft, orbital mechanics AI, swarm satellites, collision avoidance" },
      "space-engineering": { title: "Space Engineering", desc: "Orbital mechanics formulas: vis-viva, Tsiolkovsky, Hohmann, Kepler. Aerospace engineering explained.", kw: "space engineering, orbital mechanics formulas, vis-viva, Tsiolkovsky, Hohmann transfer, aerospace formulas" },
      "nasa-news": { title: "NASA News", desc: "Latest NASA mission news: Artemis, ISS, Mars rovers, James Webb, SpaceX. Daily updates.", kw: "NASA news, Artemis, ISS, Mars rover, James Webb, SpaceX, space mission news" },
      "space-facts": { title: "Space Facts", desc: "Space facts and science: orbital mechanics, satellites, planets, astronomy. Learn something new every day.", kw: "space facts, space science, orbital mechanics, satellite facts, astronomy facts" },
      "satellite-tutorials": { title: "Satellite Tutorials", desc: "How satellites work: GPS, ISS, Starlink, LEO MEO GEO. Step-by-step tutorials for students and space fans.", kw: "satellite tutorial, how satellites work, GPS, ISS, Starlink, orbital mechanics tutorial" },
      "astronomy-lessons": { title: "Astronomy Lessons", desc: "Astronomy lessons: solar system, stars, galaxies, black holes. Free space education.", kw: "astronomy lessons, solar system, stars, galaxies, space education" },
      aerodynamics: { title: "Aerodynamics", desc: "Aerodynamics and flight: re-entry, hypersonic, rocket design. Aerospace engineering.", kw: "aerodynamics, aerospace engineering, re-entry, hypersonic flight" },
      "quantum-physics": { title: "Quantum & Space", desc: "Quantum physics in space: atomic clocks, GPS, quantum sensors. NASA technology.", kw: "quantum physics space, atomic clocks, GPS, quantum sensors" },
      "agi-research": { title: "AGI Research", desc: "Artificial General Intelligence research: ARC-AGI benchmark, compositional reasoning, neuro-symbolic AI, multi-agent swarm architectures. How AGI connects to space autonomy.", kw: "AGI research, artificial general intelligence, ARC-AGI benchmark, AGI safety, AGI alignment, neuro-symbolic AI, compositional reasoning, machine learning AGI, general intelligence, AGI 2026" },
      "robot-engineering": { title: "Robot Engineering", desc: "Humanoid robotics and robot engineering: NASA Valkyrie, Robonaut 2, bipedal locomotion, swarm robotics, soft actuators. Building robots for Moon, Mars, and deep space.", kw: "robot engineering, humanoid robot, NASA Valkyrie, Robonaut 2, space robotics, bipedal robot, robot locomotion, soft robotics, swarm robotics, Mars rover robot, robot manipulation space, exoskeleton astronaut" },
    };
    const info = labels[cat];
    if (!info) return null;
    return {
      path: cleanPath,
      title: `${info.title} — Space Blog & News | Orbital Simulator Hub`,
      description: info.desc,
      keywords: info.kw,
      ogTitle: `${info.title} | Orbital Simulator Hub`,
      lastUpdated: "2026-02-23T00:00:00Z",
    };
  }

  const blogMatch = cleanPath.match(/^\/blog\/(.+)$/);
  if (blogMatch) {
    const slug = blogMatch[1];
    const post = getPostBySlug(slug);
    if (!post) return null;
    return {
      path: cleanPath,
      title: `${post.title} | Space Blog – Orbital Simulator Hub`,
      description: post.excerpt,
      keywords: post.seoKeywords || post.tags.join(", ") || `space blog, space news, ${slug.replace(/-/g, ", ")}`,
      ogTitle: post.title,
      lastUpdated: `${post.date}T00:00:00Z`,
    };
  }

  if (cleanPath === "/advanced-space") {
    return {
      path: cleanPath,
      title: "Advanced Space Science & Engineering",
      description: "Astrodynamics, optimal control, spacecraft GNC, robotics, and Space-AGI. Classroom research directions, not mission plans.",
      keywords: "astrodynamics, spacecraft control, space robotics",
      lastUpdated: "2026-11-27T00:00:00Z",
    };
  }
  if (cleanPath === "/space-weather" || cleanPath === "/exoplanets") {
    const hub = cleanPath.slice(1) as "space-weather" | "exoplanets";
    return {
      path: cleanPath,
      title: `${HUBS[hub].title} | Orbital Simulator Hub`,
      description: HUBS[hub].description,
      keywords: HUBS[hub].title,
      lastUpdated: "2026-11-26T00:00:00Z",
    };
  }
  if (cleanPath === "/simulators/solar-storm") {
    return {
      path: cleanPath,
      title: "Solar Storm Model | Orbital Simulator Hub",
      description: "Educational sketch of a solar flare, a CME, and Earth's magnetic field. Not a NOAA forecast.",
      keywords: "solar storm simulator, CME, geomagnetic storm",
      lastUpdated: "2026-11-26T00:00:00Z",
    };
  }
  if (cleanPath === "/simulators/habitable-zone") {
    return {
      path: cleanPath,
      title: "Habitable Zone Calculator | Orbital Simulator Hub",
      description: "Estimate a star's classical habitable zone from luminosity. Distance in the zone is not evidence of life.",
      keywords: "habitable zone calculator, exoplanet",
      lastUpdated: "2026-11-26T00:00:00Z",
    };
  }
  const topic = cleanPath.match(/^\/(space-weather|exoplanets)\/([^/]+)$/);
  if (topic) {
    const article = articleBySlug(topic[2]);
    if (!article || article.hub !== topic[1]) return null;
    return {
      path: cleanPath,
      title: `${article.title} | Orbital Simulator Hub`,
      description: article.description,
      keywords: article.title,
      lastUpdated: `${article.updated}T00:00:00Z`,
    };
  }

  return null;
}

export function updateSEOConfig(path: string, config: Partial<SEOConfig>): void {
  const cleanPath = path.split('#')[0];
  if (SEO_CONFIGS[cleanPath]) {
    SEO_CONFIGS[cleanPath] = {
      ...SEO_CONFIGS[cleanPath],
      ...config,
      lastUpdated: new Date().toISOString(),
    };
  } else {
    SEO_CONFIGS[cleanPath] = {
      path: cleanPath,
      title: config.title || "",
      description: config.description || "",
      keywords: config.keywords || "",
      ogTitle: config.ogTitle,
      ogDescription: config.ogDescription,
      lastUpdated: new Date().toISOString(),
    };
  }
}

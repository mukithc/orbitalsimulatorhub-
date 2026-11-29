export type ExpansionArticle = {
  slug: string;
  hub: "space-weather" | "exoplanets";
  title: string;
  description: string;
  updated: string;
  question: string;
  paragraphs: string[];
  sourceName: string;
  sourceUrl: string;
  related: string[];
  simulator?: string;
};

export const HUBS = {
  "space-weather": {
    title: "Space Weather",
    description: "How the Sun disturbs Earth's magnetic field, radios, and satellites. This is a classroom model, not a NOAA forecast.",
  },
  exoplanets: {
    title: "Exoplanets",
    description: "Planets around other stars, the habitable zone, and why orbital distance alone does not prove life.",
  },
} as const;

export const EXPANSION_ARTICLES: ExpansionArticle[] = [
  {
    slug: "what-is-an-exoplanet",
    hub: "exoplanets",
    title: "What Is an Exoplanet?",
    description: "An exoplanet is a planet orbiting a star that is not the Sun. Most are found by a dip in starlight or a wobble in the star.",
    updated: "2026-11-26",
    question: "How do we know a planet is there?",
    paragraphs: [
      "In the transit method the planet crosses the star and the star gets slightly dimmer on a repeating schedule. The depth of the dip is related to the planet's area compared with the star.",
      "In the radial-velocity method the star wobbles because the planet pulls on it. That wobble gives a minimum mass, not a photograph.",
      "Thousands of exoplanets are in NASA's archive. A name in that catalog is a detection, not a world we have visited.",
    ],
    sourceName: "NASA Exoplanet Archive",
    sourceUrl: "https://exoplanetarchive.ipac.caltech.edu/",
    related: ["another-earth", "what-makes-a-planet-habitable"],
    simulator: "/simulators/habitable-zone",
  },
  {
    slug: "another-earth",
    hub: "exoplanets",
    title: "Could There Be Another Earth?",
    description: "Rocky planets exist in temperate orbits. None has been shown to have oceans, air we could breathe, or life.",
    updated: "2026-11-26",
    question: "What would 'another Earth' require?",
    paragraphs: [
      "Size near Earth's and a temperate orbit are the first filters. They do not measure oceans or oxygen.",
      "A star cooler than the Sun has its temperate zone closer in. A planet there may be tidally locked, with one side in permanent day. That is a different climate problem from Earth's.",
      "Use the habitable-zone calculator to see the orbital band. Read the note that the band is not a life detector.",
    ],
    sourceName: "NASA Exoplanet Exploration",
    sourceUrl: "https://exoplanets.nasa.gov/what-is-an-exoplanet/overview/",
    related: ["what-is-an-exoplanet", "what-makes-a-planet-habitable", "life-beyond-earth"],
    simulator: "/simulators/habitable-zone",
  },
  {
    slug: "james-webb-exoplanets",
    hub: "exoplanets",
    title: "How the James Webb Telescope Studies Exoplanets",
    description: "Webb measures infrared light. During a transit, some starlight passes through a planet's air and the spectrum changes.",
    updated: "2026-11-26",
    question: "What can a spectrum say?",
    paragraphs: [
      "Webb does not take a portrait of a small exoplanet's surface. The planet is a point. The measurement is a spectrum: which colors are missing because gases absorbed them.",
      "Water vapor, carbon dioxide, and methane each leave patterns. A detection of a gas is not a detection of life. The same gases have non-biological sources.",
      "Webb orbits near the Sun-Earth L2 point, about 1.5 million km from Earth, so its cold instruments can see faint infrared light.",
    ],
    sourceName: "NASA Webb exoplanets",
    sourceUrl: "https://science.nasa.gov/mission/webb/science-overview/",
    related: ["what-is-an-exoplanet", "life-beyond-earth"],
    simulator: "/simulators/habitable-zone",
  },
  {
    slug: "what-makes-a-planet-habitable",
    hub: "exoplanets",
    title: "What Makes a Planet Habitable?",
    description: "The classical habitable zone is where a rocky planet might keep liquid water on the surface, if it has an atmosphere. That is a distance test, not a habitability certificate.",
    updated: "2026-11-26",
    question: "What does the zone leave out?",
    paragraphs: [
      "Liquid water also depends on the atmosphere, the greenhouse gases, the planet's mass, and whether water was delivered and kept.",
      "Venus is near the inner edge of the Sun's zone and has a crushing carbon-dioxide atmosphere. Mars is near the outer region and is cold and thin-aired today. Both show why distance is not enough.",
      "The calculator uses a luminosity scaling from the conservative limits in Kopparapu and others (2013). It compares starlight at the planet with Earth's sunlight.",
    ],
    sourceName: "Kopparapu et al. 2013, Astrophysical Journal",
    sourceUrl: "https://iopscience.iop.org/article/10.1088/0004-637X/765/2/131",
    related: ["another-earth", "life-beyond-earth"],
    simulator: "/simulators/habitable-zone",
  },
  {
    slug: "life-beyond-earth",
    hub: "exoplanets",
    title: "Could Life Exist Beyond Earth?",
    description: "No exoplanet observation has confirmed life. Scientists look for gases that are hard to explain without biology, and they treat those gases as clues, not proof.",
    updated: "2026-11-26",
    question: "What would count as a clue?",
    paragraphs: [
      "A biosignature is a feature, often a gas mixture, that is more plausible if life is producing it. Oxygen plus methane is discussed because they react away unless something replenishes them. Geology can still mimic parts of that pattern.",
      "Places inside the solar system, including Europa and Enceladus, are studied for subsurface water. That search is separate from the exoplanet habitable zone.",
      "This site will not label a planet 'alive' from an orbital distance.",
    ],
    sourceName: "NASA Astrobiology",
    sourceUrl: "https://astrobiology.nasa.gov/research/life-detection/",
    related: ["what-makes-a-planet-habitable", "james-webb-exoplanets"],
    simulator: "/simulators/habitable-zone",
  },
];

export function articlesFor(hub: ExpansionArticle["hub"]) {
  return EXPANSION_ARTICLES.filter((article) => article.hub === hub);
}

export function articleBySlug(slug: string) {
  return EXPANSION_ARTICLES.find((article) => article.slug === slug);
}

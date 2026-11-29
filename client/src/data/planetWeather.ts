/** Typical weather regimes. These are not live forecasts. */
export type PlanetWeatherNote = {
  slug: string;
  headline: string;
  detail: string;
};

export const PLANET_WEATHER: Record<string, PlanetWeatherNote> = {
  mercury: {
    slug: "mercury",
    headline: "No air, so no weather",
    detail: "An exosphere only. The same surface swings from about −180°C at night to about 430°C in daylight. There is no public live forecast.",
  },
  venus: {
    slug: "venus",
    headline: "Permanent cloud deck",
    detail: "Sulfuric-acid clouds hide a surface near 460°C with crushing pressure. Winds are fast in the upper clouds and slow at the ground. There is no public live surface forecast.",
  },
  moon: {
    slug: "moon",
    headline: "No weather",
    detail: "No atmosphere to carry clouds, rain, or wind. Temperature follows sunlight and shadow. There is no public live forecast.",
  },
  mars: {
    slug: "mars",
    headline: "Thin carbon-dioxide air",
    detail: "Days are cold, nights colder, and regional dust storms can grow planet-wide. Orbiters and rovers report conditions, but this page does not stream a live sol forecast.",
  },
  jupiter: {
    slug: "jupiter",
    headline: "Bands and long-lived storms",
    detail: "Visible bands and the Great Red Spot are cloud weather on a world with no solid surface. There is no public live forecast.",
  },
  saturn: {
    slug: "saturn",
    headline: "Fast cloud bands",
    detail: "Hydrogen-helium clouds form bands and seasonal storms. Wind speeds are high. There is no public live forecast.",
  },
  uranus: {
    slug: "uranus",
    headline: "Cold, extreme seasons",
    detail: "A tilted spin gives decades of sunlight on one pole. The visible atmosphere is cold hydrogen, helium, and methane. There is no public live forecast.",
  },
  neptune: {
    slug: "neptune",
    headline: "The fastest winds",
    detail: "Clouds and dark storms move in hydrogen, helium, and methane. Measured winds are the fastest in the solar system. There is no public live forecast.",
  },
  pluto: {
    slug: "pluto",
    headline: "Seasonal nitrogen frost",
    detail: "A thin nitrogen atmosphere freezes onto the surface as Pluto moves away from the Sun. There is no public live forecast.",
  },
};

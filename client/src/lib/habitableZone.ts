/** Conservative Sun-like limits from Kopparapu et al. 2013, scaled by sqrt(L). */
export const HZ_INNER_AU = 0.99;
export const HZ_OUTER_AU = 1.7;

export type ZoneResult =
  | { ok: false; error: string }
  | { ok: true; inner: number; outer: number; flux: number; inside: boolean };

export function habitableZone(luminosity: number, distanceAu: number): ZoneResult {
  if (!Number.isFinite(luminosity) || luminosity <= 0 || luminosity > 10000) {
    return { ok: false, error: "Luminosity must be between 0 and 10,000 suns." };
  }
  if (!Number.isFinite(distanceAu) || distanceAu <= 0 || distanceAu > 1000) {
    return { ok: false, error: "Distance must be between 0 and 1,000 AU." };
  }
  const scale = Math.sqrt(luminosity);
  const inner = HZ_INNER_AU * scale;
  const outer = HZ_OUTER_AU * scale;
  return {
    ok: true,
    inner,
    outer,
    flux: luminosity / (distanceAu * distanceAu),
    inside: distanceAu >= inner && distanceAu <= outer,
  };
}

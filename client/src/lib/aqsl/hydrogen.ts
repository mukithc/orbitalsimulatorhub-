/** Ideal non-relativistic hydrogen-like orbitals. Lengths are in Bohr radii (a0). */

export const TEXTBOOK_RYDBERG_EV = 13.6;

export type OrbitalId = "1s" | "2s" | "2pz" | "2px";

export type OrbitalSpec = {
  id: OrbitalId;
  n: number;
  l: number;
  label: string;
  /** Real angular factor used for the radial-only probability, which is 1 after integrating angles. */
  nodalNote: string;
};

export const ORBITALS: OrbitalSpec[] = [
  { id: "1s", n: 1, l: 0, label: "1s", nodalNote: "No angular node. The density is spherically symmetric." },
  { id: "2s", n: 2, l: 0, label: "2s", nodalNote: "One radial node. Still spherically symmetric." },
  { id: "2pz", n: 2, l: 1, label: "2p_z", nodalNote: "Angular node in the xy plane. The two lobes have opposite phase." },
  { id: "2px", n: 2, l: 1, label: "2p_x", nodalNote: "Angular node in the yz plane. Same radial function as 2p_z." },
];

export function hydrogenEnergyEv(n: number, z = 1): number {
  if (!Number.isInteger(n) || n < 1) throw new Error("n must be a positive integer");
  if (!Number.isInteger(z) || z < 1) throw new Error("Z must be a positive integer");
  return -TEXTBOOK_RYDBERG_EV * (z * z) / (n * n);
}

/** Radial wavefunction R_nl(r) in a0^{-3/2}, with r in a0. */
export function radialR(id: OrbitalId, r: number, z = 1): number {
  if (r < 0 || !Number.isFinite(r)) return NaN;
  const z3 = Math.pow(z, 1.5);
  if (id === "1s") return 2 * z3 * Math.exp(-z * r);
  if (id === "2s") return (1 / Math.sqrt(2)) * z3 * (1 - (z * r) / 2) * Math.exp((-z * r) / 2);
  return (1 / Math.sqrt(24)) * z3 * (z * r) * Math.exp((-z * r) / 2);
}

/** Radial probability density P(r) = r^2 |R|^2, per a0. Angular part is already normalized. */
export function radialProbability(id: OrbitalId, r: number, z = 1): number {
  const R = radialR(id, r, z);
  return r * r * R * R;
}

export function mostProbableRadiusA0(id: OrbitalId, z = 1): number | null {
  if (id === "1s") return 1 / z;
  if (id === "2pz" || id === "2px") return 4 / z;
  return null;
}

/** Trapezoid integral of P(r) from 0 to rMax. A normalized orbital returns about 1. */
export function radialNorm(id: OrbitalId, z = 1, rMax = 80, steps = 4000): number {
  const h = rMax / steps;
  let sum = radialProbability(id, 0, z) + radialProbability(id, rMax, z);
  for (let i = 1; i < steps; i++) sum += (i % 2 === 0 ? 2 : 4) * radialProbability(id, i * h, z);
  return (h / 3) * sum;
}

/** Probability weight of the real angular factor. theta, phi in radians. */
export function angularWeight(id: OrbitalId, theta: number, phi: number): number {
  if (id === "1s" || id === "2s") return 1;
  const c = Math.cos(theta);
  if (id === "2pz") return c * c;
  const s = Math.sin(theta);
  return s * s * Math.cos(phi) * Math.cos(phi);
}

export function angularSign(id: OrbitalId, theta: number, phi: number): number {
  if (id === "2pz") return Math.cos(theta) >= 0 ? 1 : -1;
  if (id === "2px") return Math.sin(theta) * Math.cos(phi) >= 0 ? 1 : -1;
  return 1;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Sample electron positions in Bohr radii. Physics frame: z along the 2p_z axis.
 * Positions are probability samples, not a solid surface.
 */
export function sampleOrbital(id: OrbitalId, z = 1, count = 1800, seed = 7): { x: number; y: number; z: number; phase: number }[] {
  const rand = mulberry32(seed);
  const rMax = id === "1s" ? 8 / z : 18 / z;
  const out: { x: number; y: number; z: number; phase: number }[] = [];
  let guard = 0;
  while (out.length < count && guard < count * 80) {
    guard += 1;
    const r = rand() * rMax;
    const theta = Math.acos(2 * rand() - 1);
    const phi = rand() * Math.PI * 2;
    const weight = radialProbability(id, r, z) * angularWeight(id, theta, phi);
    const cap = id === "1s" ? 0.6 * z : 0.12 * z;
    if (rand() * cap > weight) continue;
    const st = Math.sin(theta);
    out.push({
      x: r * st * Math.cos(phi),
      y: r * st * Math.sin(phi),
      z: r * Math.cos(theta),
      phase: angularSign(id, theta, phi),
    });
  }
  return out;
}

export function radialSeries(id: OrbitalId, z = 1, points = 160, rMax = 20): { r: number; p: number }[] {
  const out: { r: number; p: number }[] = [];
  for (let i = 0; i <= points; i++) {
    const r = (rMax * i) / points;
    out.push({ r, p: radialProbability(id, r, z) });
  }
  return out;
}

import type { CartesianState } from "../../shared/types";
import { MU_EARTH_KM3_S2 } from "../../shared/const";

/** Closed-form two-body check. This file does not call the RK4 stepper. */
export const KEPLER_POSITION_LIMIT_KM = 1;

export type KeplerCheck = {
  applicable: boolean;
  positionErrorKm: number | null;
  energyDriftKm2S2: number | null;
  withinLimit: boolean;
  note: string;
};

type Vec3 = [number, number, number];

function add(a: Vec3, b: Vec3): Vec3 {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}
function scale(a: Vec3, s: number): Vec3 {
  return [a[0] * s, a[1] * s, a[2] * s];
}
function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}
function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function norm(a: Vec3): number {
  return Math.hypot(a[0], a[1], a[2]);
}
function unit(a: Vec3): Vec3 {
  return scale(a, 1 / norm(a));
}

function vecOf(state: CartesianState): { r: Vec3; v: Vec3 } {
  return { r: [state.x, state.y, state.z], v: [state.vx, state.vy, state.vz] };
}

export function specificEnergyKm2S2(state: CartesianState): number {
  const { r, v } = vecOf(state);
  return dot(v, v) / 2 - MU_EARTH_KM3_S2 / norm(r);
}

function solveKepler(meanAnomaly: number, eccentricity: number): number {
  const mean = Math.atan2(Math.sin(meanAnomaly), Math.cos(meanAnomaly));
  let eccentric = eccentricity < 0.8 ? mean : Math.PI;
  for (let i = 0; i < 30; i += 1) {
    const delta = (eccentric - eccentricity * Math.sin(eccentric) - mean) / (1 - eccentricity * Math.cos(eccentric));
    eccentric -= delta;
    if (Math.abs(delta) < 1e-14) break;
  }
  return eccentric;
}

/** Predict a later state on the same ellipse. Returns null for escape, impact, or a bad state. */
export function propagateKepler(state: CartesianState, dtSeconds: number): CartesianState | null {
  if (!Number.isFinite(dtSeconds)) return null;
  const { r, v } = vecOf(state);
  const radius = norm(r);
  const speed = norm(v);
  if (radius < 1 || speed === 0 && dtSeconds !== 0) return null;
  const h = cross(r, v);
  const hMag = norm(h);
  if (hMag < 1e-8) return null;
  const energy = speed * speed / 2 - MU_EARTH_KM3_S2 / radius;
  if (energy >= -1e-8) return null;
  const semiMajor = -MU_EARTH_KM3_S2 / (2 * energy);
  const eVec = add(scale(cross(v, h), 1 / MU_EARTH_KM3_S2), scale(r, -1 / radius));
  const eccentricity = norm(eVec);
  if (eccentricity >= 1) return null;
  const meanMotion = Math.sqrt(MU_EARTH_KM3_S2 / semiMajor ** 3);
  const hHat = unit(h);

  if (eccentricity < 1e-6) {
    const angle = meanMotion * dtSeconds;
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    const nextR = add(scale(r, cosine), scale(cross(hHat, r), sine));
    const nextV = add(scale(v, cosine), scale(cross(hHat, v), sine));
    return { x: nextR[0], y: nextR[1], z: nextR[2], vx: nextV[0], vy: nextV[1], vz: nextV[2] };
  }

  const periapsis = unit(eVec);
  const quarter = cross(hHat, periapsis);
  const cosNu = Math.max(-1, Math.min(1, dot(periapsis, r) / radius));
  const sinNu = dot(quarter, r) / radius;
  const denominator = 1 + eccentricity * cosNu;
  const eccentric = Math.atan2(Math.sqrt(1 - eccentricity * eccentricity) * sinNu / denominator, (eccentricity + cosNu) / denominator);
  const mean = eccentric - eccentricity * Math.sin(eccentric);
  const nextEccentric = solveKepler(mean + meanMotion * dtSeconds, eccentricity);
  const radiusFactor = 1 - eccentricity * Math.cos(nextEccentric);
  const nextRadius = semiMajor * radiusFactor;
  const speedScale = Math.sqrt(MU_EARTH_KM3_S2 * semiMajor) / nextRadius;
  const nextR = add(
    scale(periapsis, semiMajor * (Math.cos(nextEccentric) - eccentricity)),
    scale(quarter, semiMajor * Math.sqrt(1 - eccentricity * eccentricity) * Math.sin(nextEccentric)),
  );
  const nextV = add(
    scale(periapsis, -speedScale * Math.sin(nextEccentric)),
    scale(quarter, speedScale * Math.sqrt(1 - eccentricity * eccentricity) * Math.cos(nextEccentric)),
  );
  return { x: nextR[0], y: nextR[1], z: nextR[2], vx: nextV[0], vy: nextV[1], vz: nextV[2] };
}

export function checkAgainstKepler(start: CartesianState, flown: CartesianState, elapsedSeconds: number): KeplerCheck {
  const predicted = propagateKepler(start, elapsedSeconds);
  const startEnergy = specificEnergyKm2S2(start);
  const energyDriftKm2S2 = specificEnergyKm2S2(flown) - startEnergy;
  if (!predicted) {
    return {
      applicable: false,
      positionErrorKm: null,
      energyDriftKm2S2,
      withinLimit: false,
      note: "Kepler check applies only to a closed ellipse. Escape and radial fall are not compared.",
    };
  }
  const positionErrorKm = Math.hypot(flown.x - predicted.x, flown.y - predicted.y, flown.z - predicted.z);
  return {
    applicable: true,
    positionErrorKm,
    energyDriftKm2S2,
    withinLimit: positionErrorKm <= KEPLER_POSITION_LIMIT_KM,
    note: "Closed-form Kepler orbit from the launch state. Same point-mass Earth. No drag, J2, or third body.",
  };
}

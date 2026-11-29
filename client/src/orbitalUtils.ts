/**
 * Accurate orbital numbers for display (period, altitude, speed).
 * Uses standard formulas: T = 2π√(a³/μ), altitude ≈ a - R_Earth, v = √(μ/r).
 */
import type { OrbitalElements, CartesianState } from "../../shared/types";
import { EARTH_RADIUS_KM } from "../../shared/const";

const MU = 398600.4418; // km³/s²

/** Client-side orbit presets (same as server) so MEO/GEO work without API. */
export function getOrbitTemplateClient(preset: "LEO" | "MEO" | "GEO"): OrbitalElements {
  const R = EARTH_RADIUS_KM;
  if (preset === "LEO") {
    return { semiMajorAxisKm: R + 400, eccentricity: 0.0001, inclinationDeg: 51.6, raanDeg: 0, argPerigeeDeg: 0, trueAnomalyDeg: 0 };
  }
  if (preset === "MEO") {
    return { semiMajorAxisKm: R + 20200, eccentricity: 0.01, inclinationDeg: 55, raanDeg: 0, argPerigeeDeg: 0, trueAnomalyDeg: 0 };
  }
  return { semiMajorAxisKm: R + 35786, eccentricity: 0.0001, inclinationDeg: 0, raanDeg: 0, argPerigeeDeg: 0, trueAnomalyDeg: 0 };
}

/** Orbital period in minutes (accurate for elliptic orbits). */
export function getOrbitalPeriodMinutes(aKm: number): number {
  if (aKm <= 0) return 0;
  const Tseconds = 2 * Math.PI * Math.sqrt((aKm * aKm * aKm) / MU);
  return Tseconds / 60;
}

/** Altitude in km (average for ellipse: a - R_Earth; for circular, perigee = apogee). */
export function getAltitudeKm(aKm: number): number {
  return Math.max(0, aKm - EARTH_RADIUS_KM);
}

/** Perigee and apogee altitudes in km. Perigee = closest to Earth, apogee = farthest. */
export function getPerigeeApogeeKm(aKm: number, e: number): { perigeeKm: number; apogeeKm: number } {
  if (aKm <= 0 || !Number.isFinite(e)) return { perigeeKm: 0, apogeeKm: 0 };
  const eClamp = Math.max(0, Math.min(1, e));
  const rPerigee = aKm * (1 - eClamp);
  const rApogee = aKm * (1 + eClamp);
  return {
    perigeeKm: Math.max(0, rPerigee - EARTH_RADIUS_KM),
    apogeeKm: Math.max(0, rApogee - EARTH_RADIUS_KM),
  };
}

/** Instantaneous speed in km/s from Cartesian state. */
export function getSpeedKmS(state: CartesianState): number {
  const v = Math.sqrt(state.vx * state.vx + state.vy * state.vy + state.vz * state.vz);
  return v;
}

export type OrbitJob = {
  label: string;
  communication: string;
  climate: string;
};

/** Why this altitude is chosen for communications or Earth observation. */
export function getOrbitJobs(altitudeKm: number): OrbitJob {
  if (!Number.isFinite(altitudeKm) || altitudeKm < 160) {
    return {
      label: "Below a lasting orbit",
      communication: "Air drag pulls most satellites down before a communications service can rely on them.",
      climate: "The view is close, but the spacecraft does not stay up long enough for a climate record.",
    };
  }
  if (altitudeKm < 2000) {
    return {
      label: "Low Earth orbit — a moving link and a detailed Earth view",
      communication: "The satellite crosses the sky in minutes. A continuous link needs a fleet that hands the signal from one craft to the next. The short range keeps delay small, which is why broadband constellations fly here.",
      climate: "Being close lets imagers resolve clouds, ice, and land. A polar path can pass a place at the same local time each day, so a change in a glacier or a storm is measurable. One satellite cannot watch one city all day.",
    };
  }
  if (altitudeKm < 30000) {
    return {
      label: "Medium Earth orbit — navigation",
      communication: "Navigation satellites here broadcast timing signals. A receiver combines several of them to find position. Each satellite stays in view for hours, longer than low Earth orbit, without sitting fixed over one longitude.",
      climate: "This band is a weak choice for weather pictures. It is too far for fine surface detail, and the satellite does not hover over one hemisphere.",
    };
  }
  if (altitudeKm <= 40000) {
    return {
      label: "Geostationary orbit — a fixed dish and a full-disk weather watch",
      communication: "The period matches Earth's spin, so a dish can point at one spot and keep a television or data link. Light takes about a quarter of a second to go up and back, which people notice on a voice call.",
      climate: "Weather satellites here see a whole hemisphere and refresh it through the day. Forecasters watch a hurricane grow. The pictures are coarser than a low-Earth imager of the same kind.",
    };
  }
  return {
    label: "Higher than geostationary",
    communication: "The satellite moves slowly against the stars and needs a tracking antenna. The radio delay is longer than from geostationary orbit.",
    climate: "Earth is a smaller disk, so this region is used more for space science than for daily weather maps.",
  };
}

/** Get real-world summary from orbital elements. */
export function getOrbitSummary(el: OrbitalElements): {
  periodMin: number;
  altitudeKm: number;
  realWorldLike: string;
} {
  const a = el.semiMajorAxisKm;
  const periodMin = getOrbitalPeriodMinutes(a);
  const altitudeKm = getAltitudeKm(a);
  return { periodMin, altitudeKm, realWorldLike: getOrbitJobs(altitudeKm).label };
}

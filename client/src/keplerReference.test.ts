import { describe, expect, it } from "vitest";
import { EARTH_RADIUS_KM, MU_EARTH_KM3_S2 } from "../../shared/const";
import { advanceOrbitalState, createOrbitalState, getOrbitalMetrics } from "./orbitPhysics";
import { KEPLER_POSITION_LIMIT_KM, checkAgainstKepler, propagateKepler } from "./keplerReference";

describe("independent Kepler reference", () => {
  it("stays within 1 km of RK4 after one circular revolution", () => {
    const altitudeKm = 400;
    const radius = EARTH_RADIUS_KM + altitudeKm;
    const start = createOrbitalState(altitudeKm, Math.sqrt(MU_EARTH_KM3_S2 / radius));
    const period = getOrbitalMetrics(start).periodSeconds!;
    const flown = advanceOrbitalState(start, period).state;
    const check = checkAgainstKepler(start, flown, period);

    expect(check.applicable).toBe(true);
    expect(check.positionErrorKm).toBeLessThan(KEPLER_POSITION_LIMIT_KM);
    expect(check.withinLimit).toBe(true);
    expect(Math.abs(check.energyDriftKm2S2!)).toBeLessThan(1e-6);
  });

  it("stays within 1 km of RK4 after one elliptical revolution", () => {
    const perigee = EARTH_RADIUS_KM + 400;
    const apogee = EARTH_RADIUS_KM + 20000;
    const semiMajor = (perigee + apogee) / 2;
    const speed = Math.sqrt(MU_EARTH_KM3_S2 * (2 / perigee - 1 / semiMajor));
    const start = createOrbitalState(400, speed);
    const period = getOrbitalMetrics(start).periodSeconds!;
    const flown = advanceOrbitalState(start, period).state;
    const check = checkAgainstKepler(start, flown, period);

    expect(check.positionErrorKm).toBeLessThan(KEPLER_POSITION_LIMIT_KM);
  });

  it("does not grade an escape trajectory", () => {
    const altitudeKm = 400;
    const radius = EARTH_RADIUS_KM + altitudeKm;
    const start = createOrbitalState(altitudeKm, Math.sqrt(2 * MU_EARTH_KM3_S2 / radius) * 1.05);
    const check = checkAgainstKepler(start, start, 0);
    expect(check.applicable).toBe(false);
    expect(propagateKepler(start, 600)).toBeNull();
  });

  it("matches the launch position at elapsed time zero", () => {
    const start = createOrbitalState(35786, Math.sqrt(MU_EARTH_KM3_S2 / (EARTH_RADIUS_KM + 35786)));
    const predicted = propagateKepler(start, 0)!;
    expect(Math.hypot(predicted.x - start.x, predicted.y - start.y, predicted.z - start.z)).toBeLessThan(1e-6);
  });
});

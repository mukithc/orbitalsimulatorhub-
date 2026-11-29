import { describe, expect, it } from "vitest";
import { bellPhiPlus, measurementProbabilities, stateNorm } from "./bell";
import { hydrogenEnergyEv, mostProbableRadiusA0, radialNorm, radialProbability, radialR, sampleOrbital } from "./hydrogen";

describe("hydrogenic orbitals", () => {
  it("uses the textbook Coulomb levels", () => {
    expect(hydrogenEnergyEv(1, 1)).toBeCloseTo(-13.6, 10);
    expect(hydrogenEnergyEv(2, 1)).toBeCloseTo(-3.4, 10);
    expect(hydrogenEnergyEv(1, 2)).toBeCloseTo(-54.4, 10);
  });

  it("normalizes 1s, 2s, and 2p radial densities", () => {
    for (const id of ["1s", "2s", "2pz", "2px"] as const) {
      expect(radialNorm(id)).toBeCloseTo(1, 3);
    }
  });

  it("puts the 1s probability peak at one Bohr radius", () => {
    expect(mostProbableRadiusA0("1s")).toBe(1);
    const peak = radialProbability("1s", 1);
    expect(peak).toBeGreaterThan(radialProbability("1s", 0.5));
    expect(peak).toBeGreaterThan(radialProbability("1s", 1.5));
  });

  it("draws 2p_z samples into two lobes along z", () => {
    const pts = sampleOrbital("2pz", 1, 400, 3);
    expect(pts.length).toBeGreaterThan(200);
    const up = pts.filter((p) => p.z > 0.4).length;
    const down = pts.filter((p) => p.z < -0.4).length;
    const waist = pts.filter((p) => Math.abs(p.z) < 0.15).length;
    expect(up).toBeGreaterThan(40);
    expect(down).toBeGreaterThan(40);
    expect(waist).toBeLessThan(up);
  });

  it("gives 2s a radial node and 2p a node at the origin", () => {
    expect(Math.abs(radialR("2s", 2))).toBeLessThan(1e-12);
    expect(radialR("2pz", 0)).toBe(0);
    expect(radialR("2px", 1)).toBeCloseTo(radialR("2pz", 1), 12);
  });
});

describe("Bell state", () => {
  it("is normalized and correlated", () => {
    const amps = bellPhiPlus();
    expect(stateNorm(amps)).toBeCloseTo(1, 12);
    const p = measurementProbabilities(amps);
    expect(p[0]).toBeCloseTo(0.5, 12);
    expect(p[1]).toBe(0);
    expect(p[2]).toBe(0);
    expect(p[3]).toBeCloseTo(0.5, 12);
  });
});

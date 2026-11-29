import { describe, expect, it } from "vitest";
import { analyticalEnergy, partnerPotentials, solvePartnerWell } from "./oscillator";

describe("supersymmetric oscillator", () => {
  it("builds the partner wells from W = omega x", () => {
    const potentials = partnerPotentials(2, 1);
    expect(potentials.minus).toBeCloseTo(1.5, 10);
    expect(potentials.plus).toBeCloseTo(2.5, 10);
    expect(partnerPotentials(0, 1).minus).toBeCloseTo(-0.5, 10);
  });

  it("matches the textbook spectra", () => {
    expect(analyticalEnergy(0, 1.5, "minus")).toBe(0);
    expect(analyticalEnergy(2, 1.5, "minus")).toBe(3);
    expect(analyticalEnergy(0, 1.5, "plus")).toBe(1.5);
  });

  it("keeps the numerical ground state near zero", () => {
    const result = solvePartnerWell({ omega: 1, halfWidth: 5, points: 36, states: 2 });
    expect(result.minus[0].energy).toBeGreaterThan(-0.08);
    expect(result.minus[0].energy).toBeLessThan(0.08);
    expect(result.plus[0].energy).toBeGreaterThan(0.85);
    expect(result.plus[0].energy).toBeLessThan(1.15);
  });
});

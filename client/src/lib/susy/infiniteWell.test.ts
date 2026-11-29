import { describe, expect, it } from "vitest";
import { analyticalWellEnergy, secondDerivativeExample, solveInfiniteWell } from "./infiniteWell";

describe("infinite well finite difference", () => {
  it("matches the three-point stencil example", () => {
    expect(secondDerivativeExample()).toBeCloseTo(-10, 8);
  });

  it("uses the dimensionless spectrum n squared pi squared", () => {
    expect(analyticalWellEnergy(1)).toBeCloseTo(Math.PI ** 2, 8);
    expect(analyticalWellEnergy(2)).toBeCloseTo(4 * Math.PI ** 2, 8);
  });

  it("keeps the ground state within a few percent", () => {
    const levels = solveInfiniteWell(32);
    expect(levels[0].errorPercent).toBeLessThan(3);
    expect(levels[1].numerical).toBeGreaterThan(levels[0].numerical);
  });
});

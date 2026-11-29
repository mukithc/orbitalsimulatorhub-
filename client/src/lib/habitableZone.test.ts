import { describe, expect, it } from "vitest";
import { habitableZone } from "./habitableZone";

describe("habitable zone", () => {
  it("places Earth inside a Sun-like zone", () => {
    const result = habitableZone(1, 1);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.inner).toBeCloseTo(0.99);
    expect(result.outer).toBeCloseTo(1.7);
    expect(result.inside).toBe(true);
    expect(result.flux).toBeCloseTo(1);
  });

  it("scales boundaries with the square root of luminosity", () => {
    const result = habitableZone(4, 2);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.inner).toBeCloseTo(1.98);
    expect(result.outer).toBeCloseTo(3.4);
    expect(result.inside).toBe(true);
  });

  it("rejects a non-positive distance", () => {
    expect(habitableZone(1, 0).ok).toBe(false);
  });
});

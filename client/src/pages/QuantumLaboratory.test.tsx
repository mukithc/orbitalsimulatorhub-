// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Router } from "wouter";
import staticLocationHook from "wouter/static-location";
import { QuantumLaboratory } from "./QuantumLaboratory";

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = ResizeObserverStub as unknown as typeof ResizeObserver;

afterEach(() => cleanup());

it("switches the orbital and shows the Coulomb energy", () => {
  render(
    <Router hook={staticLocationHook("/simulator/quantum-lab")}>
      <QuantumLaboratory />
    </Router>,
  );
  expect(screen.getByText("-13.600 eV")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "2s" }));
  expect(screen.getByText("-3.400 eV")).toBeTruthy();
  expect(screen.getByRole("img", { name: "Radial probability versus radius" })).toBeTruthy();
  fireEvent.click(screen.getByRole("tab", { name: "Math Lab" }));
  expect(screen.getByText("E_n = -(13.6 eV) Z^2 / n^2")).toBeTruthy();
  expect(screen.queryByRole("img", { name: "Radial probability versus radius" })).toBeNull();
});

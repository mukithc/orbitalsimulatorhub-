import { useMemo, useState } from "react";
import { habitableZone } from "../lib/habitableZone";

export function HabitableZoneCalc() {
  const [luminosity, setLuminosity] = useState(1);
  const [temperature, setTemperature] = useState(5772);
  const [distance, setDistance] = useState(1);
  const [mass, setMass] = useState(1);
  const result = useMemo(() => habitableZone(luminosity, distance), [luminosity, distance]);
  const span = result.ok ? Math.max(result.outer * 1.35, distance * 1.1, 0.1) : 1;

  return (
    <article className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>Habitable zone calculator</h1>
      <p style={{ color: "var(--text-secondary)" }}>
        Classical circumstellar zone only. A planet in the zone is not known to have water, air, or life. Star temperature and planet mass are recorded for context. They do not move the boundaries in this simplified luminosity model.
      </p>
      <label className="block text-sm">Star luminosity (Sun = 1)
        <input className="mt-1 w-full rounded bg-slate-900 p-2" type="number" min={0.01} step={0.01} value={luminosity} onChange={(e) => setLuminosity(Number(e.target.value))} />
      </label>
      <label className="block text-sm">Star temperature (K)
        <input className="mt-1 w-full rounded bg-slate-900 p-2" type="number" min={2000} step={10} value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} />
      </label>
      <label className="block text-sm">Planet distance (AU)
        <input className="mt-1 w-full rounded bg-slate-900 p-2" type="number" min={0.01} step={0.01} value={distance} onChange={(e) => setDistance(Number(e.target.value))} />
      </label>
      <label className="block text-sm">Planet mass (Earth = 1, optional)
        <input className="mt-1 w-full rounded bg-slate-900 p-2" type="number" min={0.01} step={0.1} value={mass} onChange={(e) => setMass(Number(e.target.value))} />
      </label>
      {result.ok && (
        <div className="relative h-10 rounded-full bg-slate-800" aria-hidden="true">
          <div className="absolute top-0 h-10 bg-emerald-700/70" style={{ left: `${(result.inner / span) * 100}%`, width: `${((result.outer - result.inner) / span) * 100}%` }} />
          <div className="absolute top-0 h-10 w-1 bg-white" style={{ left: `${(distance / span) * 100}%` }} />
        </div>
      )}
      <div className="rounded-xl border border-white/10 p-4 text-sm leading-6" style={{ color: "var(--text-secondary)" }}>
        {!result.ok && <p>{result.error}</p>}
        {result.ok && (
          <>
            <p>Inner boundary {result.inner.toFixed(2)} AU. Outer boundary {result.outer.toFixed(2)} AU. The green band is that zone. The white mark is the planet.</p>
            <p>Starlight compared with Earth: {result.flux.toFixed(2)} times Earth's sunlight. Earth at 1 AU around the Sun receives 1.</p>
            <p>{result.inside ? "This distance sits inside the classical zone." : "This distance sits outside the classical zone."} Mass {mass || 0} Earth masses is not used in the boundary.</p>
          </>
        )}
        <p>Star temperature {temperature} K is shown so you can compare with the Sun (5772 K). This model does not adjust the zone for spectral type.</p>
        <p>Source: Kopparapu et al. 2013, scaling sqrt(L). Updated 2026-11-26.</p>
      </div>
    </article>
  );
}

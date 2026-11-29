import katex from "katex";
import "katex/dist/katex.min.css";

function tex(formula: string) {
  return katex.renderToString(formula, { displayMode: true, throwOnError: false, strict: "ignore" });
}

const EQUATIONS = [
  { name: "Two-body acceleration", tex: String.raw`\ddot{\mathbf{r}}=-\mu\frac{\mathbf{r}}{r^{3}}` },
  { name: "Vis-viva", tex: String.raw`v^{2}=\mu\left(\frac{2}{r}-\frac{1}{a}\right)` },
  { name: "Specific energy", tex: String.raw`\varepsilon=\frac{v^{2}}{2}-\frac{\mu}{r}` },
  { name: "Period of a bound orbit", tex: String.raw`T=2\pi\sqrt{\frac{a^{3}}{\mu}}` },
  { name: "Circular speed", tex: String.raw`v_{c}=\sqrt{\frac{\mu}{r}}` },
];

export function OrbitEngineeringNotes() {
  return (
    <section className="mx-auto mt-8 max-w-3xl space-y-6 border-t border-white/10 pt-6 text-sm text-slate-300" aria-labelledby="orbit-notes-title">
      <header>
        <p className="font-mono-tech text-[10px] tracking-[0.16em] text-cyan-300">ENGINEERING REFERENCE</p>
        <h2 id="orbit-notes-title" className="mt-1 text-xl font-semibold text-white">How this orbit simulator works</h2>
        <p className="mt-2">
          The view above integrates an ideal Earth two-body orbit in your browser. These notes are the equations you can reuse. They are an educational model, not a flight-dynamics product.
        </p>
      </header>

      <div>
        <h3 className="text-base font-medium text-white">Core equations</h3>
        <ul className="mt-3 space-y-3">
          {EQUATIONS.map((eq) => (
            <li key={eq.name}>
              <p className="text-xs uppercase tracking-wide text-slate-400">{eq.name}</p>
              <div className="overflow-x-auto text-slate-100" dangerouslySetInnerHTML={{ __html: tex(eq.tex) }} />
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">
          This page uses Earth μ = 398600.4418 km³/s² and Earth radius 6371 km. Semi-major axis is measured from Earth’s center, so a 400 km altitude is a = 6771 km.
        </p>
      </div>

      <div>
        <h3 className="text-base font-medium text-white">Worked example: 400 km circular orbit</h3>
        <p className="mt-2">
          r = 6371 + 400 = 6771 km. Circular speed is √(μ/r) ≈ 7.67 km/s. The period is 2π√(a³/μ) ≈ 92 minutes. Specific energy is negative, so the path stays bound. If you raise speed past escape, √(2μ/r) ≈ 10.85 km/s, the energy becomes non-negative and the path does not close.
        </p>
      </div>

      <div>
        <h3 className="text-base font-medium text-white">Assumptions and limits</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>The central body is a fixed point mass. Drag, J2, third bodies, and solar radiation pressure are omitted.</li>
          <li>A smooth drawn path can still hide step error. Compare energy before trusting a long run.</li>
          <li>Altitude is radius minus 6371 km. Do not enter altitude where the equations ask for distance from Earth’s center.</li>
        </ul>
      </div>
    </section>
  );
}

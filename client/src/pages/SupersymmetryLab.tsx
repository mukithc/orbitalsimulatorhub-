import { useMemo, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import type { Group } from "three";
import katex from "katex";
import "katex/dist/katex.min.css";
import { analyticalEnergy, solvePartnerWell } from "../lib/susy/oscillator";
import { secondDerivativeExample, solveInfiniteWell } from "../lib/susy/infiniteWell";

const SECTIONS = [
  { path: "/research/supersymmetry", label: "Supersymmetry" },
  { path: "/research/particle-physics", label: "Particles" },
  { path: "/research/dark-matter", label: "Dark matter" },
  { path: "/research/quantum-field-theory", label: "Field theory" },
];

const PARTICLES = [
  { id: "electron", name: "Electron", kind: "Observed fermion", spin: "1/2", charge: "−1", mass: "0.511 MeV/c²", partner: "Selectron", partnerSpin: "0", status: "Observed. The selectron is hypothetical." },
  { id: "photon", name: "Photon", kind: "Observed boson", spin: "1", charge: "0", mass: "0", partner: "Photino", partnerSpin: "1/2", status: "Observed. A photino is hypothetical." },
  { id: "up", name: "Up quark", kind: "Observed fermion", spin: "1/2", charge: "+2/3", mass: "about 2.2 MeV/c²", partner: "Up squark", partnerSpin: "0", status: "Observed inside hadrons. The squark is hypothetical." },
  { id: "down", name: "Down quark", kind: "Observed fermion", spin: "1/2", charge: "−1/3", mass: "about 4.7 MeV/c²", partner: "Down squark", partnerSpin: "0", status: "Observed inside hadrons. The squark is hypothetical." },
  { id: "gluon", name: "Gluon", kind: "Observed boson", spin: "1", charge: "0", mass: "0 in QCD", partner: "Gluino", partnerSpin: "1/2", status: "The gluon is part of QCD. The gluino is hypothetical." },
  { id: "higgs", name: "Higgs boson", kind: "Observed boson", spin: "0", charge: "0", mass: "about 125 GeV/c²", partner: "Higgsino", partnerSpin: "1/2", status: "The Higgs boson was established at the LHC. A higgsino is hypothetical." },
  { id: "neutralino", name: "Neutralino", kind: "Hypothetical mixture", spin: "1/2", charge: "0", mass: "model dependent", partner: "Neutral bosons and higgsinos", partnerSpin: "0 or 1", status: "Not discovered. A dark-matter candidate only in some models." },
  { id: "gluino", name: "Gluino", kind: "Hypothetical fermion", spin: "1/2", charge: "0", mass: "not established", partner: "Gluon", partnerSpin: "1", status: "Not discovered. Searches have not established it." },
];

function tex(formula: string) {
  return katex.renderToString(formula, { displayMode: true, throwOnError: false, strict: "ignore" });
}

function PartnerDance({ name, partner }: { name: string; partner: string }) {
  const group = useRef<Group>(null);
  const dust = useMemo(() => {
    const values = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i++) {
      const r = 1.6 + Math.random() * 1.4;
      const a = Math.random() * Math.PI * 2;
      values[i * 3] = Math.cos(a) * r;
      values[i * 3 + 1] = (Math.random() - 0.5) * 1.4;
      values[i * 3 + 2] = Math.sin(a) * r;
    }
    return values;
  }, []);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.45;
  });
  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#67e8f9" size={0.03} transparent opacity={0.7} />
      </points>
      <mesh position={[-0.7, 0, 0]}>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshStandardMaterial color="#22d3ee" emissive="#0891b2" emissiveIntensity={0.6} />
        <Html center position={[0, 0.45, 0]} style={{ pointerEvents: "none", color: "#cffafe", fontSize: 12, whiteSpace: "nowrap" }}>{name}</Html>
      </mesh>
      <mesh position={[0.7, 0, 0]}>
        <icosahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial color="#c084fc" emissive="#7c3aed" emissiveIntensity={0.55} wireframe />
        <Html center position={[0, 0.48, 0]} style={{ pointerEvents: "none", color: "#f3e8ff", fontSize: 12, whiteSpace: "nowrap" }}>{partner}?</Html>
      </mesh>
    </group>
  );
}

export function SupersymmetryLab() {
  const [location] = useLocation();
  const [particleId, setParticleId] = useState("electron");
  const particle = PARTICLES.find((item) => item.id === particleId) ?? PARTICLES[0];
  const section = SECTIONS.some((item) => item.path === location) ? location : "/research/supersymmetry";

  return (
    <article className="mx-auto max-w-4xl space-y-6 text-slate-100">
      <header>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">Space-AGI research · theoretical</p>
        <h1 className="mt-2 text-3xl font-semibold">Supersymmetry research laboratory</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          Pick a particle and watch it orbit a ghost partner. The solid ball is real. The wireframe is a guess physicists wrote down and have not found. Fermions and bosons would swap roles. The spin changes by 1/2. No superpartner has been established at CERN.
        </p>
      </header>
      <nav className="flex flex-wrap gap-2" aria-label="Supersymmetry sections">
        {SECTIONS.map((item) => (
          <Link key={item.path} href={item.path}>
            <a className={`rounded-full px-3 py-1 text-sm ${section === item.path ? "bg-cyan-300 text-slate-950" : "bg-white/10"}`}>{item.label}</a>
          </Link>
        ))}
      </nav>

      {(section === "/research/supersymmetry" || section === "/research/particle-physics") && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Partner dance</h2>
          <p className="text-sm text-slate-300">Try this: name the wireframe before you read the card. Then check the spin. If the solid ball is spin 1/2, the partner in the model is spin 0, and the other way around.</p>
          <div className="flex flex-wrap gap-2">
            {PARTICLES.map((item) => (
              <button key={item.id} type="button" className={`rounded-xl px-3 py-2 text-sm ${item.id === particleId ? "bg-violet-400 text-slate-950" : "bg-white/10"}`} onClick={() => setParticleId(item.id)}>{item.name}</button>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-[220px_minmax(0,1fr)]">
            <div className="h-72 overflow-hidden rounded-2xl bg-black">
              <Canvas camera={{ position: [0, 0.35, 3.1], fov: 50 }} dpr={[1, 1.5]}>
                <color attach="background" args={["#020617"]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[2, 2, 2]} intensity={12} />
                <PartnerDance name={particle.name} partner={particle.partner} />
              </Canvas>
            </div>
            <div className="rounded-2xl border border-white/10 p-4 text-sm">
              <h3 className="text-lg font-semibold">{particle.name}</h3>
              <p>{particle.kind}. Spin {particle.spin}. Charge {particle.charge}. Mass {particle.mass}.</p>
              <p className="mt-2">Partner in a SUSY model: {particle.partner}, spin {particle.partnerSpin}.</p>
              <p className="mt-2 text-slate-300">{particle.status}</p>
              <p className="mt-2 text-xs text-slate-500">The moving pair is a classroom picture. It is not an LHC collision, and the wireframe is not a discovered particle.</p>
            </div>
          </div>
        </section>
      )}

      {section === "/research/supersymmetry" || section === "/research/quantum-field-theory" ? <WellSpectrum /> : null}

      {section === "/research/supersymmetry" ? <OscillatorBench particleName={particle.name} partnerName={particle.partner} /> : null}

      {section === "/research/dark-matter" && (
        <section className="space-y-3 text-sm leading-6 text-slate-300">
          <h2 className="text-xl font-semibold text-white">Neutralino hypothesis</h2>
          <p>Galaxies rotate as if more mass is present than the luminous matter accounts for. That evidence is about gravity. It does not name the particle. One theoretical candidate in some supersymmetric models is the lightest neutralino, if it is stable. That is a separate hypothesis.</p>
          <p>Direct-detection experiments and the LHC set limits. They have not identified a neutralino. This page does not treat it as a discovered particle.</p>
          <p>Sources to read next: the Particle Data Group review of dark matter, and the public ATLAS and CMS supersymmetry search summaries.</p>
        </section>
      )}

      {section === "/research/quantum-field-theory" && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Equations, labeled as models</h2>
          {[
            ["Spin difference", String.raw`\Delta s=\tfrac{1}{2}`],
            ["A schematic supercharge step", String.raw`Q\,|{\rm boson}\rangle \sim |{\rm fermion}\rangle`],
            ["Schematic Lagrangian split", String.raw`\mathcal{L}=\mathcal{L}_{\rm SM}+\mathcal{L}_{\rm soft}`],
          ].map(([name, formula]) => (
            <div key={name}>
              <h3 className="text-sm uppercase tracking-wide text-slate-400">{name}</h3>
              <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: tex(formula) }} />
            </div>
          ))}
          <p className="text-sm text-slate-300">Lie superalgebras and a full supersymmetric Lagrangian are graduate topics. The lines above are reminders, not a derivation and not a fit to collider data. Soft-breaking terms are how many textbook models give superpartners large masses.</p>
        </section>
      )}

      <section className="space-y-2 text-sm leading-6 text-slate-300">
        <h2 className="text-xl font-semibold text-white">CERN searches</h2>
        <p>The Large Hadron Collider collides protons. ATLAS and CMS record the debris and compare it with predicted signals. Supersymmetry searches look for missing energy or heavy partners. No superpartner has been established.</p>
        <p>Read the primary pages, not a number copied onto this site: <a className="text-cyan-300 underline" href="https://atlas.cern/">ATLAS</a>, <a className="text-cyan-300 underline" href="https://cms.cern/">CMS</a>, and <a className="text-cyan-300 underline" href="https://pdg.lbl.gov/">the Particle Data Group</a>.</p>
        <p>Labels used here: the electron, photon, quarks, gluon, and Higgs are experimentally observed. Superpartners are theoretical predictions. The oscillator below is a computational demonstration in one dimension.</p>
      </section>
      <p className="text-sm">
        Ask the existing AstroBot tutor to explain a term. It should keep the same limit: superpartners are hypothetical. <Link href="/astrobot"><a className="text-cyan-300 underline">Open AstroBot</a></Link>
      </p>
    </article>
  );
}

function WellSpectrum() {
  const stencil = secondDerivativeExample();
  const [points, setPoints] = useState(32);
  const [levels, setLevels] = useState<ReturnType<typeof solveInfiniteWell> | null>(null);
  const [error, setError] = useState("");
  function run() {
    try {
      setLevels(solveInfiniteWell(points));
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The grid could not be solved.");
    }
  }
  return (
    <section className="space-y-3 rounded-2xl border border-white/10 p-4">
      <h2 className="text-xl font-semibold">Numerical analysis: infinite well</h2>
      <p className="text-sm text-slate-300">A computer stores the wavefunction on a grid. The second derivative at one interior point uses the two neighbors. With ψ = 0.4, 0.6, 0.7 and Δx = 0.1, the stencil is {stencil.toFixed(0)}. That sample is arithmetic, not a physical wavefunction.</p>
      <p className="font-mono text-sm text-cyan-100">(0.7 − 2×0.6 + 0.4) / 0.1² = {stencil.toFixed(0)}</p>
      <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: tex(String.raw`\frac{d^{2}\psi}{dx^{2}}\approx\frac{\psi_{i+1}-2\psi_{i}+\psi_{i-1}}{\Delta x^{2}}`) }} />
      <p className="text-sm text-slate-300">Inside a well of width 1, with V = 0 and ħ²/(2m) = 1, the matrix is tridiagonal. The diagonal is 2/Δx² and each off-diagonal is −1/Δx². The eigenvalues are the model energies. The exact levels are Eₙ = n²π². These are not measured laboratory energies.</p>
      <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: tex(String.raw`H\boldsymbol{\psi}=E\boldsymbol{\psi},\quad E_{n}=n^{2}\pi^{2}`) }} />
      <label className="block text-sm">Interior points: {points}
        <input className="mt-1 w-full" type="range" min="20" max="48" step="4" value={points} onChange={(event) => setPoints(Number(event.target.value))} />
      </label>
      <button type="button" className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950" onClick={run}>Solve the well</button>
      {error ? <p className="text-sm text-orange-200">{error}</p> : null}
      {levels ? (
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-slate-400"><th>n</th><th>Numerical</th><th>Exact n²π²</th><th>Error</th></tr>
          </thead>
          <tbody>
            {levels.map((level) => (
              <tr key={level.n}>
                <td>{level.n}</td>
                <td>{level.numerical.toFixed(2)}</td>
                <td>{level.exact.toFixed(2)}</td>
                <td>{level.errorPercent.toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
    </section>
  );
}

function OscillatorBench({ particleName, partnerName }: { particleName: string; partnerName: string }) {
  const [omega, setOmega] = useState(1);
  const [result, setResult] = useState<ReturnType<typeof solvePartnerWell> | null>(null);
  const [error, setError] = useState("");
  function run() {
    try {
      setResult(solvePartnerWell({ omega, halfWidth: 5, points: 40, states: 3 }));
      setError("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "The grid could not be solved.");
    }
  }
  const width = 280;
  const height = 90;
  const pathFor = (values: number[]) => {
    const min = Math.min(...values);
    const max = Math.max(...values);
    return values.map((value, index) => {
      const x = (index / (values.length - 1)) * width;
      const y = height - 8 - ((value - min) / (max - min || 1)) * (height - 16);
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
  };
  return (
    <section className="space-y-3 rounded-2xl border border-white/10 p-4">
      <h2 className="text-xl font-semibold">Supersymmetric oscillator</h2>
      <p className="text-sm text-slate-300">Units ℏ = m = 1. W(x) = ωx. This is a one-dimensional textbook model, not a collider result. Exact supersymmetry here leaves one zero-energy state in the minus sector. The Witten index of this toy model is 1. That does not show whether nature breaks supersymmetry.</p>
      <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: tex(String.raw`V_{\pm}(x)=\tfrac12\left[(\omega x)^{2}\pm \omega\right]`) }} />
      <label className="block text-sm">Frequency ω
        <input className="mt-1 w-full" type="range" min="0.5" max="2" step="0.1" value={omega} onChange={(event) => setOmega(Number(event.target.value))} />
      </label>
      <button type="button" className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950" onClick={run}>Run the grid</button>
      {error ? <p className="text-sm text-orange-200">{error}</p> : null}
      {result ? (
        <div className="space-y-2 text-sm">
          <svg role="img" aria-label="Partner potentials" viewBox={`0 0 ${width} ${height}`} className="w-full rounded bg-slate-950">
            <path d={pathFor(result.minusPotential)} fill="none" stroke="#67e8f9" strokeWidth="2" />
            <path d={pathFor(result.plusPotential)} fill="none" stroke="#c4b5fd" strokeWidth="2" />
          </svg>
          <p className="text-xs text-slate-400">Cyan is V₋. Violet is V₊. The horizontal axis runs from −5 to 5 in the model units.</p>
          <ul>
            {result.minus.map((state, index) => (
              <li key={index}>
                n = {index}: numerical E₋ = {state.energy.toFixed(3)}, analytical {analyticalEnergy(index, omega, "minus").toFixed(3)}. Numerical E₊ = {result.plus[index].energy.toFixed(3)}, analytical {analyticalEnergy(index, omega, "plus").toFixed(3)}.
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500">A finite grid shifts the higher levels. The ground state of H₋ should stay near zero.</p>
          <svg role="img" aria-label="Ground state wavefunction and probability density" viewBox={`0 0 ${width} ${height}`} className="w-full rounded bg-slate-950">
            <path d={pathFor(result.minus[0].wave)} fill="none" stroke="#67e8f9" strokeWidth="2" />
            <path d={pathFor(result.minus[0].wave.map((value) => value * value))} fill="none" stroke="#fde68a" strokeWidth="2" />
          </svg>
          <p className="text-xs text-slate-400">Ground state of H₋. Cyan is ψ(x). Gold is |ψ|². Both curves are scaled to fit the panel, so the height is not a probability of 1.</p>
          <Link href={`/astrobot?topic=${encodeURIComponent(`The page has the ${particleName} selected. Its hypothetical SUSY partner is the ${partnerName}. The oscillator uses ω = ${omega} with hbar = m = 1. Explain the partner and remind me that it has not been discovered.`)}`}>
            <a className="inline-block text-cyan-300 underline">Ask AstroBot about this particle and ω</a>
          </Link>
        </div>
      ) : null}
    </section>
  );
}

import { useMemo, useRef, useState } from "react";
import { Link } from "wouter";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import katex from "katex";
import "katex/dist/katex.min.css";
import type { Group } from "three";
import { bellPhiPlus, measurementProbabilities, stateNorm } from "../lib/aqsl/bell";
import {
  ORBITALS,
  hydrogenEnergyEv,
  mostProbableRadiusA0,
  radialNorm,
  radialSeries,
  sampleOrbital,
  type OrbitalId,
} from "../lib/aqsl/hydrogen";

const MODEL =
  "Ideal non-relativistic Coulomb atom. Energy uses the textbook 13.6 eV. Lengths are Bohr radii. Fine structure, finite nuclear mass, and crystal fields are omitted. The cloud is a probability sample, not a solid electron surface.";

function tex(formula: string) {
  return katex.renderToString(formula, { displayMode: true, throwOnError: false, strict: "ignore" });
}

const NOTES = [
  { name: "Stationary Coulomb energy", plain: "E_n = -(13.6 eV) Z^2 / n^2", tex: String.raw`E_{n}=-(13.6\,\mathrm{eV})\,\frac{Z^{2}}{n^{2}}` },
  { name: "Probability density", plain: "rho(r) = |psi(r)|^2", tex: String.raw`\rho(\mathbf{r})=|\psi(\mathbf{r})|^{2}` },
  { name: "Radial probability", plain: "P(r) = r^2 |R_nl(r)|^2", tex: String.raw`P(r)=r^{2}|R_{nl}(r)|^{2}` },
  { name: "1s radial function", plain: "R_10(r) = 2 Z^(3/2) exp(-Z r)", tex: String.raw`R_{10}(r)=2Z^{3/2}e^{-Zr}` },
  { name: "2s radial function", plain: "R_20(r) = (1/sqrt(2)) Z^(3/2) (1 - Z r / 2) exp(-Z r / 2)", tex: String.raw`R_{20}(r)=\frac{1}{\sqrt{2}}Z^{3/2}\left(1-\frac{Zr}{2}\right)e^{-Zr/2}` },
  { name: "2p radial function", plain: "R_21(r) = (1/sqrt(24)) Z^(3/2) (Z r) exp(-Z r / 2)", tex: String.raw`R_{21}(r)=\frac{1}{\sqrt{24}}Z^{3/2}(Zr)\,e^{-Zr/2}` },
  { name: "Qubit and Bell state", plain: "|Phi+> = (|00> + |11>) / sqrt(2)", tex: String.raw`|\Phi^{+}\rangle=\frac{|00\rangle+|11\rangle}{\sqrt{2}}` },
  { name: "Ideal Bell probabilities", plain: "P(00) = P(11) = 1/2, and P(01) = P(10) = 0", tex: String.raw`P(00)=P(11)=\frac{1}{2},\quad P(01)=P(10)=0` },
];

function Cloud({ orbitalId, z }: { orbitalId: OrbitalId; z: number }) {
  const group = useRef<Group>(null);
  const samples = useMemo(() => sampleOrbital(orbitalId, z, 1600, 11), [orbitalId, z]);
  const positions = useMemo(() => {
    const arr = new Float32Array(samples.length * 3);
    samples.forEach((p, i) => {
      const s = 0.22;
      arr[i * 3] = p.x * s;
      arr[i * 3 + 1] = p.z * s;
      arr[i * 3 + 2] = p.y * s;
    });
    return arr;
  }, [samples]);
  const colors = useMemo(() => {
    const arr = new Float32Array(samples.length * 3);
    samples.forEach((p, i) => {
      const up = p.phase > 0;
      arr[i * 3] = up ? 0.35 : 0.85;
      arr[i * 3 + 1] = up ? 0.95 : 0.25;
      arr[i * 3 + 2] = up ? 1 : 0.75;
    });
    return arr;
  }, [samples]);

  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.35;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.045} vertexColors transparent opacity={0.85} depthWrite={false} />
      </points>
      <mesh>
        <sphereGeometry args={[0.08, 24, 24]} />
        <meshStandardMaterial color="#e2e8f0" emissive="#67e8f9" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

export function QuantumLaboratory() {
  const [tab, setTab] = useState<"simulator" | "math">("simulator");
  const [orbitalId, setOrbitalId] = useState<OrbitalId>("1s");
  const [z, setZ] = useState(1);
  const spec = ORBITALS.find((o) => o.id === orbitalId) ?? ORBITALS[0];
  const series = useMemo(() => radialSeries(orbitalId, z), [orbitalId, z]);
  const energy = hydrogenEnergyEv(spec.n, z);
  const norm = useMemo(() => radialNorm(orbitalId, z), [orbitalId, z]);
  const peak = mostProbableRadiusA0(orbitalId, z);
  const bell = bellPhiPlus();
  const probs = measurementProbabilities(bell);
  const maxP = Math.max(...series.map((p) => p.p), 1e-9);
  const d = series
    .map((pt, i) => {
      const x = 16 + (pt.r / 20) * 520;
      const y = 150 - (pt.p / maxP) * 130;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  function exportRecord() {
    const record = {
      experiment: "aqsl-hydrogen-r1",
      model: MODEL,
      orbital: spec.label,
      n: spec.n,
      l: spec.l,
      Z: z,
      energy_eV: energy,
      radial_norm: norm,
      units: { length: "a0", energy: "eV", probability: "1/a0" },
      bell: { state: "Phi+", probabilities: { "00": probs[0], "01": probs[1], "10": probs[2], "11": probs[3] }, norm: stateNorm(bell) },
    };
    const blob = new Blob([JSON.stringify(record, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aqsl-${spec.id}-Z${z}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <article className="mx-auto max-w-6xl space-y-5 text-slate-100">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">Educational model</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Quantum laboratory</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
            A rotating probability cloud for hydrogen-like orbitals. The equations live on the Math Lab tab. This is a classical animation. It is not a quantum computer, and the cloud is not a hard electron boundary.
          </p>
        </div>
        <div role="tablist" aria-label="Quantum laboratory sections" className="flex rounded-full border border-white/10 bg-slate-950/80 p-1">
          <button type="button" role="tab" aria-selected={tab === "simulator"} className={`rounded-full px-4 py-2 text-sm ${tab === "simulator" ? "bg-cyan-400 text-slate-950" : "text-slate-300"}`} onClick={() => setTab("simulator")}>
            Simulator
          </button>
          <button type="button" role="tab" aria-selected={tab === "math"} className={`rounded-full px-4 py-2 text-sm ${tab === "math" ? "bg-cyan-400 text-slate-950" : "text-slate-300"}`} onClick={() => setTab("math")}>
            Math Lab
          </button>
        </div>
      </header>

      {tab === "math" ? (
        <section className="space-y-5" aria-labelledby="quantum-notes">
          <h2 id="quantum-notes" className="text-xl font-semibold">Math Lab</h2>
          <p className="text-sm text-slate-300">{MODEL} Lengths in the radial formulas are in units of the Bohr radius a0.</p>
          <div className="grid gap-3 md:grid-cols-2">
          {NOTES.map((note) => (
            <div key={note.name} className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
              <h3 className="text-[11px] uppercase tracking-[0.16em] text-slate-400">{note.name}</h3>
              <p className="mt-2 font-mono text-sm text-cyan-100">{note.plain}</p>
              <div className="mt-1 overflow-x-auto text-slate-100" dangerouslySetInnerHTML={{ __html: tex(note.tex) }} />
            </div>
          ))}
          </div>
          <div className="rounded-lg border border-slate-700 p-4">
            <h3 className="text-sm uppercase tracking-wide text-slate-400">Worked 1s check</h3>
            <p className="mt-2 text-sm text-slate-300">
              For Z = 1 and n = 1, E = -13.6 eV. The radial probability P(r) = 4 r^2 exp(-2r) peaks at r = 1 a0. Integrating P(r) from 0 to infinity returns 1. The 2p cloud has a node through the nucleus, so the sample count near that plane stays low.
            </p>
          </div>
          <p className="text-sm">
            Two-body orbit checks live in the <Link href="/simulator/euler-lab"><a className="text-cyan-300 underline">Euler Lab</a></Link>. The Earth mission view is the <Link href="/simulator"><a className="text-cyan-300 underline">orbit simulator</a></Link>.
          </p>
        </section>
      ) : null}

      {tab === "simulator" ? <>
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.75fr)]">
        <div className="overflow-hidden rounded-3xl border border-cyan-400/20 bg-slate-950 shadow-[0_0_80px_rgba(34,211,238,0.08)]">
          <div className="flex items-center justify-between px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-slate-400">
            <span>Probability cloud</span>
            <span className="text-cyan-200">{spec.label} · Z {z}</span>
          </div>
          <div className="h-[460px]">
            <Canvas camera={{ position: [2.4, 1.4, 2.8], fov: 45 }} dpr={[1, 1.5]}>
              <color attach="background" args={["#020617"]} />
              <ambientLight intensity={0.6} />
              <pointLight position={[4, 3, 2]} intensity={24} color="#67e8f9" />
              <pointLight position={[-3, -2, -2]} intensity={8} color="#e879f9" />
              <Cloud orbitalId={orbitalId} z={z} />
              <OrbitControls enablePan={false} minDistance={1.6} maxDistance={7} />
            </Canvas>
          </div>
          <p className="border-t border-white/10 px-4 py-2 text-xs text-slate-400">Cyan and magenta mark opposite phase. Drag to orbit the cloud. The nucleus is the bright sphere.</p>
        </div>

        <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-slate-950/60 p-4">
          <h2 className="text-sm uppercase tracking-[0.16em] text-slate-400">Orbital</h2>
          <div className="grid grid-cols-2 gap-2">
            {ORBITALS.map((o) => (
              <button
                key={o.id}
                type="button"
                className={`rounded-xl px-3 py-2 text-sm ${o.id === orbitalId ? "bg-cyan-400 text-slate-950" : "bg-white/5 text-slate-200"}`}
                onClick={() => setOrbitalId(o.id)}
              >
                {o.label}
              </button>
            ))}
          </div>
          <label className="text-sm text-slate-300">
            Nuclear charge Z
            <input
              aria-label="Nuclear charge Z"
              className="mt-1 w-full rounded-xl border border-white/10 bg-slate-900 px-3 py-2"
              type="number"
              min={1}
              max={8}
              value={z}
              onChange={(e) => setZ(Math.min(8, Math.max(1, Math.round(Number(e.target.value) || 1))))}
            />
          </label>
          <p className="text-sm leading-6 text-slate-300">{spec.nodalNote}</p>
          <dl className="grid gap-2 text-sm">
            {[
              ["Energy", `${energy.toFixed(3)} eV`],
              ["Radial norm", norm.toFixed(4)],
              ["Most probable r", peak == null ? "see the plot" : `${peak.toFixed(2)} a0`],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white/5 px-3 py-2">
                <dt className="text-[11px] uppercase tracking-wide text-slate-400">{label}</dt>
                <dd className="font-mono text-base text-white">{value}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="rounded-xl border border-cyan-400/40 px-3 py-2 text-sm text-cyan-100" onClick={exportRecord}>
            Export this run
          </button>
        </div>
      </section>

      <section className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
        <h2 className="text-sm uppercase tracking-[0.16em] text-slate-400">Radial probability, the 2D check</h2>
        <svg role="img" aria-label="Radial probability versus radius" viewBox="0 0 560 180" className="mt-3 w-full rounded-2xl bg-[#020617]">
          <path d={`${d} L536,150 L16,150 Z`} fill="rgba(103,232,249,0.12)" />
          <path d={d} fill="none" stroke="#67e8f9" strokeWidth="2.5" />
          <text x="16" y="170" fill="#94a3b8" fontSize="12">0</text>
          <text x="500" y="170" fill="#94a3b8" fontSize="12">20 a0</text>
          <text x="16" y="16" fill="#94a3b8" fontSize="12">P(r) = r²|R|²</text>
        </svg>
      </section>

      <section className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
        <h2 className="text-sm uppercase tracking-[0.16em] text-slate-400">Bell state</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
          Start from |00⟩, apply H to qubit 0, then CNOT from 0 to 1. Ideal probabilities: 00 and 11 are each 1/2. Norm {stateNorm(bell).toFixed(3)}.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-4">
          {["00", "01", "10", "11"].map((bit, i) => (
            <li key={bit} className="rounded-2xl bg-white/5 p-3">
              <div className="flex items-baseline justify-between font-mono text-sm">
                <span className="text-slate-400">{bit}</span>
                <span>{probs[i].toFixed(2)}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-cyan-300" style={{ width: `${probs[i] * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>
      </> : null}
    </article>
  );
}

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { Group, Mesh } from "three";
import * as THREE from "three";
import { Link } from "wouter";
import { getSolarSystemPlanets, type Planet } from "../../data/planets";

const PLANETS = getSolarSystemPlanets().filter((p) => p.type !== "moon" && p.type !== "dwarf_planet");

function visualOrbit(index: number) {
  return 2.2 + index * 1.45;
}

function visualRadius(planet: Planet) {
  const earth = 6371;
  return Math.min(0.72, Math.max(0.14, (planet.radiusKm / earth) * 0.28));
}

function Starfield() {
  const positions = useMemo(() => {
    const values = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const r = 28 + Math.random() * 30;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      values[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      values[i * 3 + 1] = r * Math.cos(phi) * 0.55;
      values[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return values;
  }, []);
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#dbeafe" size={0.04} sizeAttenuation transparent opacity={0.8} depthWrite={false} />
    </points>
  );
}

function Body({ planet, index, selected, reduced, onPick }: { planet: Planet; index: number; selected: boolean; reduced: boolean; onPick: (slug: string) => void }) {
  const group = useRef<Group>(null);
  const spin = useRef<Mesh>(null);
  const radius = visualRadius(planet);
  const orbit = visualOrbit(index);
  const tilt = planet.slug === "uranus" ? 1.4 : 0.15;
  useFrame(({ clock }) => {
    const t = reduced ? index : clock.elapsedTime * (0.12 + index * 0.01);
    if (group.current) {
      group.current.position.x = Math.cos(t / (index + 2)) * orbit;
      group.current.position.z = Math.sin(t / (index + 2)) * orbit;
    }
    if (spin.current && !reduced) spin.current.rotation.y += planet.slug === "venus" ? -0.004 : 0.01;
  });
  return (
    <group ref={group}>
      <mesh ref={spin} rotation={[tilt, 0, 0]} onClick={(e) => { e.stopPropagation(); onPick(planet.slug); }}>
        <sphereGeometry args={[radius, 48, 32]} />
        <meshStandardMaterial color={planet.color} roughness={planet.type === "terrestrial" ? 0.85 : 0.45} metalness={0.05} emissive={selected ? planet.color : "#000"} emissiveIntensity={selected ? 0.25 : 0} />
      </mesh>
      {(planet.slug === "earth" || planet.slug === "venus" || planet.type !== "terrestrial") && (
        <mesh scale={1.08}>
          <sphereGeometry args={[radius, 32, 24]} />
          <meshBasicMaterial color={planet.slug === "venus" ? "#e6c36a" : planet.color} transparent opacity={0.16} depthWrite={false} />
        </mesh>
      )}
      {(planet.slug === "saturn" || planet.slug === "uranus") && (
        <mesh rotation={[1.2, 0, 0]}>
          <ringGeometry args={[radius * 1.4, radius * 2.3, 64]} />
          <meshBasicMaterial color={planet.slug === "saturn" ? "#e6d3a3" : "#b7e4ea"} side={THREE.DoubleSide} transparent opacity={0.75} />
        </mesh>
      )}
    </group>
  );
}

function Rig({ focus, locked }: { focus: THREE.Vector3 | null; locked: boolean }) {
  const { camera } = useThree();
  const home = useMemo(() => new THREE.Vector3(0, 8, 16), []);
  useFrame(() => {
    if (!locked) return;
    camera.position.lerp(focus ?? home, 0.06);
    camera.lookAt(0, 0, 0);
  });
  return <OrbitControls enabled={!locked} enablePan={false} minDistance={4} maxDistance={28} />;
}

export function SolarSystemExplorer() {
  const [slug, setSlug] = useState<string | null>(null);
  const [compare, setCompare] = useState<string>("mars");
  const [reduced, setReduced] = useState(false);
  const [webgl, setWebgl] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    try {
      const canvas = document.createElement("canvas");
      if (!canvas.getContext("webgl") && !canvas.getContext("experimental-webgl")) setWebgl(false);
    } catch { setWebgl(false); }
    return () => media.removeEventListener("change", apply);
  }, []);
  const selected = PLANETS.find((p) => p.slug === slug) ?? null;
  const other = PLANETS.find((p) => p.slug === compare) ?? PLANETS[3];
  const index = Math.max(0, PLANETS.findIndex((p) => p.slug === slug));
  const focus = selected ? new THREE.Vector3(0, 2.2, visualOrbit(index) + 3.2) : null;

  function step(dir: number) {
    const next = (index + dir + PLANETS.length) % PLANETS.length;
    setSlug(PLANETS[next].slug);
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-cyan-400/20 bg-black text-slate-100">
      <div className="flex flex-wrap items-end justify-between gap-4 px-5 py-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">Planetary explorer</p>
          <h2 className="mt-1 text-3xl font-semibold text-white">Explore the Solar System</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">Journey through eight planets. Sizes and orbit spacing are compressed so they fit on screen. The numbers in the panel are the catalog values.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950" onClick={() => setSlug("earth")}>Begin Exploration</button>
          <button type="button" className="rounded-full border border-white/20 px-4 py-2 text-sm" onClick={() => setSlug(null)}>Explore Solar System</button>
        </div>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="h-[520px]">
          {webgl ? (
            <Canvas camera={{ position: [0, 8, 16], fov: 45 }} dpr={[1, 1.5]} fallback={<p className="p-6 text-sm">WebGL is unavailable. Use the planet list below.</p>}>
              <color attach="background" args={["#02040a"]} />
              <ambientLight intensity={0.35} />
              <pointLight position={[0, 0, 0]} intensity={80} color="#fff4d6" />
              <Starfield />
              <mesh>
                <sphereGeometry args={[0.7, 32, 32]} />
                <meshBasicMaterial color="#fde68a" />
              </mesh>
              {PLANETS.map((planet, i) => (
                <group key={planet.slug}>
                  <mesh rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[visualOrbit(i) - 0.01, visualOrbit(i) + 0.01, 96]} />
                    <meshBasicMaterial color="#334155" side={THREE.DoubleSide} />
                  </mesh>
                  <Body planet={planet} index={i} selected={planet.slug === slug} reduced={reduced} onPick={setSlug} />
                </group>
              ))}
              <Rig focus={focus} locked={slug !== null} />
            </Canvas>
          ) : <p className="p-6 text-sm">WebGL is unavailable. Use the planet list below.</p>}
        </div>
        <aside className="border-t border-white/10 bg-slate-950/80 p-4 lg:border-l lg:border-t-0">
          <div className="flex flex-wrap gap-1">
            {PLANETS.map((p) => (
              <button key={p.slug} type="button" className={`rounded-full px-2 py-1 text-xs ${p.slug === slug ? "bg-cyan-300 text-slate-950" : "bg-white/10"}`} onClick={() => setSlug(p.slug)}>{p.name}</button>
            ))}
          </div>
          <div className="mt-3 flex gap-2 text-xs">
            <button type="button" className="rounded bg-white/10 px-2 py-1" onClick={() => step(-1)}>Previous</button>
            <button type="button" className="rounded bg-white/10 px-2 py-1" onClick={() => step(1)}>Next</button>
            <button type="button" className="rounded bg-white/10 px-2 py-1" onClick={() => setSlug(null)}>Reset</button>
          </div>
          {selected ? (
            <div className="mt-4 space-y-1 text-sm">
              <h3 className="text-xl font-semibold">{selected.name}</h3>
              <p className="text-slate-400">{selected.type.replace("_", " ")}</p>
              <p>Mean radius: {selected.radiusKm.toLocaleString()} km</p>
              <p>Mass: {selected.massKg} kg</p>
              <p>Surface gravity: {selected.gravityMps2} m/s²</p>
              <p>Mean distance from the Sun: {(selected.distanceFromSunKm / 1e6).toFixed(1)} million km</p>
              <p>Orbital period: {selected.orbitalPeriodDays} days</p>
              <p>Rotation: {selected.rotationPeriodHours} hours</p>
              <p>Average temperature: {selected.avgTemperatureC} °C</p>
              <p>Atmosphere: {selected.atmosphere}</p>
              <p>Known moons: {selected.moons}</p>
              <p className="pt-2 text-slate-300">{selected.funFacts[0]}</p>
              <Link href={`/planets/${selected.slug}`}><a className="mt-2 inline-block text-cyan-300 underline">Open the full planet page</a></Link>
              <label className="mt-4 block text-xs text-slate-400">Compare with
                <select className="mt-1 w-full rounded bg-slate-900 p-2 text-sm text-white" value={compare} onChange={(e) => setCompare(e.target.value)}>
                  {PLANETS.filter((p) => p.slug !== selected.slug).map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
                </select>
              </label>
              <p className="text-xs text-slate-300">Radius {selected.radiusKm.toLocaleString()} km vs {other.radiusKm.toLocaleString()} km. Gravity {selected.gravityMps2} vs {other.gravityMps2} m/s².</p>
            </div>
          ) : <p className="mt-4 text-sm text-slate-400">Select a planet. The camera moves toward its orbit. Distances in the panel stay in real units.</p>}
        </aside>
      </div>
    </section>
  );
}

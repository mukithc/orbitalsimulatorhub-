import { useEffect, useRef, useState } from "react";

type Kind = "flare" | "cme" | "particles";
type Level = "low" | "moderate" | "high" | "extreme";

const LEVELS: Record<Level, number> = { low: 0.35, moderate: 0.6, high: 0.85, extreme: 1 };

export function SolarStormSim() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [kind, setKind] = useState<Kind>("cme");
  const [level, setLevel] = useState<Level>("moderate");
  const [speed, setSpeed] = useState(800);
  const [playing, setPlaying] = useState(true);
  const progress = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let raf = 0;
    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      if (playing) progress.current = (progress.current + speed / 40000) % 1;
      const t = progress.current;
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.arc(90, height / 2, 36, 0, Math.PI * 2);
      ctx.fill();
      const earthX = width - 110;
      const earthY = height / 2;
      ctx.strokeStyle = "rgba(125, 211, 252, 0.8)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.ellipse(earthX, earthY, 28 + i * 10, 46 + i * 6, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(earthX, earthY, 22, 0, Math.PI * 2);
      ctx.fill();
      const strength = LEVELS[level];
      const count = kind === "flare" ? 8 : 24;
      for (let i = 0; i < count; i++) {
        const u = (t + i / count) % 1;
        const x = 120 + u * (earthX - 160);
        const y = earthY + Math.sin(i + frame / 20) * 18 * strength;
        ctx.fillStyle = kind === "particles" ? "#f472b6" : "rgba(251, 191, 36, 0.9)";
        ctx.fillRect(x, y, kind === "cme" ? 10 : 4, kind === "cme" ? 6 : 4);
      }
      frame += 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [kind, level, speed, playing]);

  const note = kind === "flare"
    ? "A flare is light and X-rays. It reaches Earth in about eight minutes. This drawing is not to scale."
    : kind === "particles"
      ? "Energetic particles can upset satellite electronics. The dots are a teaching picture, not a particle count."
      : "A CME is a magnetized cloud. Arrival time depends on speed. The magnetic direction, which decides storm strength, is not shown because it is measured late.";

  return (
    <article className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-3xl font-semibold" style={{ color: "var(--text-primary)" }}>Solar storm model</h1>
      <p style={{ color: "var(--text-secondary)" }}>Educational sketch of the Sun, a disturbance, and Earth's magnetic field. Not a NOAA forecast and not to scale.</p>
      <canvas ref={canvasRef} width={720} height={320} className="w-full rounded-xl border border-white/10 bg-slate-950" aria-label="Sun on the left, Earth and field lines on the right" />
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setPlaying((v) => !v)} className="rounded-full bg-cyan-300 px-3 py-1 text-sm font-semibold text-slate-950">{playing ? "Pause" : "Play"}</button>
        <button type="button" onClick={() => { progress.current = 0; }} className="rounded-full border border-white/20 px-3 py-1 text-sm">Reset</button>
      </div>
      <label className="block text-sm">Event
        <select className="ml-2 rounded bg-slate-900 p-1" value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
          <option value="flare">Solar flare</option>
          <option value="cme">Coronal mass ejection</option>
          <option value="particles">Solar energetic particles</option>
        </select>
      </label>
      <label className="block text-sm">Intensity
        <select className="ml-2 rounded bg-slate-900 p-1" value={level} onChange={(e) => setLevel(e.target.value as Level)}>
          <option value="low">Low</option>
          <option value="moderate">Moderate</option>
          <option value="high">High</option>
          <option value="extreme">Extreme</option>
        </select>
      </label>
      <label className="block text-sm">CME speed {speed} km/s
        <input className="ml-2 align-middle" type="range" min={300} max={3000} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
      </label>
      <p style={{ color: "var(--text-secondary)" }}>{note} A rough travel time at this speed over 1 AU is about {Math.round(1.5e8 / speed / 3600)} hours. Effects people study include aurora, radio fade, satellite drag, and currents in long power lines.</p>
    </article>
  );
}

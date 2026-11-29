import katex from "katex";
import "katex/dist/katex.min.css";

function tex(formula: string) {
  return katex.renderToString(formula, { displayMode: true, throwOnError: false, strict: "ignore" });
}

const NOTES = {
  swarm: {
    title: "How the swarm demo works",
    model: "The browser demo draws circular two-body paths. The gold pair uses a scripted offset. That offset is not an optimized burn, and the threat index is not a collision probability.",
    equations: [
      { name: "Circular angular rate", formula: String.raw`n=\sqrt{\mu/r^{3}}` },
      { name: "Pair separation", formula: String.raw`d=|\mathbf{r}_1-\mathbf{r}_2|` },
    ],
  },
  robot: {
    title: "How the robot lab works",
    model: "The scene shows a chosen robot, place, sensors, and task. The progress bar is a classroom sequence. It does not train a network or command a vehicle.",
    equations: [
      { name: "Sensor fusion idea", formula: String.raw`\hat{x}=f(z_1,z_2,\ldots,z_n)` },
      { name: "Task progress", formula: String.raw`p_{k+1}=p_k+\Delta p` },
    ],
  },
  craft: {
    title: "How spacecraft ops works",
    model: "Faults, a light-time delay, and a repair sequence are shown on one vehicle. The delay is distance divided by the speed of light. The repair steps are a storyboard, not a flight procedure.",
    equations: [
      { name: "One-way light time", formula: String.raw`t=d/c` },
      { name: "System health", formula: String.raw`h=\mathrm{clamp}(h_0-\mathrm{faults},0,1)` },
    ],
  },
  euler: {
    title: "How the Euler lab steps an orbit",
    model: "Each method starts from the same circular state and the same gravity. Explicit Euler uses the old velocity for the position step. Semi-implicit Euler uses the updated velocity. RK4 samples the derivative four times.",
    equations: [
      { name: "Explicit Euler", formula: String.raw`\mathbf{r}_{n+1}=\mathbf{r}_n+\mathbf{v}_n\Delta t` },
      { name: "Gravity", formula: String.raw`\mathbf{a}=-\mu\mathbf{r}/r^{3}` },
    ],
  },
  qsagi: {
    title: "How the curvature sandbox works",
    model: "The lens shows an educational path near a simplified mass. The safety shield and quantum-assist labels are classroom controls. They are not a numerical-relativity code and they are not a flight plan.",
    equations: [
      { name: "Schwarzschild radius", formula: String.raw`r_s=2GM/c^{2}` },
      { name: "Impact idea", formula: String.raw`b=L/(cE)` },
    ],
  },
} as const;

export function SimulatorNotes({ id }: { id: keyof typeof NOTES }) {
  const note = NOTES[id];
  return (
    <section className="mx-auto mt-8 max-w-3xl space-y-4 border-t border-white/10 px-3 pt-6 text-sm text-slate-300" aria-label={note.title}>
      <h2 className="text-xl font-semibold text-white">{note.title}</h2>
      <p>{note.model}</p>
      {note.equations.map((eq) => (
        <div key={eq.name}>
          <p className="text-xs uppercase tracking-wide text-slate-400">{eq.name}</p>
          <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: tex(eq.formula) }} />
        </div>
      ))}
    </section>
  );
}

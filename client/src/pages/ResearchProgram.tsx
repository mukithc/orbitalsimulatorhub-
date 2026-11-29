import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";

type Division = {
  path: string;
  title: string;
  objective: string;
  live: string;
  pending: string;
  math?: string;
};

const DIVISIONS: Division[] = [
  {
    path: "/research/quantum-computing",
    title: "01. Quantum computing for space",
    objective: "Name the algorithms a later lab would compare with classical solvers: QAOA, VQE, QPE, VQC, QAE, HHL, walks, annealing, and hybrid loops.",
    live: "The existing classroom quantum lab is at /simulator/quantum-lab. It is not a Qiskit service.",
    pending: "Experiments Q01–Q12 are listed as future work. This site does not run Qiskit or PennyLane.",
  },
  {
    path: "/research/advanced-space-materials",
    title: "02. Advanced space materials",
    objective: "Keep a reading list for boron arsenide, gallium oxide, SiC, GaN, AlN, silicon, alloys, and shielding.",
    live: "Notes only. Cubic boron arsenide is a research candidate, not a proven silicon replacement. β-Ga2O3 and γ-Ga2O3 defect studies stay with the cited papers.",
    pending: "S01–S08 and R01–R06 need a materials code base. None is installed here.",
  },
  {
    path: "/research/space-agi",
    title: "03. Space AGI",
    objective: "Describe supervisor and specialist agents as a research direction.",
    live: "Working pages: /research/space-agi-lab and /astrobot. AstroBot on the public site uses the local tutor.",
    pending: "Agents do not fly a spacecraft and do not share one memory database.",
  },
  {
    path: "/research/advanced-physics",
    title: "04. Advanced physics and orbital mechanics",
    objective: "Two-body motion, elements, Hohmann, perturbations, and the names of later control methods.",
    live: "Full lesson at /learn/orbital-mechanics. Orbit Bench integrates the two-body problem.",
    pending: "N-body, Lambert, LQR, and MPC are not running on these pages. PMP notes are at /research/pmp-nmpc-autonomous-control.",
    math: "r double-dot = −μ r / |r|³",
  },
  {
    path: "/research/space-robotics",
    title: "05. Space robotics",
    objective: "Rovers, arms, and task allocation as classroom topics.",
    live: "Notes at /research/autonomous-space-robots and the scripted robot view at /simulator/ai-astronaut-robot.",
    pending: "ROS 2, Gazebo, and MuJoCo are not in this repository.",
  },
  {
    path: "/research/space-science",
    title: "06. Space science",
    objective: "Point readers to planets, exoplanets, and the solar-storm classroom model.",
    live: "/planets, /exoplanets, and /simulators/solar-storm.",
    pending: "No new live space-weather forecast was added.",
  },
  {
    path: "/research/space-propulsion",
    title: "07. Space propulsion and energy",
    objective: "State the ideal rocket equation and the kinds of thrusters missions use.",
    live: "The calculator below evaluates Δv = ve ln(m0/mf) from numbers you type.",
    pending: "Ion, Hall, and nuclear thermal pages are descriptions, not engine tests.",
    math: "Δv = ve ln(m0/mf)",
  },
  {
    path: "/research/mission-engineering",
    title: "08. Mission engineering",
    objective: "Departure, cruise, approach, entry, landing, and surface operations as a checklist.",
    live: "Mars InSight dates and instrument notes are on the Mars page linked below.",
    pending: "No entry, heating, or landing simulation is claimed.",
  },
];

const EXTRA = [
  { path: "/research/mission-engineering/mars-mission", title: "Mars InSight notes" },
  { path: "/research/autonomous-navigation", title: "Navigation and Roadster notes" },
  { path: "/research/space-batteries", title: "Solid-state battery notes" },
  { path: "/research/astrobot", title: "AstroBot research desk" },
  { path: "/research/projects", title: "Project log" },
  { path: "/admin/ai-studio", title: "Admin draft desk" },
];

function RocketCheck() {
  const [ve, setVe] = useState("3000");
  const [m0, setM0] = useState("1000");
  const [mf, setMf] = useState("400");
  const Ve = Number(ve);
  const M0 = Number(m0);
  const Mf = Number(mf);
  const ok = Number.isFinite(Ve) && Number.isFinite(M0) && Number.isFinite(Mf) && Ve > 0 && M0 > Mf && Mf > 0;
  const dv = ok ? Ve * Math.log(M0 / Mf) : null;
  return (
    <form className="om-quiz" onSubmit={(event) => event.preventDefault()}>
      <h3>Ideal rocket equation</h3>
      <p>Exhaust speed ve in m/s, initial mass m0, final mass mf. Masses must use the same unit.</p>
      <label>ve <input value={ve} onChange={(e) => setVe(e.target.value)} inputMode="decimal" /></label>
      <label>m0 <input value={m0} onChange={(e) => setM0(e.target.value)} inputMode="decimal" /></label>
      <label>mf <input value={mf} onChange={(e) => setMf(e.target.value)} inputMode="decimal" /></label>
      <p>{dv === null ? "Enter ve > 0 and m0 > mf > 0." : `Δv = ${dv.toFixed(1)} m/s. Ideal equation, no gravity or drag.`}</p>
    </form>
  );
}

export function ResearchProgram() {
  const [location] = useLocation();
  const division = DIVISIONS.find((item) => item.path === location);

  if (location === "/research/mission-engineering/mars-mission") {
    return (
      <article className="om-course">
        <h1>Mars InSight, historical notes</h1>
        <p>Launch 5 May 2018. Landing 26 November 2018. SEIS listened for marsquakes. HP3 did not reach its planned depth. RISE was the radio-science experiment. These are mission facts, not a reconstructed entry simulation.</p>
        <p>A later simulator would have to separate those records from a simplified model such as two-body cruise and a drag estimate FD = ½ ρ v² CD A. That simulator is not on this page.</p>
        <p><Link href="/research/mission-engineering">Mission engineering</Link></p>
      </article>
    );
  }

  if (location === "/research/autonomous-navigation") {
    return (
      <article className="om-course">
        <h1>Autonomous navigation notes</h1>
        <p>A state vector used in textbooks is x = [rx, ry, rz, vx, vy, vz]. Filters such as EKF, UKF, and a particle filter estimate that state. This page does not run those filters.</p>
        <p>The February 2018 Falcon Heavy flight sent a Tesla Roadster onto a heliocentric orbit. Positions for that object belong to JPL Horizons (https://ssd.jpl.nasa.gov/horizons/). This site does not show live Roadster telemetry and does not treat the car as an autonomous spacecraft.</p>
        <p><Link href="/research/program">All divisions</Link></p>
      </article>
    );
  }

  if (location === "/research/space-batteries") {
    return (
      <article className="om-course">
        <h1>Solid-state battery notes</h1>
        <p>Reading topics: LGPS, LLZO, Li6PS5Cl, LiFePO4, LiCoO2, silicon anodes, and lithium metal. A migration barrier in a simple picture is Ea = Esaddle − Einitial. A bookkeeping energy step is E(t+1) = E(t) + Egeneration − Econsumption. No conductivity or barrier was computed on this site.</p>
        <p>MIT’s “A New Way to Find Better Battery Materials” stays a reference, not a result reproduced here.</p>
        <p><Link href="/research/program">All divisions</Link></p>
      </article>
    );
  }

  if (location === "/research/astrobot") {
    return (
      <article className="om-course">
        <h1>AstroBot research desk</h1>
        <p>The public tutor is <Link href="/astrobot">AstroBot</Link>. Orbit numbers stay on the local engine. A Grok reply needs a server key. Production does not currently expose that function.</p>
        <p><Link href="/admin/ai-studio">Admin draft desk</Link></p>
      </article>
    );
  }

  if (location === "/research/projects") {
    return (
      <article className="om-course">
        <h1>Research project log</h1>
        <p>Independent notes on this site are not peer-reviewed papers. Publishing a hypothesis, dataset, and code run needs a later authenticated workspace. Until then, use the pages that already exist and label models as models.</p>
        <p><Link href="/research">Research index</Link></p>
      </article>
    );
  }

  if (location.startsWith("/admin/")) {
    return <AdminDraft />;
  }

  if (!division && location !== "/research/program") {
    return null;
  }

  return (
    <article className="om-course">
      <h1>{division ? division.title : "Research program"}</h1>
      {division ? (
        <section>
          <p><strong>Objective.</strong> {division.objective}</p>
          {division.math ? <p><strong>Equation named here.</strong> {division.math}</p> : null}
          <p><strong>On the site.</strong> {division.live}</p>
          <p><strong>Not running yet.</strong> {division.pending}</p>
          {division.path === "/research/space-propulsion" ? <RocketCheck /> : null}
          {division.path === "/research/mission-engineering" ? (
            <p><Link href="/research/mission-engineering/mars-mission">InSight historical notes</Link></p>
          ) : null}
          <p><Link href="/research/program">All divisions</Link></p>
        </section>
      ) : (
        <section>
          <p>These eight divisions are the research map. A row is a page of record, not a claim that every experiment runs.</p>
          <table>
            <thead><tr><th>Division</th><th>Status</th></tr></thead>
            <tbody>
              {DIVISIONS.map((item) => (
                <tr key={item.path}>
                  <td><Link href={item.path}>{item.title}</Link></td>
                  <td>Page live. Heavy codes not installed.</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h2>Flagship notes</h2>
          <ul>
            {EXTRA.map((item) => (
              <li key={item.path}><Link href={item.path}>{item.title}</Link></li>
            ))}
          </ul>
          <p>References to keep: NASA APIs, JPL Horizons, the Planetary Data System, InSight, the Materials Project, NIST, the MIT battery note, and the Nature Communications radiation-tolerant semiconductor paper. Dates and units stay with those sources.</p>
        </section>
      )}
    </article>
  );
}

function AdminDraft() {
  const [location] = useLocation();
  const [text, setText] = useState("");
  useEffect(() => {
    setText(localStorage.getItem("osh-admin-draft") ?? "");
  }, []);
  const title = location === "/admin/ai-image-studio"
    ? "Image studio"
    : location === "/admin/ai-content-manager"
      ? "Content manager"
      : "AI studio";
  return (
    <article className="om-course">
      <h1>{title}</h1>
      <p>This desk stores a draft in this browser only. It does not call Grok, generate an image, upload a file, or change a public page. Approval and rollback need a server that is not deployed.</p>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={8} style={{ width: "100%" }} />
      <p>
        <button type="button" onClick={() => localStorage.setItem("osh-admin-draft", text)}>Save draft on this browser</button>
      </p>
      <p>
        <Link href="/admin/ai-studio">Studio</Link>
        {" · "}
        <Link href="/admin/ai-image-studio">Images</Link>
        {" · "}
        <Link href="/admin/ai-content-manager">Content</Link>
      </p>
    </article>
  );
}

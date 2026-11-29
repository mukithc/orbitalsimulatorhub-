import { useMemo, useState } from "react";
import { Link } from "wouter";
import "./advanced-space-topics.css";

const EXISTING: Record<string, string> = {
  "orbital-mechanics-astrodynamics": "/learn/orbital-mechanics#advanced",
  "optimal-control-trajectory-optimization": "/research/pmp-nmpc-autonomous-control",
  "space-robotics-autonomous-manipulation": "/research/autonomous-space-robots",
  "multi-agent-space-mission-planning": "/simulator/swarm",
  "quantum-sensing-navigation": "/simulator/quantum-lab",
  "space-agi-autonomous-scientific-intelligence": "/research/space-agi-lab",
};

type Topic = {
  slug: string; title: string; domain: string; level: "Advanced" | "Research";
  summary: string; concepts: string[]; project: string;
};

const topics: Topic[] = [
  {slug:"orbital-mechanics-astrodynamics",title:"Advanced Orbital Mechanics & Astrodynamics",domain:"Mission Dynamics",level:"Advanced",summary:"Move beyond two-body Keplerian motion into multi-body dynamics, perturbations, orbit determination, and trajectory design.",concepts:["Two-body and N-body dynamics","J2 and atmospheric drag perturbations","Hohmann and bi-elliptic transfers","Lambert's problem","CR3BP and Lagrange points"],project:"Build a numerical propagator comparing two-body and J2-perturbed orbits."},
  {slug:"optimal-control-trajectory-optimization",title:"Optimal Control & Trajectory Optimization",domain:"Guidance & Control",level:"Research",summary:"Optimize spacecraft trajectories and control inputs under fuel, time, thrust, and mission constraints.",concepts:["Pontryagin's Maximum Principle","Hamiltonian and costates","Direct collocation","LQR and MPC","Low-thrust trajectory optimization"],project:"Compare fuel-minimizing and time-minimizing transfers under bounded thrust."},
  {slug:"spacecraft-guidance-navigation-control",title:"Spacecraft Guidance, Navigation & Control",domain:"Guidance & Control",level:"Advanced",summary:"Connect mission guidance, state estimation, attitude representation, actuator dynamics, and closed-loop control.",concepts:["Six-degree-of-freedom dynamics","Quaternion attitude kinematics","Reaction wheels and thrusters","EKF and UKF state estimation","Fault detection and safe mode"],project:"Create an attitude-control simulation with reaction-wheel dynamics and quaternion control."},
  {slug:"spacecraft-navigation-sensor-fusion",title:"Autonomous Navigation & Sensor Fusion",domain:"Autonomy & AI",level:"Research",summary:"Estimate position, velocity, and orientation when measurements are noisy, delayed, or intermittent.",concepts:["Inertial navigation","Star trackers and optical navigation","Kalman filtering","Landmark-based navigation","Uncertainty propagation"],project:"Fuse simulated IMU and optical measurements with an EKF and visualize estimation error."},
  {slug:"spacecraft-propulsion-systems",title:"Advanced Space Propulsion Systems",domain:"Spacecraft Systems",level:"Advanced",summary:"Compare propulsion architectures by thrust, specific impulse, power, propellant, mission duration, and constraints.",concepts:["Rocket equation and staging","Electric propulsion","Hall and ion thrusters","Nuclear thermal concepts","Propellant and power budgets"],project:"Build a mission trade study comparing chemical and electric propulsion."},
  {slug:"space-robotics-autonomous-manipulation",title:"Space Robotics & Autonomous Manipulation",domain:"Robotics",level:"Research",summary:"Explore robotic operations in microgravity, including kinematics, contact dynamics, grasp planning, and servicing.",concepts:["Robot kinematics and dynamics","Motion and grasp planning","Contact-rich manipulation","ROS 2 and simulation","On-orbit servicing"],project:"Simulate a robotic arm capturing a slowly tumbling target."},
  {slug:"multi-agent-space-mission-planning",title:"Multi-Agent Mission Planning & Swarm Intelligence",domain:"Autonomy & AI",level:"Research",summary:"Coordinate spacecraft and robot teams that allocate tasks, share information, and adapt to mission changes.",concepts:["Decentralized planning","Consensus and formation control","Task allocation","Multi-agent reinforcement learning","Communication constraints"],project:"Coordinate a satellite swarm to observe targets under fuel and communication limits."},
  {slug:"spacecraft-digital-twins",title:"Spacecraft Digital Twins & High-Fidelity Simulation",domain:"Simulation Engineering",level:"Advanced",summary:"Connect spacecraft dynamics, hardware behavior, telemetry, and software-in-the-loop testing.",concepts:["Model fidelity and validation","Hardware-in-the-loop","Software-in-the-loop","Telemetry and observability","Monte Carlo analysis"],project:"Create a digital twin that compares simulated subsystem telemetry with a reference mission."},
  {slug:"space-systems-engineering-reliability",title:"Space Systems Engineering, Reliability & Mission Assurance",domain:"Spacecraft Systems",level:"Advanced",summary:"Engineer missions through requirements, interfaces, risk analysis, verification, and fault-tolerant operations.",concepts:["Requirements traceability","FMEA and fault trees","Redundancy and graceful degradation","Verification and validation","Interface control"],project:"Produce a hazard analysis and verification matrix for a small spacecraft."},
  {slug:"space-debris-traffic-management",title:"Orbital Debris, Conjunction Analysis & Space Traffic Management",domain:"Mission Dynamics",level:"Advanced",summary:"Study orbital population risk, close-approach screening, uncertainty, collision probability, and maneuver decisions.",concepts:["Conjunction geometry","Covariance propagation","Collision probability","Avoidance maneuver trade-offs","End-of-life disposal"],project:"Generate synthetic conjunction events and rank them using a documented risk metric."},
  {slug:"quantum-sensing-navigation",title:"Quantum Sensing & Next-Generation Space Navigation",domain:"Frontier Research",level:"Research",summary:"Examine how atom interferometry, precision timing, and quantum sensors could contribute to navigation and measurement.",concepts:["Atom interferometry","Quantum inertial sensing","Precision clocks","Noise and decoherence","Technology readiness"],project:"Model sensor noise and compare a hypothetical quantum inertial sensor with a classical reference."},
  {slug:"space-agi-autonomous-scientific-intelligence",title:"Space-AGI: Autonomous Scientific Intelligence",domain:"Frontier Research",level:"Research",summary:"Explore AI that reasons about mission goals, uses validated tools, runs simulations, and explains evidence.",concepts:["Scientific agents and tool orchestration","Physics-informed reasoning","Planning under uncertainty","Simulation-based verification","Human oversight and safety"],project:"Prototype a mission-analysis agent that proposes a maneuver, calls a validated propagator, and reports uncertainty."}
];

const domains = ["All", ...Array.from(new Set(topics.map(t => t.domain)))];

export function AdvancedSpaceTopics() {
  const [domain, setDomain] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => topics.filter(t => {
    const domainMatch = domain === "All" || t.domain === domain;
    const text = `${t.title} ${t.summary} ${t.concepts.join(" ")} ${t.project}`.toLowerCase();
    return domainMatch && text.includes(query.trim().toLowerCase());
  }), [domain, query]);

  return <div className="ast-page">
    <header className="ast-hero">
      <div className="ast-grid-bg" aria-hidden="true" />
      <div className="ast-hero-inner">
        <span className="ast-eyebrow">ORBITALSIMULATORHUB · ADVANCED RESEARCH</span>
        <h1>Advanced Space Science & Engineering</h1>
        <p className="ast-lede">Go beyond introductory astronomy. Study the mathematics, algorithms, control systems, robotics, and autonomous intelligence behind future missions.</p>
        <div className="ast-tags"><span>ASTRODYNAMICS</span><span>OPTIMAL CONTROL</span><span>SPACE ROBOTICS</span><span>SPACE-AGI</span></div>
        <a className="ast-primary" href="#research-topics">Explore research topics ↓</a>
      </div>
      <div className="ast-orbit-art" aria-hidden="true"><div className="ast-orbit ast-o1"><i /></div><div className="ast-orbit ast-o2"><i /></div><div className="ast-core">OS<small>LAB</small></div></div>
    </header>

    <section className="ast-intro">
      <div><span className="ast-kicker">THE NEXT LEVEL</span><h2>From learning concepts to engineering missions</h2></div>
      <p>These topics address hard problems in space exploration: predicting motion, optimizing trajectories, controlling complex vehicles, navigating with uncertain measurements, coordinating robots, and building autonomous systems that can be tested against physics.</p>
    </section>

    <section className="ast-principles">
      <article><b>01</b><h3>Mathematical foundations</h3><p>Derive models, understand assumptions, and quantify uncertainty.</p></article>
      <article><b>02</b><h3>Engineering implementation</h3><p>Turn equations into tested algorithms, simulations, and tools.</p></article>
      <article><b>03</b><h3>Mission-level thinking</h3><p>Evaluate performance, safety, reliability, and operational trade-offs.</p></article>
    </section>

    <section className="ast-library" id="research-topics">
      <div className="ast-heading"><div><span className="ast-kicker">RESEARCH LIBRARY</span><h2>Critical advanced topics</h2><p>Each topic includes core concepts and a practical project direction.</p></div><span className="ast-total">{topics.length} RESEARCH AREAS</span></div>
      <label className="ast-search"><span aria-hidden="true">⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search methods, systems, or concepts..." /></label>
      <div className="ast-filters">{domains.map(item => <button key={item} type="button" className={domain === item ? "active" : ""} onClick={() => setDomain(item)}>{item}</button>)}</div>
      <div className="ast-cards">{filtered.map((t, i) => <article className="ast-card" key={t.slug}>
        <div className="ast-card-top"><span className="ast-index">{String(i+1).padStart(2,"0")}</span><span className={t.level === "Research" ? "ast-level research" : "ast-level"}>{t.level}</span></div>
        <span className="ast-domain">{t.domain}</span><h3>{t.title}</h3><p className="ast-summary">{t.summary}</p>
        <h4>Core concepts</h4><ul>{t.concepts.map(c => <li key={c}>{c}</li>)}</ul>
        <div className="ast-project"><strong>Practical research project</strong><p>{t.project}</p></div>
        {EXISTING[t.slug] ? <Link href={EXISTING[t.slug]}><a className="ast-link">Open the related page</a></Link> : <p className="ast-link">Topic page not published yet.</p>}
      </article>)}</div>
      {filtered.length === 0 && <p className="ast-empty">No matching topics. Try another search or domain.</p>}
    </section>

    <section className="ast-roadmap"><span className="ast-kicker">RECOMMENDED STUDY SEQUENCE</span><h2>Build the foundations before the frontier</h2><div className="ast-roadmap-grid">
      <div><b>01 · Dynamics</b><p>Orbital mechanics, numerical methods, coordinate frames.</p></div>
      <div><b>02 · Control</b><p>Estimation, GNC, optimal control, trajectory optimization.</p></div>
      <div><b>03 · Systems</b><p>Propulsion, spacecraft systems, reliability, digital twins.</p></div>
      <div><b>04 · Autonomy</b><p>Robotics, multi-agent planning, safe AI, Space-AGI research.</p></div>
    </div></section>
    <footer className="ast-footer"><h2>Research should be testable.</h2><p>Every advanced topic should connect theory to reproducible experiments, validated simulation, documented assumptions, and measurable results.</p><Link href="/simulator"><a>Open Orbit Bench</a></Link></footer>
  </div>;
}

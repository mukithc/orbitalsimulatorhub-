import { useEffect, useState, type ReactNode } from "react";
import { Link } from "wouter";
import katex from "katex";
import "katex/dist/katex.min.css";

const TABS = ["kids", "beginner", "intermediate", "advanced", "engineer", "research"] as const;
type Tab = (typeof TABS)[number];

const LABELS: Record<Tab, string> = {
  kids: "1. Kids",
  beginner: "2. Beginner",
  intermediate: "3. Intermediate",
  advanced: "4. Advanced",
  engineer: "5. Engineer",
  research: "6. Research",
};

function tex(formula: string) {
  return katex.renderToString(formula, { throwOnError: false, displayMode: true, strict: "ignore" });
}

function Formula({ formula }: { formula: string }) {
  return <div className="om-formula" dangerouslySetInnerHTML={{ __html: tex(formula) }} />;
}

function Figure({ label, caption, children }: { label: string; caption: string; children: ReactNode }) {
  return (
    <figure className="om-fig">
      <svg viewBox="0 0 360 180" role="img" aria-label={label}>{children}</svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const QUIZ = [
  {
    q: "What keeps a satellite in orbit around Earth?",
    choices: ["No gravity in space", "Horizontal velocity combined with gravity", "Magnetic forces", "Engine thrust continuously"],
    answer: 1,
  },
  {
    q: "What happens when orbital eccentricity equals zero?",
    choices: ["The orbit is circular", "The orbit is parabolic", "The satellite escapes", "The orbit is highly elliptical"],
    answer: 0,
  },
  {
    q: "Which orbit is commonly used by GPS satellites?",
    choices: ["LEO", "GEO", "MEO", "Polar LEO"],
    answer: 2,
  },
  {
    q: "What does delta-v measure?",
    choices: ["Gravitational force", "Change in velocity", "Orbital altitude", "Satellite mass"],
    answer: 1,
  },
];

function OrbitQuiz() {
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const score = QUIZ.filter((item, i) => picks[i] === item.answer).length;
  return (
    <div className="om-quiz">
      <h3>Orbital mechanics quiz</h3>
      <p>{checked ? `${score}/4 correct` : `${Object.keys(picks).length}/4 answered`}</p>
      {QUIZ.map((item, i) => (
        <fieldset key={item.q}>
          <legend>{i + 1}. {item.q}</legend>
          {item.choices.map((choice, choiceIndex) => (
            <label key={choice}>
              <input
                type="radio"
                name={`om-${i}`}
                disabled={checked}
                checked={picks[i] === choiceIndex}
                onChange={() => setPicks((current) => ({ ...current, [i]: choiceIndex }))}
              />
              {choice}
              {checked && choiceIndex === item.answer ? " — correct" : ""}
            </label>
          ))}
        </fieldset>
      ))}
      {checked ? (
        <button type="button" onClick={() => { setPicks({}); setChecked(false); }}>Try again</button>
      ) : (
        <button type="button" disabled={Object.keys(picks).length !== QUIZ.length} onClick={() => setChecked(true)}>Check my answers</button>
      )}
    </div>
  );
}

export function LearnOrbitalMechanics() {
  const [tab, setTab] = useState<Tab>("beginner");
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if ((TABS as readonly string[]).includes(hash)) setTab(hash as Tab);
  }, []);

  return (
    <div className="om-course">
      <h1>What is orbital mechanics?</h1>
      <p className="om-paper">This page has the full research paper: physics, the six elements, Earth orbits, the equations, Kepler, maneuvers, delta-v, perturbations, engineering methods, the Space-AGI direction, the quiz, and the links below.</p>
      <p className="om-lede">
        Gravity, velocity, and inertia set the path. The six tabs are the paper&apos;s learning pathway. The equations are the ideal two-body model. Orbit Bench uses that same model.
      </p>
      <table className="om-path">
        <thead><tr><th>Level</th><th>What the paper covers</th></tr></thead>
        <tbody>
          <tr><td>1. Kids</td><td>Gravity, satellites, and a simple orbit</td></tr>
          <tr><td>2. Beginner</td><td>The three principles and Kepler&apos;s laws</td></tr>
          <tr><td>3. Intermediate</td><td>Orbital elements, orbit families, and the equations</td></tr>
          <tr><td>4. Advanced</td><td>Maneuvers, delta-v, and perturbations</td></tr>
          <tr><td>5. Engineer</td><td>Propagation, pointing, navigation, and optimal control</td></tr>
          <tr><td>6. Research</td><td>Onboard decisions and the Space-AGI direction</td></tr>
        </tbody>
      </table>
      <div className="om-tabs" role="tablist">
        {TABS.map((id) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{LABELS[id]}</button>
        ))}
      </div>

      {tab === "kids" && (
        <section>
          <p><strong>What is an orbit?</strong> An orbit is the path something takes around Earth or the Sun. The Moon orbits Earth. Satellites do too.</p>
          <p><strong>Why don&apos;t they fall?</strong> They move so fast sideways that Earth curves away under them. Gravity pulls them in, and that sideways speed keeps them going around.</p>
          <p><strong>Gravity</strong> is the pull between things that have mass. <strong>Inertia</strong> means a satellite keeps moving until a push changes that motion.</p>
          <Figure label="A path that falls around Earth" caption="Teaching sketch, not to scale. Sideways speed plus gravity makes a closed path.">
            <circle cx="78" cy="168" r="108" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M160 78 C 220 28, 300 48, 330 110" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="330" cy="110" r="5" fill="currentColor" />
          </Figure>
        </section>
      )}

      {tab === "beginner" && (
        <section>
          <h2>1. The physics of an orbit</h2>
          <ul>
            <li><strong>Gravity.</strong> Every mass attracts other masses.</li>
            <li><strong>Velocity.</strong> Speed and direction set the path.</li>
            <li><strong>Inertia.</strong> The craft keeps moving until a force changes that motion.</li>
          </ul>
          <p>Picture a throw from a very tall mountain. A faster sideways throw lands farther away. At one speed, the ground curves away about as fast as the craft falls. That is continuous free fall around Earth.</p>
          <p>Too slow, and the craft hits the atmosphere or the ground. Too fast, and it leaves on an open path. The closed path is an ellipse, or a circle when the speed matches the height.</p>
          <h2>5. Kepler&apos;s three laws</h2>
          <p><strong>Ellipses.</strong> A closed orbit is an ellipse with the central body at one focus.</p>
          <p><strong>Equal areas.</strong> The craft moves faster when it is closer and slower when it is farther. The line from the craft to the center sweeps equal areas in equal times.</p>
          <p><strong>Period and size.</strong> The square of the period grows with the cube of the semi-major axis.</p>
          <Figure label="Ellipse with the central body at one focus" caption="Closest point is periapsis. Farthest point is apoapsis. The central body sits at a focus, not the center.">
            <ellipse cx="180" cy="90" rx="140" ry="72" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="120" cy="90" r="10" fill="currentColor" />
            <circle cx="40" cy="90" r="4" fill="currentColor" />
            <circle cx="320" cy="90" r="4" fill="currentColor" />
            <text x="28" y="112" fill="currentColor" fontSize="12">P</text>
            <text x="308" y="112" fill="currentColor" fontSize="12">A</text>
          </Figure>
        </section>
      )}

      {tab === "intermediate" && (
        <section>
          <h2>2. Six classical orbital elements</h2>
          <table>
            <thead><tr><th>Element</th><th>Meaning</th></tr></thead>
            <tbody>
              <tr><td>Semi-major axis (a)</td><td>Size of the orbit</td></tr>
              <tr><td>Eccentricity (e)</td><td>Shape. Zero is a circle.</td></tr>
              <tr><td>Inclination (i)</td><td>Tilt from the reference plane</td></tr>
              <tr><td>RAAN (Ω)</td><td>Where the ascending node sits</td></tr>
              <tr><td>Argument of periapsis (ω)</td><td>Where the closest point sits in the plane</td></tr>
              <tr><td>True anomaly (ν)</td><td>Where the craft is along the orbit now</td></tr>
            </tbody>
          </table>
          <p>Mission teams use these six numbers to track a craft, predict where it will be, and plan a burn. This page does not read a live catalog.</p>
          <h2>3. Earth orbit families</h2>
          <ul>
            <li><strong>LEO,</strong> about 160–2,000 km. Station, Earth images, many communications fleets.</li>
            <li><strong>MEO,</strong> about 2,000 km up to GEO altitude. Navigation fleets such as GPS.</li>
            <li><strong>GEO,</strong> about 35,786 km over the equator. The period matches Earth&apos;s spin, so the craft stays over one longitude.</li>
            <li><strong>HEO,</strong> a stretched ellipse. Useful when a mission wants long time over high latitudes.</li>
          </ul>
          <Figure label="Low Earth orbit inside a much higher geostationary ring" caption="LEO is the inner ring. GEO is the outer ring over the equator. Heights are not drawn to scale.">
            <circle cx="180" cy="90" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
            <ellipse cx="180" cy="90" rx="58" ry="22" fill="none" stroke="currentColor" strokeWidth="2" />
            <ellipse cx="180" cy="90" rx="130" ry="48" fill="none" stroke="currentColor" strokeWidth="2" />
            <text x="214" y="78" fill="currentColor" fontSize="12">LEO</text>
            <text x="292" y="52" fill="currentColor" fontSize="12">GEO</text>
          </Figure>
          <p>A sun-synchronous orbit is a near-polar LEO, often near 97° to 99° inclination, chosen so the node drifts with the Sun. The craft then crosses a place at about the same local solar time. The bench does not model that drift.</p>
          <h2>4. The ideal equations</h2>
          <p>Newton&apos;s gravity between two point masses. F is force, G the gravitational constant, M the central mass, m the craft, r the distance between centers.</p>
          <Formula formula="F = GMm / r^2" />
          <p>Circular speed. v is speed, μ = GM is the gravitational parameter, r is distance from the center.</p>
          <Formula formula="v = \sqrt{\mu / r}" />
          <p>Period of one orbit. T is the period, a is the semi-major axis.</p>
          <Formula formula="T = 2\pi \sqrt{a^3 / \mu}" />
          <p>Vis-viva gives the speed at distance r on an ideal Kepler ellipse.</p>
          <Formula formula="v = \sqrt{\mu \left(2/r - 1/a\right)}" />
        </section>
      )}

      {tab === "advanced" && (
        <section>
          <h2>6. Maneuvers</h2>
          <ul>
            <li><strong>Hohmann transfer.</strong> Two idealized burns between circular, coplanar orbits.</li>
            <li><strong>Plane change.</strong> A burn that changes inclination or node.</li>
            <li><strong>Raise or lower.</strong> A burn that changes altitude.</li>
            <li><strong>Rendezvous, then docking.</strong> Match position and velocity, then connect.</li>
          </ul>
          <p>Delta-v is the change in velocity the burn must supply. For an ideal impulse it is the difference between the speed you have and the speed you need, in the right direction. Propellant follows from that budget. It is not the same number as force or altitude.</p>
          <Formula formula="\Delta v = | \mathbf{v}_f - \mathbf{v}_i |" />
          <Figure label="Hohmann transfer between two circular orbits" caption="Two burns: one to enter the transfer ellipse, one to match the outer circle. Coplanar and ideal.">
            <circle cx="150" cy="90" r="16" fill="currentColor" />
            <circle cx="150" cy="90" r="42" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="150" cy="90" r="92" fill="none" stroke="currentColor" strokeWidth="2" />
            <ellipse cx="176" cy="90" rx="68" ry="42" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
          </Figure>
          <p>Drag in low orbit takes energy out of the path. Each pass is a little lower, so the track tightens until the craft meets denser air. Sunlight pressure and the Moon and Sun are separate effects.</p>
          <Figure label="Orbit shrinking under drag" caption="Each loop is lower than the last. This is a sketch of drag, not a prediction.">
            <ellipse cx="170" cy="92" rx="120" ry="52" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="168" cy="92" rx="96" ry="42" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="166" cy="92" rx="74" ry="32" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="150" cy="92" r="18" fill="currentColor" />
          </Figure>
          <p>Earth–Moon Lagrange points are five places where the two gravities and the orbital motion balance in the rotating frame. L4 and L5 sit ahead of and behind the Moon. L1 and L2 sit on the Earth–Moon line. This page does not integrate the three-body problem.</p>
          <h2>7. Why a real orbit is not a perfect ellipse</h2>
          <ul>
            <li><strong>J2.</strong> Earth&apos;s equatorial bulge makes the node and periapsis drift.</li>
            <li><strong>Drag.</strong> Thin air in LEO slowly lowers the orbit.</li>
            <li><strong>Sunlight.</strong> Photons push on the craft.</li>
            <li><strong>Moon and Sun.</strong> Their gravity tugs the path.</li>
            <li><strong>Tides.</strong> Gravitational stretching can change the orbit over a long time.</li>
          </ul>
          <p>The Orbit Bench leaves these out. A long prediction needs them.</p>
        </section>
      )}

      {tab === "engineer" && (
        <section>
          <h2>8. From the equation to a prediction</h2>
          <p><strong>Numerical propagation.</strong> The bench steps Newton&apos;s two-body acceleration with classical RK4 and compares the position with a separate Kepler solution. That check does not prove drag, J2, or a third body.</p>
          <p><strong>Attitude.</strong> Pointing uses reaction wheels, gyros, and thrusters. That is a different problem from the path of the center of mass. Wheels change which way the body faces. They do not, by themselves, change the orbit.</p>
          <p><strong>Navigation.</strong> Sensors estimate position and velocity. A Kalman-style filter is the usual classroom name. This page does not run one.</p>
          <p><strong>Optimal paths.</strong> Fuel and time limits lead to optimal control, including Pontryagin&apos;s principle. The written treatment on this site is the PMP and NMPC note, not a live optimizer.</p>
          <p><Link href="/research/pmp-nmpc-autonomous-control">PMP and NMPC note</Link></p>
        </section>
      )}

      {tab === "research" && (
        <section>
          <h2>9. Orbital mechanics and onboard decisions</h2>
          <p>Teams study software that can help with these jobs. A model still has to be checked against the force law you claim.</p>
          <ul>
            <li>Collision avoidance</li>
            <li>Keeping a fleet of satellites in place</li>
            <li>Fuel-saving paths</li>
            <li>Fault checks</li>
            <li>Rendezvous and docking</li>
            <li>Practice in simulation before a control law is trusted</li>
            <li>Predicting when a station-keeping burn is due</li>
          </ul>
          <p>A Space-AGI research direction on this site is an agent that proposes a maneuver, calls a checked propagator, and reports what the model left out. It does not fly a real spacecraft.</p>
          <p><Link href="/research/space-agi-lab">Space-AGI lab</Link> · <Link href="/advanced-space">Advanced topic list</Link></p>
        </section>
      )}

      <OrbitQuiz />

      <section className="om-more">
        <h2>Try it</h2>
        <p>On Orbit Bench, change altitude, speed, and inclination. Speed above or below the circular value stretches the path, which is how eccentricity shows up. The bench does not offer a separate eccentricity slider.</p>
        <p>
          <Link href="/simulator">Open Orbit Bench</Link>
          {" · "}
          <Link href="/formulas-library">Formulas</Link>
          {" · "}
          <Link href="/learn/newton">Newton&apos;s laws</Link>
          {" · "}
          <Link href="/calculators">Calculators</Link>
        </p>
      </section>
    </div>
  );
}

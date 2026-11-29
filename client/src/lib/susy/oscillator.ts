/** One-dimensional SUSY harmonic oscillator. Units: hbar = m = 1. W(x) = omega * x. */

export function partnerPotentials(x: number, omega: number) {
  const w = omega * x;
  const slope = omega;
  return {
    minus: 0.5 * (w * w - slope),
    plus: 0.5 * (w * w + slope),
  };
}

export function analyticalEnergy(n: number, omega: number, sector: "minus" | "plus") {
  if (n < 0 || !Number.isInteger(n)) throw new Error("n must be a non-negative integer");
  if (omega <= 0) throw new Error("omega must be positive");
  return sector === "minus" ? n * omega : (n + 1) * omega;
}

function jacobiLowest(matrix: number[][], count: number) {
  const n = matrix.length;
  const a = matrix.map((row) => row.slice());
  const vectors = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 12; sweep++) {
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        const apq = a[p][q];
        if (Math.abs(apq) < 1e-12) continue;
        const tau = (a[q][q] - a[p][p]) / (2 * apq);
        const t = Math.sign(tau) / (Math.abs(tau) + Math.sqrt(1 + tau * tau));
        const c = 1 / Math.sqrt(1 + t * t);
        const s = t * c;
        const app = a[p][p];
        const aqq = a[q][q];
        a[p][p] = app - t * apq;
        a[q][q] = aqq + t * apq;
        a[p][q] = 0;
        a[q][p] = 0;
        for (let k = 0; k < n; k++) {
          if (k === p || k === q) continue;
          const aik = a[k][p];
          const akq = a[k][q];
          a[k][p] = a[p][k] = c * aik - s * akq;
          a[k][q] = a[q][k] = s * aik + c * akq;
        }
        for (let k = 0; k < n; k++) {
          const vip = vectors[k][p];
          const viq = vectors[k][q];
          vectors[k][p] = c * vip - s * viq;
          vectors[k][q] = s * vip + c * viq;
        }
      }
    }
  }
  const order = a.map((row, index) => ({ energy: row[index], index })).sort((left, right) => left.energy - right.energy);
  return order.slice(0, count).map((item) => ({
    energy: item.energy,
    wave: vectors.map((row) => row[item.index]),
  }));
}

export function solvePartnerWell(options: { omega: number; halfWidth: number; points: number; states: number }) {
  const { omega, halfWidth, points, states } = options;
  if (omega <= 0 || omega > 5) throw new Error("omega out of range");
  if (halfWidth < 2 || halfWidth > 8) throw new Error("domain out of range");
  if (points < 24 || points > 64) throw new Error("grid out of range");
  const h = (2 * halfWidth) / (points - 1);
  const kinetic = 1 / (h * h);
  const coupling = -1 / (2 * h * h);
  const xs = Array.from({ length: points }, (_, i) => -halfWidth + i * h);
  const build = (sector: "minus" | "plus") => {
    const matrix = xs.map((x, i) => {
      const row = Array(points).fill(0);
      const potential = partnerPotentials(x, omega)[sector];
      row[i] = kinetic + potential;
      if (i > 0) row[i - 1] = coupling;
      if (i < points - 1) row[i + 1] = coupling;
      return row;
    });
    return jacobiLowest(matrix, states);
  };
  const minus = build("minus");
  const plus = build("plus");
  return {
    xs,
    minusPotential: xs.map((x) => partnerPotentials(x, omega).minus),
    plusPotential: xs.map((x) => partnerPotentials(x, omega).plus),
    minus,
    plus,
  };
}

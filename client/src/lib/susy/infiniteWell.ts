/** Infinite well, dimensionless units hbar^2 / (2m) = 1, L = 1. E_n = n^2 pi^2. */

export function secondDerivativeExample() {
  const previous = 0.4;
  const current = 0.6;
  const next = 0.7;
  const dx = 0.1;
  return (next - 2 * current + previous) / (dx * dx);
}

export function analyticalWellEnergy(n: number) {
  if (!Number.isInteger(n) || n < 1) throw new Error("n starts at 1");
  return n * n * Math.PI * Math.PI;
}

function jacobiLowest(matrix: number[][], count: number) {
  const size = matrix.length;
  const a = matrix.map((row) => row.slice());
  for (let sweep = 0; sweep < 14; sweep++) {
    for (let p = 0; p < size; p++) {
      for (let q = p + 1; q < size; q++) {
        const apq = a[p][q];
        if (Math.abs(apq) < 1e-12) continue;
        const tau = (a[q][q] - a[p][p]) / (2 * apq);
        const t = tau === 0 ? 1 : Math.sign(tau) / (Math.abs(tau) + Math.sqrt(1 + tau * tau));
        const c = 1 / Math.sqrt(1 + t * t);
        const s = t * c;
        const app = a[p][p];
        const aqq = a[q][q];
        a[p][p] = app - t * apq;
        a[q][q] = aqq + t * apq;
        a[p][q] = a[q][p] = 0;
        for (let k = 0; k < size; k++) {
          if (k === p || k === q) continue;
          const aik = a[k][p];
          const akq = a[k][q];
          a[k][p] = a[p][k] = c * aik - s * akq;
          a[k][q] = a[q][k] = s * aik + c * akq;
        }
      }
    }
  }
  return a.map((row, index) => row[index]).sort((left, right) => left - right).slice(0, count);
}

export function solveInfiniteWell(points = 36) {
  if (points < 20 || points > 48) throw new Error("grid out of range");
  const length = 1;
  const dx = length / (points + 1);
  const diagonal = 2 / (dx * dx);
  const off = -1 / (dx * dx);
  const matrix = Array.from({ length: points }, (_, i) => {
    const row = Array(points).fill(0);
    row[i] = diagonal;
    if (i > 0) row[i - 1] = off;
    if (i < points - 1) row[i + 1] = off;
    return row;
  });
  const numerical = jacobiLowest(matrix, 5);
  return numerical.map((energy, index) => {
    const exact = analyticalWellEnergy(index + 1);
    return { n: index + 1, numerical: energy, exact, errorPercent: Math.abs(energy - exact) / exact * 100 };
  });
}

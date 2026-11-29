/** Ideal one- and two-qubit statevector checks. Amplitudes are [ |00>, |01>, |10>, |11> ] for two qubits. */

const S2 = Math.SQRT1_2;

export function stateNorm(amps: readonly number[]): number {
  return Math.sqrt(amps.reduce((s, a) => s + a * a, 0));
}

/** |00> -- H on qubit 0 -- CNOT(0 -> 1) => (|00> + |11>) / sqrt(2). */
export function bellPhiPlus(): number[] {
  return [S2, 0, 0, S2];
}

export function measurementProbabilities(amps: readonly number[]): number[] {
  return amps.map((a) => a * a);
}

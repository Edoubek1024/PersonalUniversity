/**
 * Pure logic for the verilog-nba widget: a few small `always @(posedge clk)` blocks, executed one
 * clock edge at a time with either blocking (=) or non-blocking (<=) assignments, the way a
 * Verilog simulator does. No React here so it can be unit-tested with tsx.
 */

export type Example = 'shift' | 'swap' | 'fib';
export type Mode = 'blocking' | 'nonblocking';
export type Env = Record<string, number>;

export interface Stmt {
  lhs: string;
  /** Right-hand side as written in the code. */
  rhs: string;
  eval: (env: Env) => number;
}

export interface Program {
  /** Registers assigned in the block, in display order. */
  regs: string[];
  /** Inputs the learner sets (not assigned by the block). */
  inputs: string[];
  /** Width in bits of every signal (results wrap modulo 2^width). */
  width: number;
  init: Env;
  stmts: Stmt[];
}

export const EXAMPLES: Record<Example, { label: string; build: () => Program }> = {
  shift: {
    label: 'Shift register',
    build: () => ({
      regs: ['q1', 'q2', 'q3'],
      inputs: ['d'],
      width: 1,
      init: { d: 1, q1: 0, q2: 0, q3: 0 },
      stmts: [
        { lhs: 'q1', rhs: 'd', eval: (e) => e.d },
        { lhs: 'q2', rhs: 'q1', eval: (e) => e.q1 },
        { lhs: 'q3', rhs: 'q2', eval: (e) => e.q2 },
      ],
    }),
  },
  swap: {
    label: 'Swap',
    build: () => ({
      regs: ['x', 'y'],
      inputs: [],
      width: 8,
      init: { x: 3, y: 7 },
      stmts: [
        { lhs: 'x', rhs: 'y', eval: (e) => e.y },
        { lhs: 'y', rhs: 'x', eval: (e) => e.x },
      ],
    }),
  },
  fib: {
    label: 'Fibonacci',
    build: () => ({
      regs: ['a', 'b'],
      inputs: [],
      width: 8,
      init: { a: 1, b: 1 },
      stmts: [
        { lhs: 'a', rhs: 'b', eval: (e) => e.b },
        { lhs: 'b', rhs: 'a + b', eval: (e) => e.a + e.b },
      ],
    }),
  },
};

export function buildProgram(ex: Example, reversed: boolean): Program {
  const p = EXAMPLES[ex].build();
  return reversed ? { ...p, stmts: [...p.stmts].reverse() } : p;
}

export interface EdgeResult {
  next: Env;
  /** One line per simulation step, for display. */
  trace: string[];
}

/**
 * Execute the block once (one rising clock edge).
 * Blocking: each statement evaluates its RHS with the values as updated so far, and updates at once.
 * Non-blocking: every RHS is evaluated with the values from before the edge, then all LHS update together.
 */
export function clockEdge(p: Program, env: Env, mode: Mode): EdgeResult {
  const mask = (1 << p.width) - 1;
  const trace: string[] = [];
  if (mode === 'blocking') {
    const cur = { ...env };
    for (const s of p.stmts) {
      const v = s.eval(cur) & mask;
      trace.push(`${s.lhs} = ${s.rhs}  →  ${s.lhs} becomes ${v} now`);
      cur[s.lhs] = v;
    }
    return { next: cur, trace };
  }
  const sampled = p.stmts.map((s) => [s.lhs, s.eval(env) & mask, s.rhs] as const);
  trace.push(`Evaluate every right-hand side with the old values: ${sampled.map(([l, v, r]) => `${r} = ${v} (for ${l})`).join(', ')}`);
  const next = { ...env };
  for (const [l, v] of sampled) next[l] = v;
  trace.push(`Then update all at once: ${sampled.map(([l, v]) => `${l} ← ${v}`).join(', ')}`);
  return { next, trace };
}

/** The always block as Verilog source lines. */
export function sourceLines(p: Program, mode: Mode): string[] {
  const op = mode === 'blocking' ? '=' : '<=';
  const w = Math.max(...p.stmts.map((s) => s.lhs.length));
  return ['always @(posedge clk) begin', ...p.stmts.map((s) => `  ${s.lhs.padEnd(w)} ${op} ${s.rhs};`), 'end'];
}

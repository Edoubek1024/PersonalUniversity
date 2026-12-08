/**
 * verilog-nba: blocking (=) vs non-blocking (<=) assignment in a clocked always block. The same
 * block is shown twice, once with each operator, and both copies are clocked together from the
 * same starting values and inputs. Each copy shows its source, a table of values after every
 * clock edge, and how the simulator executed the last edge.
 *
 * Params:
 *   example   string   "shift" (q1 <= d; q2 <= q1; q3 <= q2), "swap" (x <= y; y <= x) or
 *                      "fib" (a <= b; b <= a + b)                                 default "shift"
 *   examples  string[] examples offered as buttons (empty: no buttons)           default all three
 *   reversed  boolean  start with the statements in reverse order                  default false
 *   title     string                                        default "Blocking vs non-blocking"
 *   caption   string
 */
import { useState } from 'react';
import type { WidgetProps } from '../types';
import { bool, oneOf, str, strArray } from '../kit/params';
import { Button, Frame, Segmented, Toggle } from '../kit/controls';
import { tint } from '../kit/arch-ui';
import { EXAMPLES, buildProgram, clockEdge, sourceLines, type Env, type Example, type Mode } from '../kit/verilog-nba';

const NAMES = Object.keys(EXAMPLES) as Example[];
const MAX_COLS = 10;

interface Run {
  hist: Env[];
  trace: string[];
}

export default function VerilogNba({ params }: WidgetProps) {
  const ex0 = oneOf(params, 'example', NAMES, 'shift');
  const offered = strArray(params, 'examples', NAMES);
  for (const e of offered) if (!NAMES.includes(e as Example)) throw new Error(`parameter "examples" should only contain ${NAMES.join(', ')}, got "${e}"`);
  const [ex, setEx] = useState<Example>(ex0);
  const [reversed, setReversed] = useState(bool(params, 'reversed', false));
  const prog = buildProgram(ex, reversed);
  const fresh = (): Record<Mode, Run> => {
    const init = EXAMPLES[ex].build().init;
    return { nonblocking: { hist: [init], trace: [] }, blocking: { hist: [init], trace: [] } };
  };
  const [runs, setRuns] = useState<Record<Mode, Run>>(fresh);
  const [key, setKey] = useState(`${ex}|${reversed}`);
  if (key !== `${ex}|${reversed}`) {
    setKey(`${ex}|${reversed}`);
    setRuns(fresh());
  }

  const edge = () =>
    setRuns((r) => {
      const out = { ...r };
      for (const m of ['nonblocking', 'blocking'] as Mode[]) {
        const cur = r[m].hist[r[m].hist.length - 1];
        const { next, trace } = clockEdge(prog, cur, m);
        out[m] = { hist: [...r[m].hist, next], trace };
      }
      return out;
    });
  const setInput = (name: string, v: number) =>
    setRuns((r) => {
      const out = { ...r };
      for (const m of ['nonblocking', 'blocking'] as Mode[]) {
        const h = r[m].hist;
        out[m] = { ...r[m], hist: [...h.slice(0, -1), { ...h[h.length - 1], [name]: v }] };
      }
      return out;
    });

  const now = runs.nonblocking.hist[runs.nonblocking.hist.length - 1];
  const edges = runs.nonblocking.hist.length - 1;

  return (
    <Frame title={str(params, 'title', 'Blocking vs non-blocking')} caption={typeof params.caption === 'string' ? params.caption : undefined}>
      <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
        {offered.length > 1 && (
          <Segmented
            label="Always block"
            options={offered.map((e) => ({ value: e as Example, label: EXAMPLES[e as Example].label }))}
            value={ex}
            onChange={setEx}
          />
        )}
        <Toggle label="Reverse the statement order" checked={reversed} onChange={setReversed} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {prog.inputs.map((name) => (
          <div key={name} className="flex items-center gap-1.5">
            <span className="font-mono text-[13px] text-ink-2">{name} =</span>
            {[0, 1].map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={now[name] === v}
                onClick={() => setInput(name, v)}
                className="h-8 w-8 rounded-md border font-mono text-sm font-semibold"
                style={{ borderColor: now[name] === v ? 'var(--color-accent)' : 'var(--color-line)', background: now[name] === v ? tint('var(--color-accent)', 25) : 'var(--color-surface)' }}
              >
                {v}
              </button>
            ))}
          </div>
        ))}
        <Button primary onClick={edge}>
          Rising clock edge
        </Button>
        <Button onClick={() => setRuns(fresh())} disabled={edges === 0}>
          Reset
        </Button>
        <span className="text-[13px] text-ink-3">{edges} edge{edges === 1 ? '' : 's'} so far</span>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {(['nonblocking', 'blocking'] as Mode[]).map((m) => (
          <Panel key={m} mode={m} lines={sourceLines(prog, m)} run={runs[m]} signals={[...prog.inputs, ...prog.regs]} oneBit={prog.width === 1} />
        ))}
      </div>
    </Frame>
  );
}

function Panel({ mode, lines, run, signals, oneBit }: { mode: Mode; lines: string[]; run: Run; signals: string[]; oneBit: boolean }) {
  const first = Math.max(0, run.hist.length - MAX_COLS);
  const cols = run.hist.slice(first);
  const color = mode === 'nonblocking' ? 'var(--plot-1)' : 'var(--plot-2)';
  return (
    <div className="min-w-0 rounded-xl border p-3" style={{ borderColor: tint(color, 60) }}>
      <div className="mb-1.5 text-[13px] font-semibold" style={{ color }}>
        {mode === 'nonblocking' ? 'Non-blocking (<=)' : 'Blocking (=)'}
      </div>
      <pre className="mb-2 overflow-x-auto rounded-lg bg-surface-2 px-3 py-2 font-mono text-[12.5px] leading-5 [font-variant-ligatures:none]">{lines.join('\n')}</pre>
      <div className="overflow-x-auto">
        <table className="border-collapse font-mono text-[12px] tabular-nums">
          <thead>
            <tr>
              <th className="pr-2 text-left font-sans text-[11px] font-normal text-ink-3">after edge</th>
              {cols.map((_, i) => (
                <th key={first + i} className="min-w-[30px] px-1 text-center font-normal text-ink-3">
                  {first + i}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {signals.map((s) => (
              <tr key={s}>
                <td className="pr-2 text-ink-2">{s}</td>
                {cols.map((env, i) => {
                  const v = env[s];
                  const hi = oneBit && v === 1;
                  return (
                    <td key={first + i} className="border border-line px-1 text-center" style={hi ? { background: tint(color, 30), fontWeight: 600 } : undefined}>
                      {v}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 text-[12.5px] leading-5 text-ink-2">
        {run.trace.length === 0 ? (
          <span className="text-ink-3">Press "Rising clock edge" to run the block once.</span>
        ) : (
          <>
            <div className="text-ink-3">Last edge, step by step:</div>
            <ol className="ml-4 list-decimal">
              {run.trace.map((t, i) => (
                <li key={i} className="font-mono text-[12px] [overflow-wrap:anywhere]">
                  {t}
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </div>
  );
}

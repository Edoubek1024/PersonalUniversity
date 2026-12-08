/**
 * mips-sim: a small MIPS simulator in the style of QtSpim/MARS. It assembles the program (with
 * labels, a .data section and the common pseudo-instructions), shows the text segment with each
 * instruction's machine code, and steps or runs it with the registers, the data segment, the
 * stack and the console visible. The next instruction is explained in words and split into its
 * R/I/J fields.
 *
 * Supported: add addu sub subu and or xor nor slt sltu sll srl sra sllv srlv srav mult multu div
 * divu mfhi mflo mul addi addiu slti sltiu andi ori xori lui lw lh lhu lb lbu sw sh sb beq bne
 * blez bgtz bltz bgez j jal jr jalr syscall; pseudo-instructions li la move nop not neg b beqz
 * bnez blt bgt ble bge (and beq/bne with a constant, lw/sw with a data label); directives .data
 * .text .word (also v:n for n copies) .half .byte .space .ascii .asciiz .align. Syscalls: 1
 * print_int, 4 print_string, 5 read_int, 10 exit, 11 print_char, 34 print_hex, 36
 * print_unsigned. No branch delay slot (the QtSpim/MARS default). add, addi and sub trap on
 * signed overflow; unaligned or out-of-range loads and stores raise an address error.
 *
 * Body: the program.
 *
 * Params:
 *   input     number[]  values returned by successive read_int syscalls      default []
 *   regs      string[]  registers always shown, e.g. ["$t0", "$sp"]          default: those the program uses
 *   hex       boolean   show register values in hex at first                 default false
 *   editable  boolean   show a text box to edit the program                  default true
 *   title     string                                                         default "MIPS simulator"
 *   caption   string
 */
import { useMemo, useRef, useState } from 'react';
import type { WidgetProps } from '../types';
import { bool, numArray, str, strArray } from '../kit/params';
import { Button, Frame, Note, Slider, Toggle } from '../kit/controls';
import { useAnimation } from '../kit/hooks';
import { tint } from '../kit/arch-ui';
import { assemble, cloneCpu, DATA_BASE, decode, explain, fieldLayout, freshCpu, hex8, readMem, REG_NAMES, SP_INIT, step, TEXT_BASE, type Cpu, type Program, type StepInfo } from '../kit/mips-core';

const FIELD_COLORS = ['var(--plot-1)', 'var(--plot-2)', 'var(--plot-3)', 'var(--plot-4)', 'var(--plot-5)', 'var(--plot-6)'];

function usedRegs(p: Program): number[] {
  const s = new Set<number>();
  for (const ins of p.text) {
    const { format, f } = decode(ins.word);
    if (ins.word === 0) continue;
    if (format === 'R') {
      if (f.op === 0 && f.funct === 0x0c) {
        s.add(2);
        s.add(4);
        continue;
      }
      if (f.op === 0 && (f.funct === 0x08 || f.funct === 0x09)) s.add(f.rs);
      [f.rs, f.rt, f.rd].forEach((x) => s.add(x));
    } else if (format === 'I') [f.rs, f.rt].forEach((x) => s.add(x));
    else if (f.op === 3) s.add(31);
  }
  s.delete(0);
  s.delete(1);
  return [...s].sort((a, b) => a - b);
}

/** Values that are addresses in the text, data or stack segments read better in hex. */
const looksAddr = (v: number) => {
  const u = v >>> 0;
  return (u >= TEXT_BASE && u < TEXT_BASE + 0x100000) || (u >= 0x10000000 && u < 0x10100000) || (u >= 0x7ff00000 && u <= SP_INIT + 4);
};

const short = (a: number) => (a >>> 0).toString(16).padStart(8, '0');

export default function MipsSim({ params, body }: WidgetProps) {
  const input = numArray(params, 'input', []);
  const regsP = strArray(params, 'regs', []);
  for (const r of regsP) if (!REG_NAMES.includes(r)) throw new Error(`parameter "regs": "${r}" is not a register name such as $t0`);
  const editable = bool(params, 'editable', true);
  if (!body.trim()) throw new Error('mips-sim needs the program as the block body (after a --- line)');
  const initial = body.replace(/^\n+|\s+$/g, '');
  assemble(initial); // errors in lesson data are shown as a widget error

  const [src, setSrc] = useState(initial);
  const asm = useMemo(() => {
    try {
      return { prog: assemble(src), error: null as string | null };
    } catch (e) {
      return { prog: null, error: (e as Error).message };
    }
  }, [src]);
  const good = useRef<Program>(assemble(initial));
  if (asm.prog) good.current = asm.prog;
  const prog = asm.prog ?? good.current;

  const [cpu, setCpu] = useState<Cpu>(() => freshCpu(prog, input));
  const [last, setLast] = useState<StepInfo | null>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(4);
  const [hex, setHex] = useState(bool(params, 'hex', false));
  const [allRegs, setAllRegs] = useState(false);
  const acc = useRef(0);
  const [progKey, setProgKey] = useState(prog);
  if (progKey !== prog) {
    setProgKey(prog);
    setCpu(freshCpu(prog, input));
    setLast(null);
    setPlaying(false);
  }
  const done = !!cpu.halted;

  const doSteps = (n: number) => {
    const c = cloneCpu(cpu);
    let info: StepInfo | null = null;
    const touched = new Set<number>();
    for (let i = 0; i < n && !c.halted; i++) {
      info = step(prog, c);
      info.regs.forEach((r) => touched.add(r));
    }
    setCpu(c);
    setLast(info && { ...info, regs: n === 1 ? info.regs : [...touched] });
    if (c.halted) setPlaying(false);
  };
  useAnimation(playing, (dt) => {
    acc.current += dt * speed;
    if (acc.current >= 1) {
      const n = Math.floor(acc.current);
      acc.current -= n;
      doSteps(n);
    }
  });
  const reset = () => {
    setCpu(freshCpu(prog, input));
    setLast(null);
    setPlaying(false);
  };

  const shownRegs = useMemo(() => {
    if (allRegs) return Array.from({ length: 32 }, (_, i) => i);
    const s = new Set(usedRegs(prog));
    regsP.forEach((r) => s.add(REG_NAMES.indexOf(r)));
    return [...s].sort((a, b) => a - b);
  }, [prog, allRegs, regsP]);
  const usesHiLo = useMemo(() => prog.text.some((i) => i.word >>> 26 === 0 && [0x10, 0x12, 0x18, 0x19, 0x1a, 0x1b].includes(i.word & 63)), [prog]);

  const fmtv = (v: number) => (hex || looksAddr(v) ? hex8(v) : String(v | 0).replace('-', '−'));
  const cur = cpu.halted ? null : prog.text[(cpu.pc - TEXT_BASE) / 4];
  const labelAt = useMemo(() => {
    const m = new Map<number, string[]>();
    for (const [k, v] of Object.entries(prog.labels)) if (v < DATA_BASE) m.set(v, [...(m.get(v) ?? []), k]);
    return m;
  }, [prog]);

  // Data segment rows: one per word, up to 48 words.
  const dataWords = Math.min(48, Math.ceil(prog.data.length / 4));
  const labelFor = (a: number) => {
    const d = prog.dataLabels.find((l) => a >= l.addr && a < l.addr + Math.max(l.size, 1));
    if (!d) return '';
    return a === d.addr ? d.name : `${d.name}+${a - d.addr}`;
  };
  const isStringByte = (a: number) => prog.dataLabels.some((l) => l.kind === 'string' && a >= l.addr && a < l.addr + l.size);
  const sp = cpu.regs[29] >>> 0;
  const stackRows: number[] = [];
  if (sp < SP_INIT && sp >= SP_INIT - 4 * 64) for (let a = sp & ~3; a <= SP_INIT && stackRows.length < 24; a += 4) stackRows.push(a);

  const touchedMem = (a: number) => {
    const m = last?.store ?? last?.load;
    return !!m && a >= m.addr && a < m.addr + m.size;
  };
  const byteCell = (a: number) => {
    const b = cpu.mem.get(a) ?? 0;
    const ch = isStringByte(a) ? (b === 0 ? '\\0' : b === 10 ? '\\n' : b >= 32 && b < 127 ? `'${String.fromCharCode(b)}'` : null) : null;
    const st = last?.store && a >= last.store.addr && a < last.store.addr + last.store.size;
    const ld = last?.load && a >= last.load.addr && a < last.load.addr + last.load.size;
    return (
      <span key={a} className="inline-block w-[26px] text-center" style={st ? { background: tint('var(--plot-2)', 30) } : ld ? { background: tint('var(--plot-1)', 25) } : undefined} title={`byte at ${hex8(a)}`}>
        {ch ?? b.toString(16).padStart(2, '0')}
      </span>
    );
  };
  const memRow = (a: number, label: string, extra?: string) => (
    <tr key={a} className="border-t border-line first:border-t-0" style={touchedMem(a) || touchedMem(a + 3) ? { background: tint('var(--plot-4)', 10) } : undefined}>
      <td className="px-1.5 py-0.5 tabular-nums text-ink-3">{short(a)}</td>
      <td className="max-w-[6.5rem] truncate px-1.5 py-0.5 text-ink-2">{label}</td>
      <td className="whitespace-nowrap px-1 py-0.5">{[0, 1, 2, 3].map((k) => byteCell(a + k))}</td>
      <td className="px-1.5 py-0.5 text-right tabular-nums">{fmtv(readMem(cpu, a, 4))}</td>
      <td className="px-1 py-0.5 text-[11px] text-ink-3">{extra ?? ''}</td>
    </tr>
  );

  const layout = cur ? fieldLayout(cur.word) : null;

  return (
    <Frame title={str(params, 'title', 'MIPS simulator')} caption={typeof params.caption === 'string' ? params.caption : undefined}>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <div className="mb-1 text-[12.5px] text-ink-2">Text segment (address, machine code, instruction)</div>
          <div className="max-h-80 overflow-auto rounded-lg border border-line bg-surface font-mono text-[12px]">
            {prog.text.map((ins) => (
              <div key={ins.addr}>
                {labelAt.get(ins.addr)?.map((l) => (
                  <div key={l} className="px-2 pt-0.5 text-[11.5px] text-ink-3">
                    {l}:
                  </div>
                ))}
                <div className="flex gap-2 whitespace-nowrap px-2 py-px" style={ins.addr === cpu.pc && !done ? { background: tint('var(--plot-4)', 28), fontWeight: 700 } : undefined} aria-current={ins.addr === cpu.pc && !done}>
                  <span className="w-3 shrink-0 text-[var(--plot-4)]">{ins.addr === cpu.pc && !done ? '▶' : ''}</span>
                  <span className="shrink-0 tabular-nums text-ink-3">{short(ins.addr)}</span>
                  <span className="shrink-0 tabular-nums text-ink-3">{short(ins.word)}</span>
                  <span className="shrink-0">{ins.basic}</span>
                  {ins.pseudo && ins.first && <span className="text-ink-3"># {ins.source}</span>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-[12.5px]">
            {cpu.halted ? (
              <span className={cpu.halted.kind === 'error' ? 'text-rose-600 dark:text-rose-300' : 'text-ink-2'}>
                {cpu.halted.kind === 'error' ? 'Exception: ' : 'Stopped: '}
                {cpu.halted.message} {cpu.steps} instructions executed.
              </span>
            ) : cur && layout ? (
              <>
                <div className="text-[11px] uppercase tracking-wide text-ink-3">next instruction ({layout.format}-type)</div>
                <div className="font-mono">{cur.basic}</div>
                <div className="my-1 flex flex-wrap gap-1 font-mono text-[11px]">
                  {layout.fields.map((fl, k) => (
                    <span key={fl.name} className="rounded px-1 py-0.5" style={{ background: tint(FIELD_COLORS[k], 18), border: `1px solid ${tint(FIELD_COLORS[k], 60)}` }}>
                      <span className="text-ink-3">{fl.name} </span>
                      {fl.value.toString(2).padStart(fl.bits, '0')}
                      <span className="text-ink-3"> = {fl.name === 'immediate' && fl.value & 0x8000 ? `${fl.value} (${fl.value - 65536})` : fl.value}
                        {['rs', 'rt', 'rd'].includes(fl.name) ? ` ${REG_NAMES[fl.value]}` : ''}</span>
                    </span>
                  ))}
                </div>
                <div className="text-ink-2">{explain(prog, cpu)}</div>
              </>
            ) : null}
          </div>
        </div>
        <div className="min-w-0 space-y-2">
          <div>
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-ink-2">
              <span>Registers</span>
              <span className="flex gap-3">
                <Toggle label="hex" checked={hex} onChange={setHex} />
                <Toggle label="all 32" checked={allRegs} onChange={setAllRegs} />
              </span>
            </div>
            <div className="grid max-h-60 grid-cols-2 gap-1 overflow-auto font-mono text-[12px] sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {[...shownRegs.map((i) => ({ k: i, name: REG_NAMES[i], v: cpu.regs[i] })), { k: 99, name: 'pc', v: cpu.pc }, ...(usesHiLo ? [{ k: 32, name: 'hi', v: cpu.hi }, { k: 33, name: 'lo', v: cpu.lo }] : [])].map(({ k, name, v }) => {
                const changed = last?.regs.includes(k);
                return (
                  <div key={name} className="flex items-baseline justify-between gap-1 rounded border border-line px-1.5 py-0.5" style={changed ? { background: tint('var(--plot-2)', 22), borderColor: 'var(--plot-2)' } : undefined}>
                    <span className="text-ink-3">{name}</span>
                    <span className="tabular-nums">{name === 'pc' ? hex8(v) : fmtv(v)}</span>
                  </div>
                );
              })}
            </div>
          </div>
          {dataWords > 0 && (
            <div>
              <div className="mb-1 text-[12.5px] text-ink-2">Data segment (bytes in address order; value = little-endian word)</div>
              <div className="max-h-52 overflow-auto rounded-lg border border-line">
                <table className="w-full border-collapse font-mono text-[12px]">
                  <tbody>{Array.from({ length: dataWords }, (_, k) => DATA_BASE + 4 * k).map((a) => memRow(a, labelFor(a) || labelFor(a + 1) || labelFor(a + 2) || labelFor(a + 3)))}</tbody>
                </table>
              </div>
            </div>
          )}
          {stackRows.length > 0 && (
            <div>
              <div className="mb-1 text-[12.5px] text-ink-2">Stack (from $sp up to where it started)</div>
              <div className="max-h-48 overflow-auto rounded-lg border border-line">
                <table className="w-full border-collapse font-mono text-[12px]">
                  <tbody>{stackRows.map((a) => memRow(a, a === sp ? '← $sp' : a === cpu.regs[30] >>> 0 ? '← $fp' : '', a === SP_INIT ? 'initial $sp' : undefined))}</tbody>
                </table>
              </div>
            </div>
          )}
          <div>
            <div className="mb-1 text-[12.5px] text-ink-2">Console</div>
            <pre className="m-0 max-h-32 min-h-[2.2rem] overflow-auto whitespace-pre-wrap rounded-lg border border-line bg-surface px-2 py-1 font-mono text-[12.5px]">{cpu.out || <span className="text-ink-3">(no output yet)</span>}</pre>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={reset} disabled={cpu.steps === 0}>
          Reset
        </Button>
        <Button primary onClick={() => doSteps(1)} disabled={done}>
          Step ▶
        </Button>
        <Button onClick={() => setPlaying((p) => !p)} disabled={done}>
          {playing ? 'Pause' : 'Run'}
        </Button>
        <Button
          onClick={() => {
            setPlaying(false);
            doSteps(200000);
          }}
          disabled={done}
        >
          Run to end
        </Button>
        <span className="text-[12.5px] text-ink-2">{cpu.steps} instructions executed</span>
        <div className="w-44">
          <Slider label="Run speed" value={speed} min={1} max={60} step={1} onChange={setSpeed} format={(v) => `${v}/s`} />
        </div>
      </div>
      {!done && cpu.steps >= 200000 && <Note tone="warn">Stopped after 200,000 instructions: the program may be in an endless loop.</Note>}
      {editable && (
        <div>
          <label className="mb-1 block text-[13px] text-ink-2">
            Program (edit and the simulator resets)
            <textarea value={src} onChange={(e) => setSrc(e.target.value)} rows={10} spellCheck={false} className="input mt-1 font-mono text-[12.5px]" aria-invalid={!!asm.error} />
          </label>
          {asm.error && <div className="mt-1 text-xs text-rose-600 dark:text-rose-300">{asm.error} (running the last valid program)</div>}
        </div>
      )}
    </Frame>
  );
}

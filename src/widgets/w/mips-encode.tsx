/**
 * mips-encode: type one MIPS instruction (real or pseudo) and see its machine code split into
 * the R-, I- or J-format fields, in binary, decimal and hex; or type a 32-bit word in hex
 * (0x...) and see it decoded. A pseudo-instruction shows every word it expands to.
 *
 * Params:
 *   value     string    the instruction or hex word shown first        default "add $t0, $s1, $s2"
 *   pc        number    address of the instruction (for branches/jumps) default 4194304 (0x00400000)
 *   labels    {name: address}  labels branches and jumps may use, e.g. {"loop": 4194304}   default {}
 *   presets   string[]  quick-pick buttons                             default []
 *   title     string                                                   default "MIPS instruction encoder"
 *   caption   string
 */
import { useMemo, useState } from 'react';
import type { WidgetProps } from '../types';
import { num, str, strArray } from '../kit/params';
import { Button, Frame } from '../kit/controls';
import { Field, tint } from '../kit/arch-ui';
import { disassemble, encodeLine, fieldLayout, hex8, REG_NAMES } from '../kit/mips-core';

const FIELD_COLORS = ['var(--plot-1)', 'var(--plot-2)', 'var(--plot-3)', 'var(--plot-4)', 'var(--plot-5)', 'var(--plot-6)'];

function analyse(text: string, pc: number, labels: Record<string, number>) {
  const t = text.trim();
  if (/^0x[0-9a-f]{1,8}$/i.test(t)) {
    const w = parseInt(t.slice(2), 16) >>> 0;
    return { decoded: true, words: [{ word: w, basic: disassemble(w, pc) }] };
  }
  return { decoded: false, words: encodeLine(t, pc, labels) };
}

export default function MipsEncode({ params }: WidgetProps) {
  const pc = num(params, 'pc', 0x00400000);
  const labelsP = params.labels ?? {};
  if (typeof labelsP !== 'object' || labelsP === null || Array.isArray(labelsP) || !Object.values(labelsP).every((v) => Number.isInteger(v)))
    throw new Error('parameter "labels" should map label names to addresses, e.g. {"loop": 4194304}');
  const labels = labelsP as Record<string, number>;
  const presets = strArray(params, 'presets', []);
  const initial = str(params, 'value', 'add $t0, $s1, $s2');
  analyse(initial, pc, labels); // a bad initial value is a lesson-data error

  const [text, setText] = useState(initial);
  const res = useMemo(() => {
    try {
      return { ok: analyse(text, pc, labels), error: null as string | null };
    } catch (e) {
      return { ok: null, error: (e as Error).message.replace(/^line 1: /, '') };
    }
  }, [text, pc, labels]);

  return (
    <Frame title={str(params, 'title', 'MIPS instruction encoder')} caption={typeof params.caption === 'string' ? params.caption : undefined}>
      <Field label="Instruction, or a 32-bit word in hex (0x…)" value={text} onChange={setText} error={res.error} />
      {presets.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <Button key={p} onClick={() => setText(p)}>
              <span className="font-mono">{p}</span>
            </Button>
          ))}
        </div>
      )}
      {Object.keys(labels).length > 0 && (
        <div className="text-[12px] text-ink-3">
          This instruction sits at {hex8(pc)}. Labels: {Object.entries(labels).map(([k, v]) => `${k} = ${hex8(v)}`).join(', ')}.
        </div>
      )}
      {res.ok && (
        <div className="space-y-3">
          {res.ok.words.length > 1 && <div className="text-[13px] text-ink-2">A pseudo-instruction: the assembler emits {res.ok.words.length} real instructions.</div>}
          {res.ok.words.map(({ word, basic }, k) => {
            const lay = fieldLayout(word);
            return (
              <div key={k} className="rounded-lg border border-line bg-surface-2 p-2.5">
                <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-[13px] font-semibold">{basic}</span>
                  <span className="text-[12px] text-ink-2">
                    {lay.format}-type · <span className="font-mono">{hex8(word)}</span>
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <div className="flex min-w-max font-mono text-[12px]">
                    {lay.fields.map((f, i) => (
                      <div key={f.name} className="flex flex-col items-center border-y border-r px-1.5 py-1 first:rounded-l first:border-l last:rounded-r" style={{ background: tint(FIELD_COLORS[i], 16), borderColor: tint(FIELD_COLORS[i], 60) }}>
                        <span className="text-[10.5px] text-ink-3">
                          {f.name} ({f.bits})
                        </span>
                        <span className="tracking-wider">{f.value.toString(2).padStart(f.bits, '0')}</span>
                        <span className="text-[11px] text-ink-2">{f.name === 'immediate' && f.value & 0x8000 ? `${f.value - 65536}` : f.value}
                          {['rs', 'rt', 'rd'].includes(f.name) ? ` (${REG_NAMES[f.value]})` : ''}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Frame>
  );
}

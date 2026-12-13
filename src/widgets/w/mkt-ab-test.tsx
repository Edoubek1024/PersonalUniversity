/**
 * mkt-ab-test: plan and read an A/B test of a rate (click-through or conversion rate).
 * "size" mode: the visitors (or impressions) each version needs to detect a relative lift with a
 * two-sided test, and how many days that takes. "test" mode: a pooled two-proportion z-test of
 * observed results, with the confidence interval for the difference. Formulas in kit/mkt-math.ts.
 *
 * Params:
 *   mode      "size" | "test"            starting mode                           default "size"
 *   modes     string[]                   modes offered (["size","test"] shows a switch)   default [mode]
 *   baseline  number   baseline rate, %                                          default 3
 *   lift      number   smallest relative lift worth detecting, %                 default 20
 *   alpha     number   significance level: 0.1, 0.05 or 0.01                     default 0.05
 *   power     number   0.8 or 0.9                                                default 0.8
 *   daily     number   visitors per day available to EACH version (0 hides days)  default 0
 *   unit      string   what is counted, e.g. "visitors" or "impressions"         default "visitors"
 *   nA, xA, nB, xB  number   observed trials and successes for test mode         default 2000, 60, 2000, 84
 *   title     string
 *   caption   string
 */
import { useState } from 'react';
import type { WidgetProps } from '../types';
import { num, oneOf, str, strArray } from '../kit/params';
import { Controls, Frame, Note, Readout, Segmented, Slider, Tex } from '../kit/controls';
import { NumField } from '../kit/gen-ui';
import { normInv, sampleSizePerArm, twoPropZTest } from '../kit/mkt-math';

const MODES = ['size', 'test'] as const;
type Mode = (typeof MODES)[number];
const int = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const pct = (x: number, d = 2) => `${(100 * x).toFixed(d)}%`;
const fmtP = (p: number) => (p < 0.0001 ? '< 0.0001' : p.toFixed(4));

export default function MktAbTest({ params }: WidgetProps) {
  const mode0 = oneOf(params, 'mode', MODES, 'size');
  const modes = strArray(params, 'modes', [mode0]);
  if (!modes.every((m) => (MODES as readonly string[]).includes(m))) throw new Error('parameter "modes" may contain only "size" and "test"');
  const [mode, setMode] = useState<Mode>(mode0);
  const title = str(params, 'title', mode0 === 'size' ? 'A/B test sample size' : 'Is the difference significant?');
  return (
    <Frame title={title} caption={typeof params.caption === 'string' ? params.caption : undefined}>
      {modes.length > 1 && (
        <Segmented
          label="Mode"
          options={(modes as Mode[]).map((m) => ({ value: m, label: m === 'size' ? 'Plan: sample size' : 'Read: significance' }))}
          value={mode}
          onChange={setMode}
        />
      )}
      {mode === 'size' ? <SizeView params={params} /> : <TestView params={params} />}
    </Frame>
  );
}

function readAlpha(params: Record<string, unknown>): string {
  const a = num(params, 'alpha', 0.05);
  if (![0.1, 0.05, 0.01].includes(a)) throw new Error('parameter "alpha" should be 0.1, 0.05 or 0.01');
  return String(a);
}

function SizeView({ params }: { params: Record<string, unknown> }) {
  const unit = str(params, 'unit', 'visitors');
  const b0 = num(params, 'baseline', 3);
  const l0 = num(params, 'lift', 20);
  const pw0 = num(params, 'power', 0.8);
  const daily0 = num(params, 'daily', 0);
  if (!(b0 > 0 && b0 < 50)) throw new Error('parameter "baseline" is a percentage between 0 and 50');
  if (!(l0 >= 1 && l0 <= 100)) throw new Error('parameter "lift" is a percentage from 1 to 100');
  if (![0.8, 0.9].includes(pw0)) throw new Error('parameter "power" should be 0.8 or 0.9');
  if (!(daily0 >= 0)) throw new Error('parameter "daily" must be zero or more');
  const [base, setBase] = useState(b0);
  const [lift, setLift] = useState(l0);
  const [alpha, setAlpha] = useState(readAlpha(params));
  const [power, setPower] = useState(String(pw0));
  const [daily, setDaily] = useState(daily0);
  const a = parseFloat(alpha);
  const pw = parseFloat(power);
  const p1 = base / 100;
  const p2 = p1 * (1 + lift / 100);
  const n = sampleSizePerArm(p1, lift / 100, a, pw);
  const za = normInv(1 - a / 2);
  const zb = normInv(pw);
  const days = daily > 0 ? Math.ceil(n / daily) : 0;
  const events = n * p1;

  return (
    <>
      <Controls cols={2}>
        <Slider label="Baseline rate (%)" value={base} min={0.2} max={20} step={0.1} onChange={setBase} format={(x) => `${x.toFixed(1)}%`} />
        <Slider label="Smallest relative lift worth detecting (%)" value={lift} min={1} max={100} step={1} onChange={setLift} format={(x) => `+${x}%`} />
      </Controls>
      <div className="flex flex-wrap items-end gap-4">
        <Segmented label="Significance level α" options={['0.1', '0.05', '0.01'].map((v) => ({ value: v, label: v }))} value={alpha} onChange={setAlpha} />
        <Segmented label="Power" options={['0.8', '0.9'].map((v) => ({ value: v, label: v }))} value={power} onChange={setPower} />
        <NumField label={`${unit} per day, each version`} value={daily} min={0} step={100} width="w-28" onChange={setDaily} />
      </div>
      <div className="overflow-x-auto text-center text-[14px]">
        <Tex display>{`n = \\frac{\\left(${za.toFixed(3)}\\sqrt{2\\bar p(1-\\bar p)} + ${zb.toFixed(3)}\\sqrt{p_1q_1+p_2q_2}\\right)^2}{(p_2-p_1)^2},\\quad p_1=${(100 * p1).toFixed(2)}\\%,\\ p_2=${(100 * p2).toFixed(2)}\\%`}</Tex>
      </div>
      <Controls cols={3}>
        <Readout label={`${unit} needed per version`} value={Number.isFinite(n) ? int.format(n) : '–'} tone="var(--plot-1)" />
        <Readout label={`Total ${unit} (both versions)`} value={Number.isFinite(n) ? int.format(2 * n) : '–'} />
        <Readout label="Expected conversions in the control" value={Number.isFinite(events) ? int.format(events) : '–'} />
        {daily > 0 && <Readout label="Days to reach the sample" value={Number.isFinite(days) ? int.format(days) : '–'} tone="var(--plot-4)" />}
      </Controls>
      <Note>
        {`To detect ${pct(p1)} → ${pct(p2)} (a +${lift}% relative lift) with α = ${alpha} and power ${power}, each version needs about ${int.format(n)} ${unit}. Halving the lift roughly quadruples the sample, because n grows like 1 / (p₂ − p₁)².`}
      </Note>
    </>
  );
}

function TestView({ params }: { params: Record<string, unknown> }) {
  const unit = str(params, 'unit', 'visitors');
  const init = { nA: num(params, 'nA', 2000), xA: num(params, 'xA', 60), nB: num(params, 'nB', 2000), xB: num(params, 'xB', 84) };
  if (!(init.nA > 0 && init.nB > 0 && init.xA >= 0 && init.xB >= 0 && init.xA <= init.nA && init.xB <= init.nB)) throw new Error('parameters need 0 ≤ xA ≤ nA and 0 ≤ xB ≤ nB with nA, nB > 0');
  const [v, setV] = useState(init);
  const [alpha, setAlpha] = useState(readAlpha(params));
  const a = parseFloat(alpha);
  const valid = v.nA > 0 && v.nB > 0 && v.xA <= v.nA && v.xB <= v.nB;
  const t = twoPropZTest(v.nA, v.xA, v.nB, v.xB, a);
  const sig = valid && t.p < a;
  const set = (k: keyof typeof init) => (x: number) => setV((o) => ({ ...o, [k]: Math.round(x) }));
  const conf = `${Math.round((1 - a) * 100)}%`;

  return (
    <>
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <div className="flex gap-2">
          <NumField label={`A: ${unit}`} value={v.nA} min={1} width="w-24" onChange={set('nA')} />
          <NumField label="A: conversions" value={v.xA} min={0} width="w-24" onChange={set('xA')} />
        </div>
        <div className="flex gap-2">
          <NumField label={`B: ${unit}`} value={v.nB} min={1} width="w-24" onChange={set('nB')} />
          <NumField label="B: conversions" value={v.xB} min={0} width="w-24" onChange={set('xB')} />
        </div>
        <Segmented label="Significance level α" options={['0.1', '0.05', '0.01'].map((x) => ({ value: x, label: x }))} value={alpha} onChange={setAlpha} />
      </div>
      {valid ? (
        <>
          <Controls cols={3}>
            <Readout label="Rate A" value={pct(t.pA)} tone="var(--plot-1)" />
            <Readout label="Rate B" value={pct(t.pB)} tone="var(--plot-2)" />
            <Readout label="Relative lift of B" value={Number.isFinite(t.lift) ? `${t.lift >= 0 ? '+' : ''}${(100 * t.lift).toFixed(1)}%` : '–'} />
            <Readout label="z statistic (pooled)" value={t.z.toFixed(3)} />
            <Readout label="Two-sided p-value" value={fmtP(t.p)} tone={sig ? 'var(--plot-3)' : undefined} />
            <Readout label={`${conf} CI for B − A (percentage points)`} value={`${(100 * t.ciLow).toFixed(2)} to ${(100 * t.ciHigh).toFixed(2)}`} />
          </Controls>
          <Note tone={sig ? 'good' : 'warn'}>
            {sig
              ? `p = ${fmtP(t.p)} < ${alpha}: a difference this large would be unusual if A and B truly converted at the same rate. The interval says the true gap could be as small as ${(100 * t.ciLow).toFixed(2)} points, so judge whether that is worth acting on. This verdict is only valid if the sample size was fixed in advance and you did not stop early because it looked good.`
              : `p = ${fmtP(t.p)} ≥ ${alpha}: the data are consistent with no difference. That is not proof that A and B are equal: the interval runs from ${(100 * t.ciLow).toFixed(2)} to ${(100 * t.ciHigh).toFixed(2)} points, so a real effect of that size could be hiding.`}
          </Note>
        </>
      ) : (
        <Note tone="warn">Conversions cannot exceed {unit}.</Note>
      )}
    </>
  );
}

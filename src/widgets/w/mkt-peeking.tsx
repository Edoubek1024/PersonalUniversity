/**
 * mkt-peeking: why checking an A/B test every day and stopping at the first "significant" result
 * inflates false positives. Simulates many tests where the true rates are known (an A/A test by
 * default, so every "winner" is false), looks at the data at equally spaced points, and reports
 * the share declared significant at the final look only versus at any look. Draws the p-value
 * path of the first 20 simulated tests against the α line. Simulation in kit/mkt-math.ts.
 *
 * Params:
 *   rate     number  true conversion rate of A, %                          default 3
 *   lift     number  true relative lift of B, % (0 = A/A test)              default 0
 *   n        number  planned visitors per version                          default 10000
 *   looks    number  how many times you check (1 = only at the end)         default 20
 *   alpha    number  significance level                                    default 0.05
 *   sims     number  simulated tests, 200 to 4000                          default 1000
 *   title    string                                                        default "Peeking: checking early and often"
 *   caption  string
 */
import { useMemo, useState } from 'react';
import type { WidgetProps } from '../types';
import { num, str } from '../kit/params';
import { Button, Controls, Frame, Note, Readout, Slider } from '../kit/controls';
import { Label, Plot, Poly, Segment } from '../kit/Plot';
import { simulatePeeking } from '../kit/mkt-math';

const int = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export default function MktPeeking({ params }: WidgetProps) {
  const rate0 = num(params, 'rate', 3);
  const lift0 = num(params, 'lift', 0);
  const n0 = num(params, 'n', 10000);
  const looks0 = num(params, 'looks', 20);
  const alpha = num(params, 'alpha', 0.05);
  const sims = Math.round(num(params, 'sims', 1000));
  if (!(rate0 > 0 && rate0 < 50)) throw new Error('parameter "rate" is a percentage between 0 and 50');
  if (!(lift0 >= 0 && lift0 <= 50)) throw new Error('parameter "lift" is a percentage from 0 to 50');
  if (!(n0 >= 500 && n0 <= 100000)) throw new Error('parameter "n" should be between 500 and 100000');
  if (!(looks0 >= 1 && looks0 <= 60)) throw new Error('parameter "looks" should be between 1 and 60');
  if (!(alpha > 0 && alpha < 0.5)) throw new Error('parameter "alpha" should be between 0 and 0.5');
  if (!(sims >= 200 && sims <= 4000)) throw new Error('parameter "sims" should be between 200 and 4000');

  const [rate, setRate] = useState(rate0);
  const [lift, setLift] = useState(lift0);
  const [n, setN] = useState(n0);
  const [looks, setLooks] = useState(looks0);
  const [seed, setSeed] = useState(12345);
  const res = useMemo(
    () => simulatePeeking({ pA: rate / 100, pB: (rate / 100) * (1 + lift / 100), nPerArm: n, looks, alpha, sims, seed }),
    [rate, lift, n, looks, alpha, sims, seed],
  );
  const aa = lift === 0;
  const L = Math.max(2, looks);

  return (
    <Frame
      title={str(params, 'title', 'Peeking: checking early and often')}
      caption={typeof params.caption === 'string' ? params.caption : undefined}
      actions={<Button onClick={() => setSeed((s) => (s * 1103515245 + 12345) % 2147483647)}>Run again</Button>}
    >
      <Controls cols={2}>
        <Slider label="True conversion rate of A (%)" value={rate} min={0.5} max={10} step={0.1} onChange={setRate} format={(x) => `${x.toFixed(1)}%`} />
        <Slider label="True lift of B (0 = identical versions)" value={lift} min={0} max={30} step={1} onChange={setLift} format={(x) => `+${x}%`} />
        <Slider label="Planned visitors per version" value={n} min={1000} max={40000} step={1000} onChange={setN} format={(x) => int.format(x)} />
        <Slider label="Number of looks at the data" value={looks} min={1} max={50} step={1} onChange={setLooks} format={(x) => `${x}`} />
      </Controls>
      <Plot view={[0, L, 0, 1]} aspect={0.45} minHeight={190} maxHeight={320} xLabel="look" yLabel="p-value" yStep={0.25} xStep={looks <= 10 ? 1 : 5} label={`p-value paths of 20 simulated tests over ${looks} looks`}>
        {res.paths.map((p, i) => {
          const pts: [number, number][] = p.map((y, k) => [looks === 1 ? L : k + 1, y]);
          const hit = p.some((y) => y < alpha);
          return pts.length > 1 ? (
            <Poly key={i} points={pts} color={hit ? 'var(--plot-2)' : 'var(--plot-1)'} width={1.25} opacity={hit ? 0.9 : 0.35} />
          ) : (
            <Segment key={i} x1={L - 0.1} y1={pts[0][1]} x2={L + 0.1} y2={pts[0][1]} color={hit ? 'var(--plot-2)' : 'var(--plot-1)'} width={2} />
          );
        })}
        <Segment x1={0} y1={alpha} x2={L} y2={alpha} color="var(--plot-4)" width={1.75} dash="5 4" />
        <Label x={0} y={alpha} dx={4} dy={-5} color="var(--plot-4)" size={11}>{`α = ${alpha}`}</Label>
      </Plot>
      <Controls cols={2}>
        <Readout label={aa ? 'False positive rate: judged once, at the end' : 'Power: judged once, at the end'} value={`${(100 * res.finalOnly).toFixed(1)}%`} tone="var(--plot-1)" />
        <Readout label={aa ? 'False positive rate: stop at the first significant look' : 'Declared a winner at some look'} value={`${(100 * res.anyLook).toFixed(1)}%`} tone="var(--plot-2)" />
      </Controls>
      <Note tone={aa && res.anyLook > 2 * alpha ? 'warn' : 'info'}>
        {aa
          ? `A and B are identical here, so every "winner" is false. Checked once, about ${(100 * alpha).toFixed(0)}% of tests cross the line by chance, as α promises. Stopping at the first of ${looks} looks that crosses it declares ${(100 * res.anyLook).toFixed(1)}% of identical pairs different. Red paths dipped below α at some point.`
          : `B really is ${lift}% better. Red paths crossed α at some look. Compare how often a single planned look detects it with how often some look does: early stopping also exaggerates the size of the lifts it reports.`}{' '}
        {`(${int.format(sims)} simulated tests.)`}
      </Note>
    </Frame>
  );
}

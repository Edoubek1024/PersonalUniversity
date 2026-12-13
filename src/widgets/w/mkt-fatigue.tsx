/**
 * mkt-fatigue: creative fatigue and frequency. A fixed audience sees a fixed daily budget's worth
 * of impressions at random; reach saturates, frequency climbs, and because each repeat view of the
 * same creative is less clickable, CTR falls and CPA rises. Refreshing the creative resets the
 * repeat count for the new ad. Model and its assumptions in kit/mkt-math.ts (fatigue).
 *
 * Params:
 *   audience   number  people the ad set can reach                         default 200000
 *   budget     number  daily budget                                        default 50
 *   cpm        number  cost per 1,000 impressions                          default 12
 *   ctr        number  CTR on a first view, %                               default 1.2
 *   decay      number  CTR multiplier per earlier view, 0.5 to 1           default 0.85
 *   cvr        number  purchases per click, %                               default 3
 *   days       number  days to simulate, 7 to 120                          default 60
 *   refresh    number  new creative every this many days (0 = never)       default 0
 *   metric     "cpa" | "ctr" | "frequency" | "reach"   plotted first       default "cpa"
 *   currency   string                                                      default "USD"
 *   title      string                                                      default "Creative fatigue and frequency"
 *   caption    string
 */
import { useState } from 'react';
import type { WidgetProps } from '../types';
import { num, oneOf, str } from '../kit/params';
import { Button, Controls, Frame, Note, Readout, Segmented, Slider } from '../kit/controls';
import { Plot, Poly, Segment } from '../kit/Plot';
import { fatigue } from '../kit/mkt-math';
import { niceStep } from '../kit/num';

const METRICS = ['cpa', 'ctr', 'frequency', 'reach'] as const;
type Metric = (typeof METRICS)[number];
const int = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export default function MktFatigue({ params }: WidgetProps) {
  const cur = str(params, 'currency', 'USD');
  const d = {
    audience: num(params, 'audience', 200000),
    budget: num(params, 'budget', 50),
    cpm: num(params, 'cpm', 12),
    ctr: num(params, 'ctr', 1.2),
    decay: num(params, 'decay', 0.85),
    cvr: num(params, 'cvr', 3),
    days: Math.round(num(params, 'days', 60)),
    refresh: Math.round(num(params, 'refresh', 0)),
  };
  if (!(d.audience >= 1000 && d.budget > 0 && d.cpm > 0)) throw new Error('parameters "audience" (at least 1000), "budget" and "cpm" must be positive');
  if (!(d.ctr > 0 && d.ctr < 20 && d.cvr > 0 && d.cvr < 50)) throw new Error('parameters "ctr" and "cvr" are percentages');
  if (!(d.decay >= 0.5 && d.decay <= 1)) throw new Error('parameter "decay" should be between 0.5 and 1');
  if (!(d.days >= 7 && d.days <= 120)) throw new Error('parameter "days" should be between 7 and 120');
  if (!(d.refresh >= 0 && d.refresh <= 60)) throw new Error('parameter "refresh" should be between 0 and 60');

  const [v, setV] = useState(d);
  const [metric, setMetric] = useState<Metric>(oneOf(params, 'metric', METRICS, 'cpa'));
  const set = (k: keyof typeof d) => (x: number) => setV((o) => ({ ...o, [k]: x }));
  const rows = fatigue({ audience: v.audience, dailyBudget: v.budget, cpm: v.cpm, ctr0: v.ctr / 100, decay: v.decay, cvr: v.cvr / 100, days: v.days, refreshEvery: v.refresh });
  const last = rows[rows.length - 1];
  const first = rows[0];
  const totalConv = rows.reduce((s, r) => s + r.conversions, 0);
  const blended = (v.budget * v.days) / totalConv;

  const val = (r: (typeof rows)[number]) => (metric === 'cpa' ? r.cpa : metric === 'ctr' ? 100 * r.ctr : metric === 'frequency' ? r.frequency : (100 * r.reach) / v.audience);
  const ys = rows.map(val).filter(Number.isFinite);
  const yMax = Math.max(...ys) * 1.12 || 1;
  const pts: [number, number][] = rows.map((r) => [r.day, val(r)]);
  const yLabel = metric === 'cpa' ? `daily CPA (${cur})` : metric === 'ctr' ? 'daily CTR (%)' : metric === 'frequency' ? 'average frequency' : 'reach (% of audience)';
  const money = (x: number) => (Number.isFinite(x) ? `${cur} ${x.toFixed(2)}` : '–');

  return (
    <Frame title={str(params, 'title', 'Creative fatigue and frequency')} caption={typeof params.caption === 'string' ? params.caption : undefined} actions={<Button onClick={() => setV(d)}>Reset</Button>}>
      <Controls cols={2}>
        <Slider label="Audience size (people)" value={v.audience} min={10000} max={2000000} step={10000} onChange={set('audience')} format={(x) => int.format(x)} />
        <Slider label={`Daily budget (${cur})`} value={v.budget} min={5} max={1000} step={5} onChange={set('budget')} format={(x) => int.format(x)} />
        <Slider label="CTR on a first view (%)" value={v.ctr} min={0.2} max={4} step={0.05} onChange={set('ctr')} format={(x) => `${x.toFixed(2)}%`} />
        <Slider label="CTR kept on each repeat view" value={v.decay} min={0.5} max={1} step={0.01} onChange={set('decay')} format={(x) => `${Math.round(100 * x)}%`} />
        <Slider label="New creative every … days (0 = never)" value={v.refresh} min={0} max={60} step={1} onChange={set('refresh')} format={(x) => (x === 0 ? 'never' : `${x}`)} />
        <Slider label="Days" value={v.days} min={7} max={120} step={1} onChange={set('days')} format={(x) => `${x}`} />
      </Controls>
      <Segmented
        label="Plot"
        options={[
          { value: 'cpa', label: 'CPA' },
          { value: 'ctr', label: 'CTR' },
          { value: 'frequency', label: 'Frequency' },
          { value: 'reach', label: 'Reach' },
        ]}
        value={metric}
        onChange={setMetric}
      />
      <Plot view={[0, v.days + 1, 0, yMax]} aspect={0.45} minHeight={190} maxHeight={320} xLabel="day" yLabel={yLabel} yStep={niceStep(yMax, 5)} label={`${yLabel} by day`}>
        <Poly points={pts} color="var(--plot-1)" width={2.25} />
        {v.refresh > 0 && rows.filter((r) => r.day > 1 && (r.day - 1) % v.refresh === 0).map((r) => <Segment key={r.day} x1={r.day} y1={0} x2={r.day} y2={yMax} color="var(--plot-3)" dash="3 4" width={1} />)}
      </Plot>
      <Controls cols={3}>
        <Readout label={`Daily CPA: day 1 → day ${v.days}`} value={`${money(first.cpa)} → ${money(last.cpa)}`} tone="var(--plot-2)" />
        <Readout label={`CTR: day 1 → day ${v.days}`} value={`${(100 * first.ctr).toFixed(2)}% → ${(100 * last.ctr).toFixed(2)}%`} />
        <Readout label="Average frequency at the end" value={last.frequency.toFixed(2)} />
        <Readout label="Reach at the end" value={`${int.format(last.reach)} (${((100 * last.reach) / v.audience).toFixed(0)}%)`} />
        <Readout label="Purchases over the period" value={totalConv.toFixed(1)} />
        <Readout label="Blended CPA over the period" value={money(blended)} tone="var(--plot-1)" />
      </Controls>
      <Note>
        {`Spend buys ${int.format(first.impressions)} impressions a day in an audience of ${int.format(v.audience)}. Dashed lines mark creative refreshes. The model holds CPM fixed; real auctions usually get more expensive as an audience is used up, so late-period costs here are optimistic.`}
      </Note>
    </Frame>
  );
}

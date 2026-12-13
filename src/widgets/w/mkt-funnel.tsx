/**
 * mkt-funnel: the paid-media metric chain. Budget and CPM give impressions, frequency gives reach,
 * CTR gives link clicks, conversion rate gives purchases, and order value and margin give revenue,
 * ROAS and profit after ad spend, compared with the break-even CPA and ROAS. The arithmetic is in
 * kit/mkt-math.ts.
 *
 * Params (rates are percentages):
 *   budget     number  ad spend for the period                 default 1500
 *   cpm        number  cost per 1,000 impressions              default 12
 *   ctr        number  link click-through rate, %              default 1
 *   cvr        number  purchases per link click, %             default 3
 *   aov        number  average order value                     default 40
 *   margin     number  contribution margin before ads, %       default 60
 *   frequency  number  average impressions per person reached  default 2.5
 *   currency   string  label for money                         default "USD"
 *   title      string                                          default "The metric chain: from budget to profit"
 *   caption    string
 */
import { useState } from 'react';
import type { WidgetProps } from '../types';
import { num, str } from '../kit/params';
import { Button, Controls, Frame, Note, Readout, Slider } from '../kit/controls';
import { funnel } from '../kit/mkt-math';

const int = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const one = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });

export default function MktFunnel({ params }: WidgetProps) {
  const cur = str(params, 'currency', 'USD');
  const d = {
    budget: num(params, 'budget', 1500),
    cpm: num(params, 'cpm', 12),
    ctr: num(params, 'ctr', 1),
    cvr: num(params, 'cvr', 3),
    aov: num(params, 'aov', 40),
    margin: num(params, 'margin', 60),
    frequency: num(params, 'frequency', 2.5),
  };
  if (!(d.budget > 0 && d.cpm > 0 && d.aov > 0)) throw new Error('parameters "budget", "cpm" and "aov" must be positive');
  if (!(d.ctr > 0 && d.ctr <= 100 && d.cvr > 0 && d.cvr <= 100)) throw new Error('parameters "ctr" and "cvr" are percentages between 0 and 100');
  if (!(d.margin > 0 && d.margin < 100)) throw new Error('parameter "margin" is a percentage between 0 and 100');
  if (!(d.frequency >= 1)) throw new Error('parameter "frequency" must be at least 1');

  const [v, setV] = useState(d);
  const set = (k: keyof typeof d) => (x: number) => setV((o) => ({ ...o, [k]: x }));
  const r = funnel({ budget: v.budget, cpm: v.cpm, ctr: v.ctr / 100, cvr: v.cvr / 100, aov: v.aov, margin: v.margin / 100, frequency: v.frequency });
  const money = (x: number, digits = 2) => (Number.isFinite(x) ? `${cur} ${x.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}` : '–');

  const stages = [
    { name: 'Impressions', value: r.impressions, color: 'var(--plot-1)' },
    { name: 'People reached', value: r.reach, color: 'var(--plot-5)' },
    { name: 'Link clicks', value: r.clicks, color: 'var(--plot-3)' },
    { name: 'Purchases', value: r.conversions, color: 'var(--plot-4)' },
  ];
  const top = Math.log10(Math.max(10, r.impressions)) + 0.2;
  // Leave room after the longest bar for its number label.
  const width = (x: number) => `${Math.max(2, (72 * Math.log10(Math.max(1, x) + 1)) / top)}%`;
  const profitable = r.profit >= 0;

  return (
    <Frame
      title={str(params, 'title', 'The metric chain: from budget to profit')}
      caption={typeof params.caption === 'string' ? params.caption : undefined}
      actions={<Button onClick={() => setV(d)}>Reset</Button>}
    >
      <Controls cols={2}>
        <Slider label={`Budget (${cur})`} value={v.budget} min={100} max={20000} step={100} onChange={set('budget')} format={(x) => int.format(x)} />
        <Slider label={`CPM (${cur} per 1,000 impressions)`} value={v.cpm} min={1} max={60} step={0.5} onChange={set('cpm')} format={(x) => x.toFixed(2)} />
        <Slider label="Link CTR (%)" value={v.ctr} min={0.1} max={5} step={0.05} onChange={set('ctr')} format={(x) => `${x.toFixed(2)}%`} />
        <Slider label="Conversion rate, click to purchase (%)" value={v.cvr} min={0.2} max={15} step={0.1} onChange={set('cvr')} format={(x) => `${x.toFixed(1)}%`} />
        <Slider label={`Average order value (${cur})`} value={v.aov} min={5} max={300} step={1} onChange={set('aov')} format={(x) => int.format(x)} />
        <Slider label="Contribution margin before ads (%)" value={v.margin} min={5} max={95} step={1} onChange={set('margin')} format={(x) => `${x}%`} />
        <Slider label="Average frequency" value={v.frequency} min={1} max={10} step={0.1} onChange={set('frequency')} format={(x) => x.toFixed(1)} />
      </Controls>

      <div className="space-y-1.5" role="list" aria-label="Funnel stages">
        {stages.map((s) => (
          <div key={s.name} role="listitem" className="grid grid-cols-[7.5rem_1fr] items-center gap-2 text-[13px] sm:grid-cols-[9rem_1fr]">
            <span className="text-ink-2">{s.name}</span>
            <div className="flex min-w-0 items-center gap-2">
              <div className="h-4 shrink-0 rounded" style={{ width: width(s.value), background: s.color, opacity: 0.85 }} />
              <span className="font-mono tabular-nums">{s.value >= 100 ? int.format(s.value) : one.format(s.value)}</span>
            </div>
          </div>
        ))}
        <div className="text-[11px] text-ink-3">Bar lengths use a log scale: each stage is usually a small fraction of the one above.</div>
      </div>

      <Controls cols={3}>
        <Readout label="CPC (cost per link click)" value={money(r.cpc)} />
        <Readout label="CPA (cost per purchase)" value={money(r.cpa)} tone={r.cpa <= r.breakEvenCpa ? 'var(--plot-3)' : 'var(--plot-2)'} />
        <Readout label="Break-even CPA = AOV × margin" value={money(r.breakEvenCpa)} />
        <Readout label="Revenue" value={money(r.revenue, 0)} />
        <Readout label="ROAS = revenue / spend" value={Number.isFinite(r.roas) ? r.roas.toFixed(2) : '–'} tone={r.roas >= r.breakEvenRoas ? 'var(--plot-3)' : 'var(--plot-2)'} />
        <Readout label="Break-even ROAS = 1 / margin" value={r.breakEvenRoas.toFixed(2)} />
        <Readout label="Contribution before ads" value={money(r.contribution, 0)} />
        <Readout label="Profit after ad spend" value={money(r.profit, 0)} tone={profitable ? 'var(--plot-3)' : 'var(--plot-2)'} />
        <Readout label="Cost per 1,000 people reached" value={money((v.budget / r.reach) * 1000)} />
      </Controls>
      <Note tone={profitable ? 'good' : 'warn'}>
        {profitable
          ? `Each purchase costs ${money(r.cpa)} against ${money(r.breakEvenCpa)} of contribution, so the campaign makes ${money(r.profit, 0)} on first orders.`
          : `Each purchase costs ${money(r.cpa)} but brings only ${money(r.breakEvenCpa)} of contribution, so first orders lose ${money(-r.profit, 0)}. Repeat purchases may still justify it; see the lesson on lifetime value.`}
      </Note>
    </Frame>
  );
}

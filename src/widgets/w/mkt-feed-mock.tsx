/**
 * mkt-feed-mock: a generic, unbranded mock-up of a sponsored post in a social feed, or of a
 * search ad, for drafting copy against length limits. Feed mode shows how primary text is cut
 * off before a "See more" link at an adjustable character limit, counts characters against
 * recommendations passed in as parameters, and frames the creative at 1:1, 4:5 or 9:16 (with the
 * bottom band that full-screen placements cover with interface shaded). Search mode assembles a
 * text ad from up to three headlines and two descriptions and flags anything over the limits.
 *
 * Params:
 *   mode         "feed" | "search"                                   default "feed"
 *   brand        string   page or advertiser name                     default "Fernway"
 *   text         string   primary text (feed)                         default a Fernway example
 *   headline     string   headline under the image (feed)             default "Refillable spray kit"
 *   cta          string   button label                                default "Shop now"
 *   imageText    string   words shown on the creative                 default "No more plastic spray bottles"
 *   ratio        "1:1" | "4:5" | "9:16"                               default "4:5"
 *   visible      number   characters shown before "See more"          default 125
 *   textRange    number[] recommended primary text length [min, max]  default [50, 150]
 *   headlineMax  number   recommended headline length                 default 27
 *   safeZone     number   % of a 9:16 frame to keep clear at the bottom   default 35
 *   url          string   display URL (search)                        default "fernway.example"
 *   headlines    string[] up to 3 headlines (search)
 *   descriptions string[] up to 2 descriptions (search)
 *   headlineLimit number  search headline limit                       default 30
 *   descLimit    number   search description limit                    default 90
 *   title        string
 *   caption      string
 */
import { useId, useState } from 'react';
import type { WidgetProps } from '../types';
import { num, numArray, oneOf, str, strArray } from '../kit/params';
import { Controls, Frame, Note, Segmented, Slider } from '../kit/controls';
import { charCount, truncateText } from '../kit/mkt-math';

const RATIOS = ['1:1', '4:5', '9:16'] as const;
type Ratio = (typeof RATIOS)[number];
const CTAS = ['Shop now', 'Learn more', 'Sign up', 'Get offer', 'Order now', 'Subscribe'];

function Field({ label, value, onChange, count, limit, min, area, maxLength = 400 }: { label: string; value: string; onChange: (v: string) => void; count: number; limit?: number; min?: number; area?: boolean; maxLength?: number }) {
  const id = useId();
  const over = limit !== undefined && count > limit;
  const under = min !== undefined && count < min;
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
        <label htmlFor={id} className="text-ink-2">
          {label}
        </label>
        <span className={`font-mono text-xs tabular-nums ${over ? 'text-rose-600 dark:text-rose-300' : under ? 'text-amber-700 dark:text-amber-300' : 'text-ink-3'}`}>
          {count}
          {limit !== undefined ? ` / ${min !== undefined ? `${min}–` : ''}${limit}` : ''}
        </span>
      </div>
      {area ? (
        <textarea id={id} value={value} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} rows={3} className="input w-full resize-y text-[13px]" />
      ) : (
        <input id={id} value={value} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} className="input w-full text-[13px]" />
      )}
    </div>
  );
}

export default function MktFeedMock({ params }: WidgetProps) {
  const mode = oneOf(params, 'mode', ['feed', 'search'] as const, 'feed');
  return (
    <Frame title={str(params, 'title', mode === 'feed' ? 'Feed ad mock-up' : 'Search ad mock-up')} caption={typeof params.caption === 'string' ? params.caption : undefined}>
      {mode === 'feed' ? <FeedView params={params} /> : <SearchView params={params} />}
    </Frame>
  );
}

function FeedView({ params }: { params: Record<string, unknown> }) {
  const [brand, setBrand] = useState(str(params, 'brand', 'Fernway'));
  const [text, setText] = useState(
    str(params, 'text', 'Your countertop spray, minus the plastic. One glass bottle for life, tablets that dissolve in tap water, and refills that arrive in a letterbox-sized envelope. Streak-free on glass, safe on sealed stone.'),
  );
  const [headline, setHeadline] = useState(str(params, 'headline', 'Refillable spray kit'));
  const [cta, setCta] = useState(str(params, 'cta', 'Shop now'));
  const [imageText, setImageText] = useState(str(params, 'imageText', 'No more plastic spray bottles'));
  const [ratio, setRatio] = useState<Ratio>(oneOf(params, 'ratio', RATIOS, '4:5'));
  const [visible, setVisible] = useState(num(params, 'visible', 125));
  const range = numArray(params, 'textRange', [50, 150]);
  if (range.length !== 2 || !(range[0] < range[1])) throw new Error('parameter "textRange" should be [min, max] with min < max');
  const headlineMax = num(params, 'headlineMax', 27);
  const safe = num(params, 'safeZone', 35);
  if (!(safe >= 0 && safe <= 60)) throw new Error('parameter "safeZone" should be a percentage from 0 to 60');
  const [open, setOpen] = useState(false);

  const t = truncateText(text, visible);
  const [w, h] = ratio.split(':').map(Number);
  const textN = charCount(text);
  const headN = charCount(headline);
  const ctas = CTAS.includes(cta) ? CTAS : [cta, ...CTAS];

  return (
    <>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
        <div className="space-y-3">
          <Field label="Primary text" value={text} onChange={(x) => { setText(x); setOpen(false); }} count={textN} min={range[0]} limit={range[1]} area maxLength={2000} />
          <Field label="Headline" value={headline} onChange={setHeadline} count={headN} limit={headlineMax} maxLength={120} />
          <Field label="Words on the image" value={imageText} onChange={setImageText} count={charCount(imageText)} maxLength={120} />
          <Field label="Page name" value={brand} onChange={setBrand} count={charCount(brand)} maxLength={40} />
          <Segmented label="Button" options={ctas.map((c) => ({ value: c, label: c }))} value={cta} onChange={setCta} />
          <Segmented label="Aspect ratio" options={RATIOS.map((r) => ({ value: r, label: r }))} value={ratio} onChange={setRatio} />
          <Controls cols={1}>
            <Slider label="Characters shown before “See more”" value={visible} min={40} max={300} step={5} onChange={(x) => { setVisible(x); setOpen(false); }} format={(x) => `${x}`} />
          </Controls>
        </div>

        <div className="mx-auto w-full max-w-[20rem] overflow-hidden rounded-xl border border-line bg-surface text-[13px] shadow-sm" aria-label="Preview of the ad">
          <div className="flex items-center gap-2 px-3 py-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent" aria-hidden>
              {(brand.trim()[0] ?? '?').toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="truncate font-semibold">{brand || 'Page name'}</div>
              <div className="text-[11px] text-ink-3">Sponsored</div>
            </div>
          </div>
          <div className="whitespace-pre-wrap px-3 pb-2 leading-5 [overflow-wrap:anywhere]">
            {open || !t.truncated ? text : t.shown}
            {t.truncated && !open && (
              <>
                {'… '}
                <button type="button" className="font-medium text-ink-3 hover:underline" onClick={() => setOpen(true)}>
                  See more
                </button>
              </>
            )}
          </div>
          <div className="relative w-full overflow-hidden bg-gradient-to-br from-emerald-200/70 via-sky-200/60 to-indigo-200/70 dark:from-emerald-900/50 dark:via-sky-900/40 dark:to-indigo-900/50" style={{ aspectRatio: `${w} / ${h}` }}>
            <div className="absolute inset-x-0 top-[12%] px-4 text-center text-base font-bold leading-tight text-ink [overflow-wrap:anywhere]">{imageText}</div>
            <div className="absolute left-1/2 top-1/2 h-[28%] w-[22%] -translate-x-1/2 -translate-y-1/3 rounded-t-[40%] rounded-b-lg border-2 border-ink/40 bg-surface/60" aria-hidden />
            {ratio === '9:16' && safe > 0 && (
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-center bg-rose-500/20 pb-1 text-[10px] font-medium text-rose-800 dark:text-rose-200" style={{ height: `${safe}%` }}>
                interface covers this band in full-screen placements
              </div>
            )}
          </div>
          <div className="flex items-center justify-between gap-2 bg-surface-2 px-3 py-2">
            <div className="min-w-0">
              <div className="text-[11px] uppercase text-ink-3">{brand ? `${brand.toLowerCase().replace(/\s+/g, '')}.example` : 'example.com'}</div>
              <div className="truncate font-semibold" title={headline}>
                {headline}
              </div>
            </div>
            <span className="shrink-0 rounded-md bg-surface px-2.5 py-1 text-xs font-semibold ring-1 ring-line">{cta}</span>
          </div>
        </div>
      </div>
      <Note tone={t.truncated ? 'warn' : 'good'}>
        {t.truncated
          ? `Only the first ${charCount(t.shown)} of ${textN} characters show before “See more”. Read just that part: does it carry the hook and the reason to care on its own? The real cut-off depends on the device, the placement and line breaks, so treat the slider as a what-if.`
          : `All ${textN} characters fit at this limit. Try a smaller limit to see what a narrow phone or a different placement would show.`}
        {headN > headlineMax ? ` The headline is ${headN} characters, over the ${headlineMax} recommended here, so it may be cut off with an ellipsis.` : ''}
      </Note>
    </>
  );
}

function SearchView({ params }: { params: Record<string, unknown> }) {
  const hl = num(params, 'headlineLimit', 30);
  const dl = num(params, 'descLimit', 90);
  const h0 = strArray(params, 'headlines', ['Refillable Cleaning Spray', 'Glass Bottle, Plastic-Free', 'Refills Ship in an Envelope']);
  const d0 = strArray(params, 'descriptions', ['One glass bottle for life. Tablets dissolve in tap water. Starter kit with 3 cleaners.', 'Refill packs from USD 18. Free returns within 30 days.']);
  if (h0.length < 1 || h0.length > 3 || d0.length < 1 || d0.length > 2) throw new Error('parameters "headlines" (1-3) and "descriptions" (1-2) have the wrong length');
  const [url, setUrl] = useState(str(params, 'url', 'fernway.example'));
  const [heads, setHeads] = useState(h0);
  const [descs, setDescs] = useState(d0);
  const overH = heads.filter((x) => charCount(x) > hl).length;
  const overD = descs.filter((x) => charCount(x) > dl).length;

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          {heads.map((x, i) => (
            <Field key={`h${i}`} label={`Headline ${i + 1}`} value={x} onChange={(v) => setHeads((a) => a.map((y, j) => (j === i ? v : y)))} count={charCount(x)} limit={hl} maxLength={80} />
          ))}
          {descs.map((x, i) => (
            <Field key={`d${i}`} label={`Description ${i + 1}`} value={x} onChange={(v) => setDescs((a) => a.map((y, j) => (j === i ? v : y)))} count={charCount(x)} limit={dl} area maxLength={200} />
          ))}
          <Field label="Display URL" value={url} onChange={setUrl} count={charCount(url)} maxLength={60} />
        </div>
        <div className="self-start rounded-xl border border-line bg-surface p-3 text-[13px] shadow-sm" aria-label="Preview of the search ad">
          <div className="text-[11px] font-semibold text-ink-2">Sponsored</div>
          <div className="text-[12px] text-ink-3 [overflow-wrap:anywhere]">https://{url}</div>
          <div className="mt-0.5 text-[16px] leading-snug text-accent [overflow-wrap:anywhere]">{heads.filter(Boolean).join(' | ')}</div>
          <div className="mt-1 leading-5 text-ink-2 [overflow-wrap:anywhere]">{descs.filter(Boolean).join(' ')}</div>
        </div>
      </div>
      <Note tone={overH || overD ? 'warn' : 'good'}>
        {overH || overD
          ? `${overH ? `${overH} headline(s) over ${hl} characters. ` : ''}${overD ? `${overD} description(s) over ${dl} characters. ` : ''}The platform will not accept text over the limit.`
          : `Everything fits the ${hl}-character headline and ${dl}-character description limits used here. The platform assembles headlines and descriptions in different orders, so each must make sense on its own and next to any other.`}
      </Note>
    </>
  );
}

/**
 * Arithmetic for the marketing and advertising course: the paid-media metric chain, A/B test
 * sample sizes and significance, a peeking (optional stopping) simulation and a simple
 * creative-fatigue model. Pure functions, no React, so they can be unit-tested with `npx tsx`.
 *
 * Conventions used by the lessons:
 * - CTR is link clicks / impressions, CVR is purchases / link clicks, both as fractions here.
 * - Contribution margin is the share of revenue left after product, packaging, shipping and
 *   payment fees, before advertising. Break-even CPA = AOV x margin; break-even ROAS = 1 / margin.
 * - Sample size per arm (two-sided test of two proportions, no continuity correction):
 *     n = (z_{1-a/2} sqrt(2 pbar (1 - pbar)) + z_{power} sqrt(p1 q1 + p2 q2))^2 / (p2 - p1)^2
 *   with pbar = (p1 + p2) / 2.
 * - Significance: pooled two-proportion z-test; the confidence interval for the difference uses
 *   the unpooled standard error.
 */

/* ------------------------------------------------------------ the metric chain ------------------------------------------------------------ */

export interface FunnelInput {
  /** Ad spend, in currency units. */
  budget: number;
  /** Cost per 1,000 impressions. */
  cpm: number;
  /** Link click-through rate, as a fraction (0.01 = 1%). */
  ctr: number;
  /** Conversion rate from link click to purchase, as a fraction. */
  cvr: number;
  /** Average order value. */
  aov: number;
  /** Contribution margin before advertising, as a fraction of revenue. */
  margin: number;
  /** Average frequency (impressions per person reached). */
  frequency: number;
}

export interface FunnelResult {
  impressions: number;
  reach: number;
  clicks: number;
  conversions: number;
  cpc: number;
  cpa: number;
  revenue: number;
  roas: number;
  contribution: number;
  /** Contribution after ad spend. */
  profit: number;
  breakEvenCpa: number;
  breakEvenRoas: number;
}

export function funnel(f: FunnelInput): FunnelResult {
  const impressions = (f.budget / f.cpm) * 1000;
  const reach = impressions / f.frequency;
  const clicks = impressions * f.ctr;
  const conversions = clicks * f.cvr;
  const revenue = conversions * f.aov;
  const contribution = revenue * f.margin;
  return {
    impressions,
    reach,
    clicks,
    conversions,
    cpc: clicks > 0 ? f.budget / clicks : Infinity,
    cpa: conversions > 0 ? f.budget / conversions : Infinity,
    revenue,
    roas: f.budget > 0 ? revenue / f.budget : 0,
    contribution,
    profit: contribution - f.budget,
    breakEvenCpa: f.aov * f.margin,
    breakEvenRoas: f.margin > 0 ? 1 / f.margin : Infinity,
  };
}

/* ------------------------------------------------------------ normal distribution ------------------------------------------------------------ */

/** Standard normal CDF via the Numerical Recipes erfc approximation (fractional error < 1.2e-7). */
export function normCdf(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.5 * x);
  const y =
    t *
    Math.exp(
      -x * x -
        1.26551223 +
        t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))),
    );
  // y = erfc(|z| / sqrt 2); P(Z > |z|) = y / 2.
  return z >= 0 ? 1 - y / 2 : y / 2;
}

/** Inverse standard normal CDF (Acklam's algorithm, relative error < 1.2e-9). */
export function normInv(p: number): number {
  if (!(p > 0 && p < 1)) {
    if (p === 0) return -Infinity;
    if (p === 1) return Infinity;
    return NaN;
  }
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const lo = 0.02425;
  if (p < lo) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p > 1 - lo) {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  const q = p - 0.5;
  const r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

/* ------------------------------------------------------------ A/B tests ------------------------------------------------------------ */

/**
 * Visitors (or impressions) needed in EACH arm to detect a change from rate p1 to p1 (1 + lift)
 * with a two-sided test at level alpha and the given power. Returns Infinity when lift is 0.
 */
export function sampleSizePerArm(p1: number, lift: number, alpha = 0.05, power = 0.8): number {
  const p2 = p1 * (1 + lift);
  if (!(p1 > 0 && p1 < 1 && p2 > 0 && p2 < 1) || p1 === p2) return Infinity;
  const za = normInv(1 - alpha / 2);
  const zb = normInv(power);
  const pbar = (p1 + p2) / 2;
  const num = za * Math.sqrt(2 * pbar * (1 - pbar)) + zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2));
  return Math.ceil((num * num) / ((p2 - p1) * (p2 - p1)));
}

export interface ZTest {
  pA: number;
  pB: number;
  /** Relative lift of B over A, (pB - pA) / pA. */
  lift: number;
  z: number;
  /** Two-sided p-value. */
  p: number;
  /** Confidence interval for pB - pA at level 1 - alpha (unpooled SE). */
  ciLow: number;
  ciHigh: number;
}

/** Pooled two-proportion z-test: nA trials with xA successes against nB with xB. */
export function twoPropZTest(nA: number, xA: number, nB: number, xB: number, alpha = 0.05): ZTest {
  const pA = xA / nA;
  const pB = xB / nB;
  const pooled = (xA + xB) / (nA + nB);
  const se0 = Math.sqrt(pooled * (1 - pooled) * (1 / nA + 1 / nB));
  const z = se0 > 0 ? (pB - pA) / se0 : 0;
  const p = 2 * (1 - normCdf(Math.abs(z)));
  const se = Math.sqrt((pA * (1 - pA)) / nA + (pB * (1 - pB)) / nB);
  const zc = normInv(1 - alpha / 2);
  return { pA, pB, lift: pA > 0 ? (pB - pA) / pA : NaN, z, p, ciLow: pB - pA - zc * se, ciHigh: pB - pA + zc * se };
}

/* ------------------------------------------------------------ peeking simulation ------------------------------------------------------------ */

/** Small fast seeded PRNG (mulberry32). Returns a function giving uniforms in [0, 1). */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A standard normal draw (Box-Muller). */
function gauss(u: () => number): number {
  let x = u();
  while (x <= 1e-300) x = u();
  return Math.sqrt(-2 * Math.log(x)) * Math.cos(2 * Math.PI * u());
}

/**
 * A binomial(n, p) draw: exact inversion when n p (1 - p) is small, a rounded normal
 * approximation otherwise (accurate enough for a teaching simulation).
 */
export function binomial(n: number, p: number, u: () => number): number {
  if (n <= 0 || p <= 0) return 0;
  if (p >= 1) return n;
  const v = n * p * (1 - p);
  if (v > 40) return Math.min(n, Math.max(0, Math.round(n * p + Math.sqrt(v) * gauss(u))));
  const q = 1 - p;
  const ratio = p / q;
  let pmf = Math.pow(q, n);
  let cdf = pmf;
  const r = u();
  let k = 0;
  while (r > cdf && k < n) {
    pmf *= (ratio * (n - k)) / (k + 1);
    k++;
    cdf += pmf;
  }
  return k;
}

export interface PeekInput {
  /** True conversion rate of A. */
  pA: number;
  /** True conversion rate of B (equal to pA for an A/A test). */
  pB: number;
  /** Planned visitors per arm. */
  nPerArm: number;
  /** Number of equally spaced looks at the data (1 = only at the end). */
  looks: number;
  alpha: number;
  sims: number;
  seed: number;
}

export interface PeekResult {
  /** Share of simulated tests declared significant at the final look only. */
  finalOnly: number;
  /** Share declared significant at ANY look (stopping at the first significant one). */
  anyLook: number;
  /** For the first few simulations, the p-value path over the looks (for drawing). */
  paths: number[][];
}

export function simulatePeeking(s: PeekInput): PeekResult {
  const u = rng(s.seed);
  const looks = Math.max(1, Math.floor(s.looks));
  const per = Math.max(1, Math.floor(s.nPerArm / looks));
  let fin = 0;
  let any = 0;
  const paths: number[][] = [];
  for (let i = 0; i < s.sims; i++) {
    let nA = 0;
    let nB = 0;
    let xA = 0;
    let xB = 0;
    let hit = false;
    let lastP = 1;
    const path: number[] = [];
    for (let k = 0; k < looks; k++) {
      xA += binomial(per, s.pA, u);
      xB += binomial(per, s.pB, u);
      nA += per;
      nB += per;
      const t = twoPropZTest(nA, xA, nB, xB, s.alpha);
      lastP = xA + xB === 0 ? 1 : t.p;
      if (i < 20) path.push(lastP);
      if (lastP < s.alpha) hit = true;
    }
    if (hit) any++;
    if (lastP < s.alpha) fin++;
    if (i < 20) paths.push(path);
  }
  return { finalOnly: fin / s.sims, anyLook: any / s.sims, paths };
}

/* ------------------------------------------------------------ creative fatigue ------------------------------------------------------------ */

export interface FatigueInput {
  /** People in the audience the ad can reach. */
  audience: number;
  dailyBudget: number;
  cpm: number;
  /** CTR on a person's first view of this creative, as a fraction. */
  ctr0: number;
  /** CTR multiplier for each earlier view of the same creative (0.8 = each repeat is 20% less clickable). */
  decay: number;
  /** Purchases per click, as a fraction. */
  cvr: number;
  days: number;
  /** Launch a fresh creative every this many days (0 = never). */
  refreshEvery: number;
}

export interface FatigueDay {
  day: number;
  impressions: number;
  /** People reached so far (any creative). */
  reach: number;
  /** Average impressions per person reached so far. */
  frequency: number;
  ctr: number;
  clicks: number;
  conversions: number;
  cpa: number;
}

/**
 * Impressions land on audience members at random (Poisson), so after T impressions the reach is
 * N (1 - e^{-T/N}). A person who has seen the current creative k times clicks with probability
 * ctr0 * decay^k, and with exposures Poisson(lambda) the average multiplier is
 * e^{-lambda (1 - decay)}; averaging that over the day's impressions gives the day's CTR in closed
 * form. CPM is held constant, which flatters the late days: real platforms usually also charge
 * more as an audience is used up.
 */
export function fatigue(f: FatigueInput): FatigueDay[] {
  const N = f.audience;
  const I = (f.dailyBudget / f.cpm) * 1000;
  const k = 1 - f.decay;
  const out: FatigueDay[] = [];
  let total = 0;
  let current = 0;
  for (let day = 1; day <= f.days; day++) {
    if (f.refreshEvery > 0 && day > 1 && (day - 1) % f.refreshEvery === 0) current = 0;
    const a = current / N;
    const b = (current + I) / N;
    const mult = k > 1e-12 ? (Math.exp(-k * a) - Math.exp(-k * b)) / (k * (b - a)) : 1;
    const ctr = f.ctr0 * mult;
    total += I;
    current += I;
    const reach = N * (1 - Math.exp(-total / N));
    const clicks = I * ctr;
    const conversions = clicks * f.cvr;
    out.push({ day, impressions: I, reach, frequency: total / reach, ctr, clicks, conversions, cpa: conversions > 0 ? f.dailyBudget / conversions : Infinity });
  }
  return out;
}

/* ------------------------------------------------------------ text truncation ------------------------------------------------------------ */

/**
 * The part of `text` shown before a "See more" link when at most `limit` characters fit. Cuts at
 * the last space before the limit when there is one in the last 20 characters; returns the whole
 * text and truncated = false when it fits.
 */
export function truncateText(text: string, limit: number): { shown: string; truncated: boolean } {
  const chars = Array.from(text);
  if (chars.length <= limit) return { shown: text, truncated: false };
  let cut = chars.slice(0, limit).join('');
  const sp = cut.lastIndexOf(' ');
  if (sp >= 0 && sp >= cut.length - 20) cut = cut.slice(0, sp);
  return { shown: cut.replace(/[\s,;:.-]+$/, ''), truncated: true };
}

/** Characters as a person counts them (emoji and accented letters count once). */
export function charCount(text: string): number {
  return Array.from(text).length;
}

/**
 * Gold goal calculator: how many hours of a farm it takes to go from the gold you
 * have to a target, given that farm's gold per hour as a range (sources give
 * ranges, not one number). The rates themselves live with their sources in the
 * calculator component; this module only does the arithmetic.
 */

export interface GoldRate {
  /** Gold per hour at the low end of the source's range. */
  min: number;
  /** Gold per hour at the high end; equal to `min` for a single figure. */
  max: number;
}

export interface GoldPlan {
  /** Gold still missing, never below 0. */
  missing: number;
  /** Hours at the high end of the rate (the quickest case). */
  fastest: number;
  /** Hours at the low end of the rate (the slowest case). */
  slowest: number;
}

/** Hours to reach `target` from `current` at `rate`; undefined when the rate is not positive. */
export function goldPlan(current: number, target: number, rate: GoldRate): GoldPlan | undefined {
  const low = Math.min(rate.min, rate.max);
  const high = Math.max(rate.min, rate.max);
  if (!(low > 0) || !Number.isFinite(high)) return undefined;
  const missing = Math.max(0, (Number.isFinite(target) ? target : 0) - (Number.isFinite(current) ? current : 0));
  return { missing, fastest: missing / high, slowest: missing / low };
}

/** «3 h 20 min», «45 min» or «0 min» (the same in both languages): rounded up to the next 5 minutes. */
export function formatHours(hours: number): string {
  const minutes = Math.ceil((hours * 60) / 5) * 5;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

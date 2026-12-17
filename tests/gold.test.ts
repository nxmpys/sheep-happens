import { describe, expect, it } from 'vitest';
import { formatHours, goldPlan } from '../src/lib/gold';

describe('goldPlan', () => {
  it('turns a gold per hour range into a time range', () => {
    expect(goldPlan(100, 1000, { min: 35, max: 50 })).toEqual({ missing: 900, fastest: 18, slowest: 900 / 35 });
  });

  it('accepts the range in any order and a single figure', () => {
    expect(goldPlan(0, 240, { min: 30, max: 20 })).toEqual({ missing: 240, fastest: 8, slowest: 12 });
    expect(goldPlan(0, 48, { min: 24, max: 24 })).toEqual({ missing: 48, fastest: 2, slowest: 2 });
  });

  it('needs nothing once the goal is reached', () => {
    expect(goldPlan(1200, 900, { min: 35, max: 50 })).toEqual({ missing: 0, fastest: 0, slowest: 0 });
  });

  it('has no answer without a positive rate', () => {
    expect(goldPlan(0, 100, { min: 0, max: 0 })).toBeUndefined();
    expect(goldPlan(0, 100, { min: Number.NaN, max: 10 })).toBeUndefined();
  });
});

describe('formatHours', () => {
  it('rounds up to the next 5 minutes', () => {
    expect(formatHours(18)).toBe('18 h');
    expect(formatHours(25.71)).toBe('25 h 45 min');
    expect(formatHours(0.7)).toBe('45 min');
    expect(formatHours(0)).toBe('0 min');
  });
});

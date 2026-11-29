import { symbols } from 'chemical-symbols';
import { describe, expect, it } from 'vitest';

describe('symbols', () => {
  it('should be an array', () => {
    expect(Array.isArray(symbols)).toBe(true);
  });

  it('should have all 118 elements', () => {
    expect(symbols).toHaveLength(118);
  });
});

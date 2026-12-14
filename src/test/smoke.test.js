import { describe, it, expect } from 'vitest';

describe('test harness', () => {
  it('runs in jsdom environment', () => {
    expect(typeof document).toBe('object');
  });
});

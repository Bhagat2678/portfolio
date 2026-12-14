import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cwd } from 'node:process';
import { sanitizeRedirectPath } from '../utils/sanitizeRedirect';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance([r, g, b]) {
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hexToRgb(hex1));
  const l2 = relativeLuminance(hexToRgb(hex2));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe('security & accessibility review regressions', () => {
  it('blocks protocol-relative, backslash, and external redirect paths', () => {
    const origin = 'https://bhagat.dev';
    expect(sanitizeRedirectPath('/work/armadrillo', origin)).toBe('/work/armadrillo');
    expect(sanitizeRedirectPath('/work/armadrillo?tab=1#top', origin)).toBe('/work/armadrillo?tab=1#top');
    expect(sanitizeRedirectPath('//evil.com/phish', origin)).toBeNull();
    expect(sanitizeRedirectPath('/\\evil.com', origin)).toBeNull();
    expect(sanitizeRedirectPath('https://evil.com/work', origin)).toBeNull();
    expect(sanitizeRedirectPath('', origin)).toBeNull();
  });

  it('meets WCAG AA 4.5:1 contrast for muted text and light signal CTA tokens', () => {
    const css = readFileSync(resolve(cwd(), 'src/styles/tokens.css'), 'utf8');
    const darkBlock = css.split("[data-theme='light']")[0];
    const lightBlock = css.split("[data-theme='light']")[1];

    const pick = (block, name) => {
      const m = block.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`));
      return m ? m[1] : null;
    };

    const darkMuted = pick(darkBlock, '--ink-muted');
    const darkElevated = pick(darkBlock, '--bg-elevated');
    const lightMuted = pick(lightBlock, '--ink-muted');
    const lightGround = pick(lightBlock, '--bg-ground');
    const lightSignal = pick(lightBlock, '--accent-signal');
    const lightSignalInk = pick(lightBlock, '--accent-signal-ink');

    expect(contrastRatio(darkMuted, darkElevated)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(lightMuted, lightGround)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(lightSignal, lightSignalInk)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(lightSignal, lightGround)).toBeGreaterThanOrEqual(4.5);
  });
});

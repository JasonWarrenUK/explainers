import { describe, expect, it } from 'vitest';
import { contrast, lightTokens, rootCss, typeTokens } from './tokens';

describe('explainers theme tokens', () => {
	it('holds every role the hub uses, as 6-digit hex', () => {
		const roles = ['paper', 'paper-deep', 'card', 'ink', 'ink-mid', 'ink-soft', 'rule', 'mark'];
		for (const role of roles) {
			expect(lightTokens[`--ex-${role}`], role).toMatch(/^#[0-9a-f]{6}$/);
		}
		for (const face of ['display', 'body', 'mono']) {
			expect(typeTokens[`--ex-font-${face}`], face).toBeTruthy();
		}
	});

	it.each([
		['--ex-ink', '--ex-paper'],
		['--ex-ink-mid', '--ex-paper'],
		['--ex-ink-soft', '--ex-paper'],
		['--ex-mark', '--ex-paper'],
		['--ex-mark', '--ex-paper-deep'],
		['--ex-ink-mid', '--ex-paper-deep']
	])('%s on %s holds AA for body text', (fg, bg) => {
		expect(contrast(lightTokens[fg], lightTokens[bg])).toBeGreaterThanOrEqual(4.5);
	});

	it('emits a single :root rule with every token', () => {
		const css = rootCss();
		expect(css.startsWith(':root {')).toBe(true);
		expect(css).toContain('--ex-paper: #f7f4ed;');
		expect(css).toContain("--ex-font-display: 'Fraunces', Georgia, serif;");
	});
});

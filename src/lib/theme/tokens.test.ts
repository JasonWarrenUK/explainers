import { describe, expect, it } from 'vitest';
import { contrast, darkTokens, lightTokens, rootCss, typeTokens } from './tokens';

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
	])('%s on %s holds AA for body text in both schemes', (fg, bg) => {
		expect(contrast(lightTokens[fg], lightTokens[bg])).toBeGreaterThanOrEqual(4.5);
		expect(contrast(darkTokens[fg], darkTokens[bg])).toBeGreaterThanOrEqual(4.5);
	});

	it('gives the dark scheme every colour the light one has', () => {
		expect(Object.keys(darkTokens).sort()).toEqual(Object.keys(lightTokens).sort());
	});

	it('keeps dark off any page that opts out, and lets a light choice beat a dark system', () => {
		const css = rootCss();
		const darkRules = css.split('\n').slice(1);
		expect(darkRules).toHaveLength(2);
		for (const rule of darkRules) {
			expect(rule).toContain(':not(:has(meta[name="corridor-theme"][content="off"]))');
			expect(rule).toContain(`--ex-paper: ${darkTokens['--ex-paper']};`);
		}
		expect(darkRules[0]).toContain('[data-theme="dark"]');
		expect(darkRules[1]).toContain('@media (prefers-color-scheme: dark)');
		expect(darkRules[1]).toContain(':not([data-theme="light"])');
	});

	it('emits a single :root rule with every token', () => {
		const css = rootCss();
		expect(css.startsWith(':root {')).toBe(true);
		expect(css.split('\n')[0]).toContain('color-scheme: light;');
		expect(css).toContain('--ex-paper: #f7f4ed;');
		expect(css).toContain("--ex-font-display: 'Fraunces', Georgia, serif;");
	});
});

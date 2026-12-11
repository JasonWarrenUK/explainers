import postcss from 'postcss';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/*
 * looks.css is global, like reach.css, and every explainer shares one
 * document. Each selector must start at a look's own class, or it would
 * restyle the hub or another explainer once a reader had visited this one.
 */
/*
 * Read from disk: under Vitest a `?raw` CSS import comes back empty, which
 * would make this test pass on any stylesheet.
 */
const looksCss = readFileSync(resolve('src/lib/components/explainers/unhurried/looks.css'), 'utf8');

describe('looks.css', () => {
	it('is read in full', () => {
		expect(looksCss).toContain('.look-cognate');
	});

	it('only styles inside an explainer wearing a look', () => {
		const bad: string[] = [];
		postcss.parse(looksCss).walkRules((rule) => {
			for (const selector of rule.selectors) {
				if (!/^\.look-[a-z]+(?![\w-])/.test(selector)) bad.push(selector);
			}
		});
		expect(bad).toEqual([]);
	});
});

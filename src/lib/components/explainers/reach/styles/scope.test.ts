import postcss from 'postcss';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/*
 * Reach's stylesheets are global (imported, not component-scoped), and the
 * explainers share one document. Every selector must start at Reach's own
 * root, or it would restyle the hub or another explainer after a reader has
 * visited Reach.
 */
/*
 * Read from disk: under Vitest a `?raw` CSS import comes back empty, which
 * made this test pass on any stylesheet.
 */
const reachCss = readFileSync(resolve('src/lib/components/explainers/reach/styles/reach.css'), 'utf8');
const tokensCss = readFileSync(resolve('src/lib/components/explainers/reach/styles/tokens.css'), 'utf8');

const SCOPED = [/^:where\(\.reach\) /, /^\.reach(?![\w-])/, /^:root:has\(\.reach\)/];

function unscopedSelectors(css: string): string[] {
	const bad: string[] = [];
	postcss.parse(css).walkRules((rule) => {
		const parent = rule.parent;
		if (parent?.type === 'atrule' && /keyframes$/.test((parent as postcss.AtRule).name)) return;
		for (const selector of rule.selectors) {
			if (!SCOPED.some((re) => re.test(selector))) bad.push(selector);
		}
	});
	return bad;
}

describe("Reach's global stylesheets", () => {
	it('reads both stylesheets in full', () => {
		expect(reachCss.length).toBeGreaterThan(1000);
		expect(tokensCss.length).toBeGreaterThan(100);
	});

	it.each([
		['reach.css', reachCss],
		['tokens.css', tokensCss]
	])('%s only styles inside Reach', (_name, css) => {
		expect(unscopedSelectors(css)).toEqual([]);
	});

	it('names its keyframes after itself', () => {
		const names = [...reachCss.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
		expect(names.filter((n) => !n.startsWith('reach-'))).toEqual([]);
	});
});

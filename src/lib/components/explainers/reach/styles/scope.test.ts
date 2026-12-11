import postcss from 'postcss';
import reachCss from './reach.css?raw';
import tokensCss from './tokens.css?raw';
import { describe, expect, it } from 'vitest';

/*
 * Reach's stylesheets are global (imported, not component-scoped), and the
 * explainers share one document. Every selector must start at Reach's own
 * root, or it would restyle the hub or another explainer after a reader has
 * visited Reach.
 */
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

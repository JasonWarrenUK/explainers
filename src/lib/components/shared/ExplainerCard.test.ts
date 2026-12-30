// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';
import { render as renderOnServer } from 'svelte/server';
import ExplainerCard from './ExplainerCard.svelte';
import { explainers } from '$lib/data/explainers';

/** Server-render the card: what a crawler, a no-script reader and the first paint get. */
function render(
	component: typeof ExplainerCard,
	props: Parameters<typeof ExplainerCard>[1]
): { container: Document } {
	const { body } = renderOnServer(component, { props });
	return { container: new JSDOM(body).window.document };
}

/*
 * The critique's D1: a collapsed card must still be a way in. Read and the
 * tags are links before anything is opened, and no link sits inside the
 * expand button, where it would be invalid and unreachable.
 */
describe('ExplainerCard, collapsed', () => {
	for (const explainer of explainers) {
		it(`${explainer.id} links straight to its explainer and to its tags`, () => {
			const { container } = render(ExplainerCard, { explainer });
			const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));
			expect(hrefs.some((h) => h?.endsWith(`/explainer/${explainer.id}`))).toBe(true);
			for (const tag of explainer.tags) {
				expect(hrefs.some((h) => h?.endsWith(`/tag/${tag}`))).toBe(true);
			}
			expect(container.querySelector('.strapline')?.textContent).toBe(explainer.strapline);
			expect(container.querySelector('button a, a button')).toBeNull();
			expect(container.querySelector('button')?.getAttribute('aria-expanded')).toBe('false');
		});
	}

	it('carries the hub route into the link, and prints the current tag unlinked', () => {
		const explainer = explainers.find((e) => e.tags.includes('history'))!;
		const { container } = render(ExplainerCard, {
			explainer,
			from: { kind: 'tag', slug: 'history' },
			currentTag: 'history'
		});
		const read = container.querySelector('a.go');
		expect(read?.getAttribute('href')).toContain('from=tag%3Ahistory');
		expect(container.querySelector('a[href$="/tag/history"]')).toBeNull();
		expect(container.querySelector('[aria-current="page"]')?.textContent).toBe('history');
	});
});

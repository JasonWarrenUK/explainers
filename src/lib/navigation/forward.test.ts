import { describe, expect, it } from 'vitest';
import { collections, getCollection } from '$lib/data/collections';
import { explainers, getExplainer, getExplainersByTag } from '$lib/data/explainers';
import type { ExplainerMeta } from '$lib/data/types';
import { ENTRY_ROUTE_PARAM, parseEntryRoute, type EntryRoute } from './entry-route';
import { forwardPlan } from './forward';

function explainer(id: string): ExplainerMeta {
	const meta = getExplainer(id);
	if (!meta) throw new Error(`fixture explainer "${id}" is gone`);
	return meta;
}

/** Every route a reader can arrive at this explainer by, plus none. */
function routesInto(e: ExplainerMeta): (EntryRoute | null)[] {
	return [
		null,
		...e.tags.map((slug): EntryRoute => ({ kind: 'tag', slug })),
		...collections
			.filter((c) => c.explainerIds.includes(e.id))
			.map((c): EntryRoute => ({ kind: 'collection', id: c.id }))
	];
}

const label = (r: EntryRoute | null): string =>
	r === null ? 'no route' : r.kind === 'tag' ? `tag:${r.slug}` : `collection:${r.id}`;

describe('forwardPlan, every explainer by every route', () => {
	for (const e of explainers) {
		for (const route of routesInto(e)) {
			it(`${e.id} from ${label(route)} hands on somewhere else, with a route the target believes`, () => {
				const plan = forwardPlan(e, route);
				expect(plan.next.length).toBeGreaterThan(0);
				for (const link of plan.next) {
					expect(link.explainer.id).not.toBe(e.id);
					const url = new URL(link.href, 'https://x.test');
					expect(url.pathname).toBe(`/explainer/${link.explainer.id}`);
					const from = url.searchParams.get(ENTRY_ROUTE_PARAM);
					if (from) expect(parseEntryRoute(from, link.explainer)).not.toBeNull();
				}
			});
		}
	}
});

describe('forwardPlan, the cells of the table', () => {
	const copiedOut = getCollection('copied-out')!;

	it('collection, not last: the next member, keeping the collection', () => {
		const plan = forwardPlan(explainer(copiedOut.explainerIds[1]), {
			kind: 'collection',
			id: copiedOut.id
		});
		expect(plan.ended).toBeNull();
		expect(plan.next).toHaveLength(1);
		expect(plan.next[0].explainer.id).toBe(copiedOut.explainerIds[2]);
		expect(plan.next[0].kicker).toBe('Next in Copied Out');
		expect(plan.next[0].position).toBe(`3 of ${copiedOut.explainerIds.length}`);
		expect(plan.next[0].href).toContain('from=collection%3Acopied-out');
	});

	it('collection, last: says so, links back, and never offers the same collection again', () => {
		const lastId = copiedOut.explainerIds.at(-1)!;
		const plan = forwardPlan(explainer(lastId), { kind: 'collection', id: copiedOut.id });
		expect(plan.ended?.label).toBe('End of Copied Out');
		expect(plan.ended?.href).toBe('/collection/copied-out');
		expect(plan.next.every((l) => !l.href.includes('copied-out'))).toBe(true);
	});

	it('tag, not last: the next explainer with that tag, keeping the tag', () => {
		const history = getExplainersByTag('history');
		const plan = forwardPlan(history[0], { kind: 'tag', slug: 'history' });
		expect(plan.next[0].explainer.id).toBe(history[1].id);
		expect(plan.next[0].kicker).toBe('Next tagged history');
		expect(plan.next[0].href).toContain('from=tag%3Ahistory');
	});

	it('tag, last: says so and falls back to the no-route offer', () => {
		const history = getExplainersByTag('history');
		const last = history.at(-1)!;
		const plan = forwardPlan(last, { kind: 'tag', slug: 'history' });
		expect(plan.ended?.href).toBe('/tag/history');
		expect(plan.next).toEqual(forwardPlan(last, null).next);
	});

	it('no route, in collections: the next member of each collection it is not last in', () => {
		const plan = forwardPlan(explainer('the-break'), null);
		expect(plan.next.map((l) => l.kicker)).toEqual(['Next in What Nobody Meant', 'Next in Copied Out']);
	});

	it('no route, in no collection: the next explainer on the index', () => {
		for (const id of ['the-cost-of-looking-fine', 'reach']) {
			const plan = forwardPlan(explainer(id), null);
			expect(plan.next).toHaveLength(1);
			expect(plan.next[0].kicker).toBe('Next on the index');
			expect(plan.next[0].href).not.toContain('from=');
		}
	});

	it('the index wraps from its last explainer to its first', () => {
		const last = explainers.at(-1)!;
		const inNone = !collections.some((c) => c.explainerIds.includes(last.id));
		if (!inNone) return;
		expect(forwardPlan(last, null).next[0].explainer.id).toBe(explainers[0].id);
	});

	it('offers only tags shared with another explainer', () => {
		expect(forwardPlan(explainer('the-cost-of-looking-fine'), null).sharedTags).toEqual([]);
		expect(forwardPlan(explainer('reach'), null).sharedTags).toEqual(['history', 'data']);
	});
});

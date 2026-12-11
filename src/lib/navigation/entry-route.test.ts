import { describe, expect, it } from 'vitest';
import { collections } from '$lib/data/collections';
import { explainers, getExplainer } from '$lib/data/explainers';
import type { ExplainerMeta } from '$lib/data/types';
import { contextLink, encodeEntryRoute, explainerHref, parseEntryRoute } from './entry-route';

function explainer(id: string): ExplainerMeta {
	const meta = getExplainer(id);
	if (!meta) throw new Error(`fixture explainer "${id}" is gone`);
	return meta;
}

const collection = collections[0];
const inCollection = explainer(collection.explainerIds[0]);
const outsideCollection = explainers.find((e) => !collection.explainerIds.includes(e.id))!;
const tagged = inCollection;
const ownTag = tagged.tags[0];
const foreignTag = explainers.flatMap((e) => e.tags).find((t) => !tagged.tags.includes(t))!;

/*
 * One case per cell of the entry-route table. The nav always shows Gallery
 * and Explainers; these decide the third, contextual link.
 */
describe('parseEntryRoute', () => {
	it('gives no route from the index, a deep link or a bookmark (no param)', () => {
		expect(parseEntryRoute(null, tagged)).toBeNull();
		expect(parseEntryRoute('', tagged)).toBeNull();
	});

	it('gives the tag when arriving from a tag the explainer carries', () => {
		expect(parseEntryRoute(`tag:${ownTag}`, tagged)).toEqual({ kind: 'tag', slug: ownTag });
	});

	it('gives the collection when arriving from a collection the explainer is in', () => {
		expect(parseEntryRoute(`collection:${collection.id}`, inCollection)).toEqual({
			kind: 'collection',
			id: collection.id
		});
	});

	it('ignores a tag the explainer does not carry (stale or edited link)', () => {
		expect(parseEntryRoute(`tag:${foreignTag}`, tagged)).toBeNull();
	});

	it('ignores a collection the explainer is not in, or one that does not exist', () => {
		expect(parseEntryRoute(`collection:${collection.id}`, outsideCollection)).toBeNull();
		expect(parseEntryRoute('collection:no-such-collection', inCollection)).toBeNull();
	});

	it('ignores malformed values', () => {
		expect(parseEntryRoute(ownTag, tagged)).toBeNull();
		expect(parseEntryRoute(`shelf:${ownTag}`, tagged)).toBeNull();
		expect(parseEntryRoute('tag:', tagged)).toBeNull();
	});

	it('picks whichever collection the reader came through when the explainer is in several', () => {
		// Membership is non-exclusive; the route, not the data, decides.
		const second = { ...collection, id: 'second-collection' };
		collections.push(second);
		try {
			expect(parseEntryRoute(`collection:${second.id}`, inCollection)).toEqual({
				kind: 'collection',
				id: second.id
			});
			expect(parseEntryRoute(`collection:${collection.id}`, inCollection)).toEqual({
				kind: 'collection',
				id: collection.id
			});
		} finally {
			collections.pop();
		}
	});
});

describe('explainerHref', () => {
	it('adds no param from the index', () => {
		expect(explainerHref('the-break')).toBe('/explainer/the-break');
	});

	it('round-trips a route through the query string', () => {
		const route = { kind: 'collection', id: collection.id } as const;
		const url = new URL(explainerHref(inCollection.id, route), 'https://example.test');
		expect(parseEntryRoute(url.searchParams.get('from'), inCollection)).toEqual(route);
		expect(encodeEntryRoute(route)).toBe(`collection:${collection.id}`);
	});
});

describe('contextLink', () => {
	it('links a tag back to its tag page', () => {
		expect(contextLink({ kind: 'tag', slug: 'software-design' })).toEqual({
			href: '/tag/software-design',
			label: 'Tag: software design'
		});
	});

	it('links a collection back to its page under its title', () => {
		expect(contextLink({ kind: 'collection', id: collection.id })).toEqual({
			href: `/collection/${collection.id}`,
			label: collection.title
		});
	});
});

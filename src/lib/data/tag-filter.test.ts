import { describe, expect, it } from 'vitest';
import {
	cleanFilterSearch,
	decodeTags,
	encodeTags,
	facetCounts,
	matchesAny,
	matchesFilter,
	toggleTag,
	type Filterable
} from './tag-filter';

describe('tag filter', () => {
	const known = ['data', 'history', 'ethics'];

	it('decodes only known, non-empty tags', () => {
		expect([...decodeTags('history,,nope, data', known)]).toEqual(['history', 'data']);
		expect(decodeTags(null, known).size).toBe(0);
	});

	it('encodes sorted so the same selection gives the same URL', () => {
		expect(encodeTags(new Set(['history', 'data']))).toBe('data,history');
	});

	it('toggles without mutating', () => {
		const start = new Set(['data']);
		expect([...toggleTag(start, 'ethics')].sort()).toEqual(['data', 'ethics']);
		expect([...toggleTag(start, 'data')]).toEqual([]);
		expect([...start]).toEqual(['data']);
	});

	it('matches any selected tag, and everything when none are selected', () => {
		expect(matchesAny(['history'], new Set())).toBe(true);
		expect(matchesAny(['history', 'data'], new Set(['data', 'ethics']))).toBe(true);
		expect(matchesAny(['history'], new Set(['data']))).toBe(false);
	});
});

describe('index filter rows', () => {
	const items: Filterable[] = [
		{ tags: ['science', 'data'], standalone: false },
		{ tags: ['history', 'data'], standalone: true },
		{ tags: ['cognition'], standalone: true },
		{ tags: ['history'], standalone: false }
	];
	const tags = ['cognition', 'data', 'history', 'science'];
	const countOf = (state: Parameters<typeof facetCounts>[2], tag: string): number =>
		facetCounts(items, tags, state).tags.find((t) => t.tag === tag)!.count;

	it('counts every chip over the whole set when nothing is selected', () => {
		const state = { tags: new Set<string>(), standalone: false };
		expect(countOf(state, 'data')).toBe(2);
		expect(facetCounts(items, tags, state).standalone).toBe(2);
	});

	it('counts tags against the standalone switch, so science drops to zero', () => {
		const state = { tags: new Set<string>(), standalone: true };
		expect(countOf(state, 'science')).toBe(0);
		expect(countOf(state, 'history')).toBe(1);
	});

	it('does not let tags in the same row shrink each other', () => {
		const state = { tags: new Set(['history']), standalone: false };
		expect(countOf(state, 'science')).toBe(1);
		expect(countOf(state, 'history')).toBe(2);
	});

	it('counts the standalone switch against the selected tags', () => {
		const state = { tags: new Set(['science']), standalone: false };
		expect(facetCounts(items, tags, state).standalone).toBe(0);
	});

	it('passes an item only when every row with a selection passes', () => {
		const state = { tags: new Set(['data']), standalone: true };
		expect(items.filter((i) => matchesFilter(i, state))).toEqual([items[1]]);
	});

	it('a selectable chip never leads to an empty page', () => {
		const states = [
			{ tags: new Set<string>(), standalone: false },
			{ tags: new Set(['history']), standalone: false },
			{ tags: new Set<string>(), standalone: true },
			{ tags: new Set(['data']), standalone: true }
		];
		for (const state of states) {
			const counts = facetCounts(items, tags, state);
			for (const { tag, count } of counts.tags) {
				if (count === 0 || state.tags.has(tag)) continue;
				const next = { ...state, tags: toggleTag(state.tags, tag) };
				expect(items.some((i) => matchesFilter(i, next))).toBe(true);
			}
		}
	});
});

describe('cleanFilterSearch', () => {
	const known = ['data', 'history'];

	it('leaves a clean query alone', () => {
		expect(cleanFilterSearch('?tags=data,history&standalone=1', known)).toBeNull();
		expect(cleanFilterSearch('', known)).toBeNull();
	});

	it('drops unknown tags, and the param when none survive', () => {
		expect(cleanFilterSearch('?tags=nonsense', known)).toBe('');
		expect(cleanFilterSearch('?tags=data,nonsense', known)).toBe('?tags=data');
	});

	it('drops a standalone value other than 1, keeping unrelated params', () => {
		expect(cleanFilterSearch('?standalone=yes&x=1', known)).toBe('?x=1');
	});
});

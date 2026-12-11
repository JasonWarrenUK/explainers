import { describe, expect, it } from 'vitest';
import { decodeTags, encodeTags, matchesAny, toggleTag } from './tag-filter';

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

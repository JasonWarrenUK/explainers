/**
 * Tag filtering for the hub index. The active set lives in the URL
 * (?tags=a,b) so a filtered view can be linked; an explainer matches when it
 * carries any selected tag, the same rule as jason-warren's gallery.
 */

export interface TagCount {
	tag: string;
	count: number;
}

/** Read `?tags=a,b` into a set, ignoring empties and unknown tags. */
export function decodeTags(raw: string | null, known: readonly string[]): Set<string> {
	if (!raw) return new Set();
	const allowed = new Set(known);
	return new Set(
		raw
			.split(',')
			.map((t) => t.trim())
			.filter((t) => allowed.has(t))
	);
}

/** Write a set back to the `tags` param value, sorted so URLs are stable. */
export function encodeTags(tags: ReadonlySet<string>): string {
	return [...tags].sort().join(',');
}

/** Toggle one tag, returning a new set. */
export function toggleTag(tags: ReadonlySet<string>, tag: string): Set<string> {
	const next = new Set(tags);
	if (next.has(tag)) next.delete(tag);
	else next.add(tag);
	return next;
}

/** True when nothing is selected or the item carries any selected tag. */
export function matchesAny(itemTags: readonly string[], active: ReadonlySet<string>): boolean {
	return active.size === 0 || itemTags.some((t) => active.has(t));
}

/*
 * The index has two rows: tags (any match) and a standalone switch (only
 * explainers in no collection). Across rows an explainer must pass every row
 * with a selection. Agreed with jason-warren's FilterPanel so both feel the
 * same: each chip counts what it would show alongside the OTHER rows'
 * selections (its own row is ignored, so any-match siblings don't shrink
 * each other), and a chip that would show nothing is disabled.
 */

export interface FilterState {
	tags: ReadonlySet<string>;
	standalone: boolean;
}

export interface Filterable {
	tags: readonly string[];
	/** True when the explainer belongs to no collection. */
	standalone: boolean;
}

type Row = 'tags' | 'standalone';

/** True when the item passes every row with a selection, skipping `ignore`. */
export function matchesFilter(item: Filterable, state: FilterState, ignore?: Row): boolean {
	const tagsPass = ignore === 'tags' || matchesAny(item.tags, state.tags);
	const standalonePass = ignore === 'standalone' || !state.standalone || item.standalone;
	return tagsPass && standalonePass;
}

export interface FacetCounts {
	tags: TagCount[];
	standalone: number;
}

/** What each chip would show, given the other row's selection. */
export function facetCounts(
	items: readonly Filterable[],
	allTags: readonly string[],
	state: FilterState
): FacetCounts {
	const forTags = items.filter((item) => matchesFilter(item, state, 'tags'));
	const forStandalone = items.filter((item) => matchesFilter(item, state, 'standalone'));
	return {
		tags: allTags.map((tag) => ({
			tag,
			count: forTags.filter((item) => item.tags.includes(tag)).length
		})),
		standalone: forStandalone.filter((item) => item.standalone).length
	};
}

/**
 * The query string with unknown or malformed filter values dropped, or null
 * when it is already clean. A stale tag in a shared link would otherwise
 * count as "1 selected" while lighting no chip.
 */
export function cleanFilterSearch(search: string, known: readonly string[]): string | null {
	const params = new URLSearchParams(search);
	const rawTags = params.get('tags');
	const rawStandalone = params.get('standalone');
	let changed = false;

	if (rawTags !== null) {
		const kept = decodeTags(rawTags, known);
		const encoded = encodeTags(kept);
		if (encoded !== rawTags) {
			changed = true;
			if (kept.size === 0) params.delete('tags');
			else params.set('tags', encoded);
		}
	}
	if (rawStandalone !== null && rawStandalone !== '1') {
		changed = true;
		params.delete('standalone');
	}
	if (!changed) return null;
	const next = params.toString();
	return next ? `?${next}` : '';
}

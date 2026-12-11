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

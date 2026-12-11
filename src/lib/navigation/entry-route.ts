/**
 * The route a reader took into an explainer, carried as ?from= on the
 * explainer's URL so it survives a refresh and travels with a shared link.
 *
 *   ?from=tag:history                  arrived from /tag/history
 *   ?from=collection:what-nobody-meant arrived from that collection
 *   (absent)                           arrived from the index, or no route
 *                                      is known (a deep link, a bookmark)
 *
 * The value is only believed when it still describes the explainer: a tag it
 * carries, a collection it belongs to. Anything else (a typo, a tag removed
 * since the link was shared) is read as "no route" rather than an error, so
 * the page always renders and the nav never points somewhere irrelevant.
 */

import { getCollection } from '$lib/data/collections';
import type { ExplainerMeta } from '$lib/data/types';

export const ENTRY_ROUTE_PARAM = 'from';

export type EntryRoute = { kind: 'tag'; slug: string } | { kind: 'collection'; id: string };

export interface ContextLink {
	/** Base-relative, like every other in-app href here; the base is added at render. */
	href: string;
	label: string;
}

export function encodeEntryRoute(route: EntryRoute): string {
	return route.kind === 'tag' ? `tag:${route.slug}` : `collection:${route.id}`;
}

/** Parse ?from= against the explainer it is attached to. Null means no contextual link. */
export function parseEntryRoute(raw: string | null, explainer: ExplainerMeta): EntryRoute | null {
	if (!raw) return null;
	const separator = raw.indexOf(':');
	if (separator === -1) return null;
	const kind = raw.slice(0, separator);
	const value = raw.slice(separator + 1);

	if (kind === 'tag' && explainer.tags.includes(value)) {
		return { kind: 'tag', slug: value };
	}
	if (kind === 'collection' && getCollection(value)?.explainerIds.includes(explainer.id)) {
		return { kind: 'collection', id: value };
	}
	return null;
}

/** Base-relative href into an explainer, carrying the route when there is one. */
export function explainerHref(explainerId: string, route?: EntryRoute): string {
	const path = `/explainer/${explainerId}`;
	if (!route) return path;
	const query = new URLSearchParams({ [ENTRY_ROUTE_PARAM]: encodeEntryRoute(route) });
	return `${path}?${query}`;
}

/** The nav link back along the route. Only call with a route parseEntryRoute accepted. */
export function contextLink(route: EntryRoute): ContextLink {
	if (route.kind === 'tag') {
		return { href: `/tag/${route.slug}`, label: `Tag: ${route.slug.replace(/-/g, ' ')}` };
	}
	const collection = getCollection(route.id);
	return { href: `/collection/${route.id}`, label: collection?.title ?? route.id };
}

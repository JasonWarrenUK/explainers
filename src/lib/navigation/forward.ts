/**
 * Where an explainer hands the reader on to, once they reach the end of it.
 *
 * The answer depends on how they arrived (entry-route.ts) and on where the
 * explainer sits in that route. Every cell of the table has a forward link,
 * so no explainer is a dead end:
 *
 *   arrived by       position        offered
 *   ---------------  --------------  -------------------------------------------
 *   collection X     not last        next in X, keeping X as the route
 *   collection X     last            "end of X", then as if no route was known
 *   tag T            not last        next tagged T, keeping T as the route
 *   tag T            last            "end of T", then as if no route was known
 *   no route         in collections  next in each collection it is not last in
 *   no route         in none, or     the next explainer on the index (wrapping),
 *                    last in all     with no route, as the index gives none
 *
 * "No route" covers the index, a deep link and a bookmark: the index sets no
 * ?from= on purpose (entry-route.ts), so the three cannot be told apart.
 * Ending a collection never offers the same collection again, and a tag's end
 * never falls back to the tag it just finished.
 */

import { collections, getCollection } from '$lib/data/collections';
import { explainers, getExplainersByTag } from '$lib/data/explainers';
import type { ExplainerMeta } from '$lib/data/types';
import { explainerHref, type EntryRoute } from './entry-route';

export interface ForwardLink {
	/** What kind of "next" this is, e.g. "Next in Copied Out". */
	kicker: string;
	/** Place of the linked explainer in that list, e.g. "3 of 5"; absent on the index. */
	position?: string;
	explainer: ExplainerMeta;
	/** Base-relative, carrying the route on so the chain continues. */
	href: string;
}

export interface RouteEnd {
	/** e.g. "End of Copied Out". */
	label: string;
	/** Base-relative link back to the list just finished. */
	href: string;
	linkLabel: string;
}

export interface ForwardPlan {
	/** Set when the reader has just finished the list they arrived by. */
	ended: RouteEnd | null;
	next: ForwardLink[];
	/** The explainer's tags that lead somewhere: shared with at least one other explainer. */
	sharedTags: string[];
}

const tagLabel = (slug: string): string => slug.replace(/-/g, ' ');

interface Sequence {
	route: EntryRoute;
	name: string;
	ids: string[];
}

function sequenceOf(route: EntryRoute): Sequence | null {
	if (route.kind === 'collection') {
		const collection = getCollection(route.id);
		return collection ? { route, name: collection.title, ids: collection.explainerIds } : null;
	}
	const ids = getExplainersByTag(route.slug).map((e) => e.id);
	return { route, name: `tagged ${tagLabel(route.slug)}`, ids };
}

function nextIn(sequence: Sequence, explainerId: string): ForwardLink | null {
	const at = sequence.ids.indexOf(explainerId);
	if (at === -1 || at === sequence.ids.length - 1) return null;
	const nextId = sequence.ids[at + 1];
	const next = explainers.find((e) => e.id === nextId);
	if (!next) return null;
	const kicker =
		sequence.route.kind === 'collection' ? `Next in ${sequence.name}` : `Next ${sequence.name}`;
	return {
		kicker,
		position: `${at + 2} of ${sequence.ids.length}`,
		explainer: next,
		href: explainerHref(next.id, sequence.route)
	};
}

function endOf(sequence: Sequence): RouteEnd {
	const { route } = sequence;
	if (route.kind === 'collection') {
		return {
			label: `End of ${sequence.name}`,
			href: `/collection/${route.id}`,
			linkLabel: `Back to ${sequence.name}`
		};
	}
	return {
		label: `Last one ${sequence.name}`,
		href: `/tag/${route.slug}`,
		linkLabel: `Everything ${sequence.name}`
	};
}

function nextOnIndex(explainerId: string): ForwardLink {
	const at = explainers.findIndex((e) => e.id === explainerId);
	const next = explainers[(at + 1) % explainers.length];
	return { kicker: 'Next on the index', explainer: next, href: explainerHref(next.id) };
}

/** Forward links for a reader with no route, skipping the collection they just finished. */
function withoutRoute(explainerId: string, finished?: EntryRoute): ForwardLink[] {
	const fromCollections = collections
		.filter((c) => !(finished?.kind === 'collection' && finished.id === c.id))
		.map((c) => nextIn(sequenceOf({ kind: 'collection', id: c.id })!, explainerId))
		.filter((link): link is ForwardLink => link !== null);
	return fromCollections.length > 0 ? fromCollections : [nextOnIndex(explainerId)];
}

/** Only call with a route parseEntryRoute accepted for this explainer, or null. */
export function forwardPlan(explainer: ExplainerMeta, route: EntryRoute | null): ForwardPlan {
	const sharedTags = explainer.tags.filter((t) => getExplainersByTag(t).length > 1);
	const sequence = route ? sequenceOf(route) : null;

	if (route && sequence) {
		const next = nextIn(sequence, explainer.id);
		if (next) return { ended: null, next: [next], sharedTags };
		return { ended: endOf(sequence), next: withoutRoute(explainer.id, route), sharedTags };
	}
	return { ended: null, next: withoutRoute(explainer.id), sharedTags };
}

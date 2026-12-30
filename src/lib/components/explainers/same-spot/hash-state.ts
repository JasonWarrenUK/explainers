import { placeIds } from './data/places';
import { FIRST_YEAR, LAST_YEAR, type View } from './timeline';

export interface HashState {
	view: View;
	year: number;
}

const views: readonly string[] = [...placeIds, 'all'];

/**
 * `#boston-1775`: a place (or `all`) and a year. The same form the original
 * artefact used, so its links still work with this page's address in front.
 */
export function parseHash(hash: string): HashState | null {
	const match = /^#([a-z]+)-(\d{4})$/.exec(hash);
	if (!match) return null;
	const [, view, digits] = match;
	const year = Number(digits);
	if (!views.includes(view) || year < FIRST_YEAR || year > LAST_YEAR) return null;
	return { view: view as View, year };
}

export function formatHash({ view, year }: HashState): string {
	return `#${view}-${year}`;
}

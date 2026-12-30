import { placeIds, places } from './data/places';
import type { PlaceId, Stop } from './data/types';

/** Everything the reader can point the timeline at. */
export type View = PlaceId | 'all';

export const FIRST_YEAR = 1485;
export const LAST_YEAR = 1838;

/** Every date on which any of the four places changes. */
const everyYear: number[] = [
	...new Set(placeIds.flatMap((id) => places[id].stops.map((stop) => stop.from)))
].sort((a, b) => a - b);

export function yearsFor(view: View): number[] {
	return view === 'all' ? everyYear : places[view].stops.map((stop) => stop.from);
}

/** The last entry that has started by `year`; the first one if none has. */
export function indexAt(years: number[], year: number): number {
	let index = 0;
	while (index < years.length - 1 && years[index + 1] <= year) index++;
	return index;
}

export function stopIndexAt(place: PlaceId, year: number): number {
	return indexAt(yearsFor(place), year);
}

export function stopAt(place: PlaceId, year: number): Stop {
	return places[place].stops[stopIndexAt(place, year)];
}

/**
 * Where a year falls along the strip, 0 to 1. Stops are evenly spaced so that
 * each is easy to hit; a year part-way through a stop sits part-way across it.
 */
export function fractionAt(years: number[], year: number): number {
	const index = indexAt(years, year);
	const start = years[index];
	const end = years[index + 1] ?? LAST_YEAR;
	return Math.min(1, (index + (year - start) / (end - start)) / years.length);
}

export interface EraBand {
	name: string;
	start: number;
	width: number;
}

const ERAS: [from: number, to: number, name: string][] = [
	[FIRST_YEAR, 1603, 'Tudors'],
	[1603, 1714, 'Stuarts'],
	[1714, LAST_YEAR, 'Georgians']
];

export function eraBands(years: number[]): EraBand[] {
	return ERAS.map(([from, to, name]) => {
		const start = fractionAt(years, from);
		return { name, start, width: fractionAt(years, to) - start };
	});
}

export interface YearLabel {
	year: number;
	at: number;
}

/** Century labels that fit a strip this many pixels wide without touching. */
export function yearLabels(years: number[], width: number): YearLabel[] {
	const labels: YearLabel[] = [{ year: FIRST_YEAR, at: 0 }];
	for (const year of [1600, 1700, 1800]) {
		const at = fractionAt(years, year);
		const previous = labels[labels.length - 1];
		/* The first label starts at its point and the rest are centred on theirs. */
		const gap = previous.at === 0 ? 52 : 36;
		if ((at - previous.at) * width < gap || at * width > width - 46) continue;
		labels.push({ year, at });
	}
	labels.push({ year: LAST_YEAR, at: 1 });
	return labels;
}

/** "The 1770s: Work Changes" without the date, for places that already show one. */
export function turningPointName(title: string): string {
	return title.replace(/^[^:]*: /, '');
}

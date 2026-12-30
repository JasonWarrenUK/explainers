import { placeIds, places } from './data/places';
import type { PlaceId, Stop } from './data/types';
import { FIRST_YEAR, LAST_YEAR, stopAt } from './timeline';

export type WordsTab = 'view' | 'family' | 'wider' | 'why';

export interface SearchResult {
	place: PlaceId;
	stop: Stop;
	/** The tab the match is on, so choosing the result opens it. */
	tab: WordsTab;
	/** The sentence around the match, or null when only the title or date matched. */
	excerpt: { before: string; match: string; after: string } | null;
}

/** What each tab of the words panel says, in the order the tabs are shown. */
function textByTab(stop: Stop): [WordsTab, string[]][] {
	return [
		['view', [...stop.marks.map((mark) => mark.text), ...stop.view]],
		['family', [stop.family]],
		['wider', [stop.wider]],
		[
			'why',
			[
				stop.rule,
				...(stop.turningPoint ? [`${stop.turningPoint.title}. ${stop.turningPoint.text}`] : []),
				...(stop.events ? [stop.events] : [])
			]
		]
	];
}

/** Matches from the start of a word; a word under four letters has to match whole. */
function wordPattern(word: string): RegExp {
	const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, '’');
	return new RegExp(`(?<![\\w’])${escaped}${word.length < 4 ? '(?!\\w)' : ''}`, 'i');
}

function excerptOf(stop: Stop, pattern: RegExp): Pick<SearchResult, 'tab' | 'excerpt'> {
	for (const [tab, passages] of textByTab(stop)) {
		for (const passage of passages) {
			const match = pattern.exec(passage);
			if (!match) continue;
			const end = match.index + match[0].length;
			const from = match.index > 45 ? passage.lastIndexOf(' ', match.index - 38) + 1 : 0;
			const to = passage.indexOf(' ', match.index + 48);
			return {
				tab,
				excerpt: {
					before: (from > 0 ? '…' : '') + passage.slice(from, match.index),
					match: match[0],
					after: to < end ? passage.slice(end) : `${passage.slice(end, to)}…`
				}
			};
		}
	}
	return { tab: 'view', excerpt: null };
}

/** Every stop, in any place, that mentions all of the words; or, for a year, what was happening in it. */
export function search(query: string): SearchResult[] {
	const phrase = query.trim();
	if (phrase.length < 2) return [];

	const year = /^\d{4}$/.test(phrase) ? Number(phrase) : 0;
	if (year >= FIRST_YEAR && year <= LAST_YEAR) {
		return placeIds.map((place) => {
			const stop = stopAt(place, year);
			return { place, stop, ...excerptOf(stop, wordPattern(phrase)) };
		});
	}

	const words = phrase.split(/\s+/);
	const patterns = words.map(wordPattern);
	const longest = wordPattern(words.toSorted((a, b) => b.length - a.length)[0]);
	return placeIds.flatMap((place) =>
		places[place].stops
			.filter((stop) => {
				const text = [
					stop.years,
					stop.title,
					stop.reign,
					stop.since,
					...textByTab(stop).flatMap(([, passages]) => passages)
				].join(' ');
				return patterns.every((pattern) => pattern.test(text));
			})
			.map((stop) => {
				const whole = excerptOf(stop, wordPattern(phrase));
				return { place, stop, ...(whole.excerpt ? whole : excerptOf(stop, longest)) };
			})
	);
}

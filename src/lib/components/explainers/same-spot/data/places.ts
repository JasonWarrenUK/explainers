import { barbados } from './barbados';
import { boston } from './boston';
import { manchester } from './manchester';
import type { PlaceId, Stop } from './types';
import { village } from './village';

export interface Place {
	id: PlaceId;
	name: string;
	/** As it reads mid-sentence: "Go to the English village". */
	inSentence: string;
	/** What happens there, on the title page. */
	line: string;
	stops: Stop[];
	/** The five dates the title page cuts together. */
	titleYears: [number, number, number, number, number];
	/** Which part of the picture a narrow title page keeps. */
	titleCentre: number;
	/** How far down the picture a wide, shallow title page reaches. */
	titleGround: number;
}

export const places: Record<PlaceId, Place> = {
	village: {
		id: 'village',
		name: 'English village',
		inSentence: 'the English village',
		line: 'Shared fields, a lost abbey and a workhouse',
		stops: village,
		titleYears: [1485, 1642, 1714, 1793, 1834],
		titleCentre: 205,
		titleGround: 152
	},
	manchester: {
		id: 'manchester',
		name: 'Manchester',
		inSentence: 'Manchester',
		line: 'A market town becomes a city of mills',
		stops: manchester,
		titleYears: [1485, 1642, 1714, 1793, 1830],
		titleCentre: 215,
		titleGround: 152
	},
	boston: {
		id: 'boston',
		name: 'Boston',
		inSentence: 'Boston',
		line: 'From Massachusett land to an American city',
		stops: boston,
		titleYears: [1485, 1625, 1714, 1775, 1830],
		titleCentre: 220,
		titleGround: 186
	},
	barbados: {
		id: 'barbados',
		name: 'Barbados',
		inSentence: 'Barbados',
		line: 'Sugar, slavery and emancipation',
		stops: barbados,
		titleYears: [1485, 1642, 1727, 1807, 1834],
		titleCentre: 215,
		titleGround: 168
	}
};

export const placeIds: PlaceId[] = ['village', 'manchester', 'boston', 'barbados'];

/**
 * Who was in charge, as the picture's date plate says it. Boston before the
 * Revolution and Barbados throughout were ruled from England by people nobody
 * there had met, so the plate says whose reign it was over there.
 */
export function reignLabel(place: PlaceId, stop: Stop): string {
	const ruledFromEngland = place === 'barbados' || (place === 'boston' && stop.from < 1775);
	return ruledFromEngland ? `In England: ${stop.reign.split(', ')[0]}` : stop.reign;
}

/** How invented the household is, which is not the same in every place or century. */
export function familyNote(place: PlaceId, stop: Stop): string | null {
	if (stop.id === 'c-1547') return null;
	switch (place) {
		case 'village':
			return 'The Tews are an invented family. Their lives are based on evidence about real villagers.';
		case 'manchester':
			return 'The Hulmes are an invented family. Their lives are based on evidence about real Manchester people.';
		case 'boston':
			return stop.from < 1625
				? 'This is an invented household, based on evidence about the Massachusett people.'
				: 'The Tews of Boston are an invented family, descended from the Tews of our English village.';
		case 'barbados':
			return stop.from < 1625
				? 'Nobody’s names survive from this island. This household is invented.'
				: 'These people are invented. The conditions they live in are documented.';
	}
}

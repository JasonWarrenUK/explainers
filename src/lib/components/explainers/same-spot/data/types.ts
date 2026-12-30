export type PlaceId = 'village' | 'manchester' | 'boston' | 'barbados';

/** What happened to a numbered thing in the picture since the stop before. */
export type MarkStatus = 'new' | 'changed' | 'gone' | 'still';

export interface Mark {
	status: MarkStatus;
	/** Where it is in the 400 by 250 picture. */
	x: number;
	y: number;
	text: string;
	/** Hang the pin under the point, for things too near the top edge. */
	below?: boolean;
}

/** One date in one place: a picture and everything said about it. */
export interface Stop {
	id: string;
	/** The number the scene is drawn from; see the head of each scenes/ file. */
	stage: number;
	years: string;
	from: number;
	/** Who was on the throne, or what stood in for one. */
	reign: string;
	title: string;
	/** The difference from the stop before, in a line. */
	since: string;
	marks: Mark[];
	view: string[];
	family: string;
	wider: string;
	/** Who was in charge, and why it mattered here. */
	rule: string;
	turningPoint?: { title: string; text: string };
	/** A link to another place at the same date, where the two stories touch. */
	crossing?: { to: PlaceId; text: string };
	events?: string;
	population: { who: string; count: string }[];
}

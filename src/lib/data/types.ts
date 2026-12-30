export interface ExplainerMeta {
	id: string;
	title: string;
	/** One plain line on the closed card: what this is about. At most 60 characters, no full stop. */
	strapline: string;
	blurb: string;
	tags: string[];
}

export interface Collection {
	id: string;
	title: string;
	description: string;
	explainerIds: string[];
}

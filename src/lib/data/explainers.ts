import type { ExplainerMeta } from './types';

export const explainers: ExplainerMeta[] = [
	{
		id: 'inherited-property',
		title: 'Inherited Property',
		strapline: 'How we know that a people who left no trace kept bees',
		blurb:
			"The people whose language became English, Greek and Hindi left no writing, no buildings and no graves anybody can identify. So how does anyone know they kept bees?",
		tags: ['linguistics', 'history']
	},
	{
		id: 'the-other-face',
		title: 'The Other Face',
		strapline: 'Why early medieval peoples made up their ancestors',
		blurb:
			'The Franks claimed they came from Troy. Why would a people only two generations old need ancestors from a famous war fifteen centuries earlier?',
		tags: ['history', 'mythology']
	},
	{
		id: 'the-break',
		title: 'The Break',
		strapline: 'How Greece forgot how to write for four hundred years',
		blurb:
			"Around 1200 BC a connected world came apart in about fifty years. What happens to a civilisation's memory of itself when everybody who could read is gone?",
		tags: ['history']
	},
	{
		id: 'the-apparatus',
		title: 'The Apparatus',
		strapline: 'Why machine-made stories all feel the same',
		blurb:
			'A machine can invent ten thousand names, every one of them different from all the others. Why do they all feel like the same name?',
		tags: ['software-design', 'data', 'narrative']
	},
	{
		id: 'what-exists',
		title: 'What Exists',
		strapline: 'Why forms never have the right boxes for everybody',
		blurb:
			'Every form you have ever filled in had boxes that somebody chose in advance. Whose name does not fit, and who decided that it would not?',
		tags: ['software-design', 'data']
	},
	{
		id: 'the-older-layer',
		title: 'The Older Layer',
		strapline: 'How to find the older story inside a sacred text',
		blurb:
			'Sacred texts were copied by hand for centuries, and each generation quietly adjusted what it disagreed with. So why is the older version still sitting in there?',
		tags: ['history', 'mythology']
	},
	{
		id: 'the-cost-of-looking-fine',
		title: 'The Cost of Looking Fine',
		strapline: 'What a very high IQ and severe ADHD do to one person',
		blurb:
			'A composite score of 162 sounds like uniform brilliance. It is an average, and the scores underneath it are seventy points apart.',
		tags: ['cognition', 'adhd']
	},
	{
		id: '4-englishes',
		title: 'One Sentence, Four Englishes',
		strapline: 'From modern English back to Proto-Indo-European',
		blurb:
			'One sentence, traced back through four written stages of English and three reconstructed proto-languages, eight thousand years in one line.',
		tags: ['linguistics', 'history']
	},
	{
		id: 'what-everyone-said',
		title: 'What Everyone Said',
		strapline: 'How to turn 912 opinions into one number',
		blurb:
			'How you find out what a group thinks, when the only thing you can collect is what individuals say, one at a time.',
		tags: ['data', 'ethics', 'software-design']
	},
	{
		id: 'norway-is-not-a-boolean',
		title: 'Norway Is Not a Boolean',
		strapline: 'How file formats quietly change what you typed',
		blurb:
			"Norway's country code is NO, and one of the most widely used file formats reads a bare NO as the word no. Ten decisions about one museum record show what each format decides you meant.",
		tags: ['data', 'software-design']
	},
	{
		id: 'last-verified',
		title: 'Last Verified',
		strapline: 'How documents go wrong while people are checking them',
		blurb:
			'A five-sentence letter was cited 608 times, and four fifths of the citations dropped the condition that made it true. What does a review process decide, in advance, not to look at?',
		tags: ['software-design', 'documentation']
	},
	{
		id: 'colour-is-a-defect',
		title: 'Colour Is a Defect',
		strapline: 'Build a diamond and see what colour it comes out',
		blurb:
			'A perfect diamond lattice is colourless. Every colour, from Cape yellow to the Hope’s blue, is a wrong atom, a missing one or a shear through the crystal: set what the mantle did and read the grade.',
		tags: ['science', 'data']
	},
	{
		id: 'reach',
		title: 'Reach',
		strapline: 'How far you could get from Sorrento in the first century',
		blurb:
			'Which is further from Sorrento: Positano, nine kilometres east, or Naples, twenty-six across the water? A chart of how far a first-century Sorrentine could get, measured in wind, season and cargo.',
		tags: ['history', 'data']
	},
	{
		id: 'same-spot-different-world',
		title: 'Same Spot, Different World',
		strapline: 'How four places changed between 1485 and 1838',
		blurb:
			'Stand on the same hill in 1485 and in 1838 and nearly everything in front of you has changed. Were the people who lived there any better off? An English village, Manchester, Boston and Barbados, one reign at a time.',
		tags: ['history']
	}
];

export function getExplainer(id: string): ExplainerMeta | undefined {
	return explainers.find((e) => e.id === id);
}

export function getExplainersByTag(tag: string): ExplainerMeta[] {
	return explainers.filter((e) => e.tags.includes(tag));
}

export function getAllTags(): string[] {
	const tags = new Set<string>();
	for (const e of explainers) {
		for (const t of e.tags) tags.add(t);
	}
	return [...tags].sort();
}

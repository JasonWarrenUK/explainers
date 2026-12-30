import type { Collection } from './types';

export const collections: Collection[] = [
	{
		id: 'what-nobody-meant',
		title: 'What Nobody Meant',
		description: 'Language families, national origin stories, the Bronze Age collapse, sacred texts, story generators and forms.',
		explainerIds: [
			'inherited-property',
			'the-other-face',
			'the-break',
			'the-apparatus',
			'what-exists',
			'the-older-layer'
		]
	},
	{
		id: 'decided-in-advance',
		title: 'Decided in Advance',
		description:
			'Forms, file formats, staff surveys, review processes and story generators, and what each of them stops you saying.',
		explainerIds: [
			'what-exists',
			'norway-is-not-a-boolean',
			'what-everyone-said',
			'last-verified',
			'the-apparatus'
		]
	},
	{
		id: 'copied-out',
		title: 'Copied Out',
		description: 'What goes missing when something is passed on: a medical letter, Bronze Age writing, sacred texts, one English sentence and a language family.',
		explainerIds: [
			'last-verified',
			'the-break',
			'the-older-layer',
			'4-englishes',
			'inherited-property'
		]
	},
	{
		id: 'wrong-in-the-right-places',
		title: 'Wrong in the Right Places',
		description: 'Flaws and leftovers that give the game away: what colours a diamond, what the editors of a sacred text missed and what a language kept from its ancestor.',
		explainerIds: ['colour-is-a-defect', 'the-older-layer', 'inherited-property']
	}
];

export function getCollection(id: string): Collection | undefined {
	return collections.find((c) => c.id === id);
}

export function getCollectionForExplainer(explainerId: string): Collection | undefined {
	return collections.find((c) => c.explainerIds.includes(explainerId));
}

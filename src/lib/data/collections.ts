import type { Collection } from './types';

export const collections: Collection[] = [
	{
		id: 'what-nobody-meant',
		title: 'What Nobody Meant',
		description: 'Six things I find it very hard to shut up about.',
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
			'Five choices somebody made about what counts, before you turned up. Each page makes you commit before it shows you anything, which is the same trick played back.',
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
		description: 'What survives being handed on, and what quietly falls off on the way.',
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
		description: 'Three places where the mistake is the only honest witness.',
		explainerIds: ['colour-is-a-defect', 'the-older-layer', 'inherited-property']
	}
];

export function getCollection(id: string): Collection | undefined {
	return collections.find((c) => c.id === id);
}

export function getCollectionForExplainer(explainerId: string): Collection | undefined {
	return collections.find((c) => c.explainerIds.includes(explainerId));
}

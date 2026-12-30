import type { PlaceId } from './types';

interface Entry {
	term: string;
	meaning: string;
	/** A different meaning in one place. */
	meaningIn?: Partial<Record<PlaceId, string>>;
	/** Places where the word needs no note, or would get a wrong one. */
	notIn?: PlaceId[];
}

export const glossary: Entry[] = [
	{ term: 'squire', meaning: 'the main local landowner' },
	{ term: 'parish', meaning: 'the area served by one church, which also acted as the local council' },
	{ term: 'vestry', meaning: 'the committee that ran the parish' },
	{ term: 'parish relief', meaning: 'money or food for the poor, paid for by a local tax' },
	{ term: 'freehold', meaning: 'owned outright, not rented' },
	{ term: 'Whigs', meaning: 'the political party that supported Parliament, trade and Protestant Dissenters' },
	{ term: 'Tory', meaning: 'a supporter of the party that backed the Church of England and the landowners' },
	{ term: 'Hanoverians', meaning: 'the German royal family who ruled Britain from 1714' },
	{ term: 'Stuarts', meaning: 'the royal family who ruled from 1603 to 1714, apart from the republic. The Catholic branch was driven out in 1688' },
	{ term: 'transported', meaning: 'shipped overseas to do years of forced labour, usually for good' },
	{ term: 'warden', meaning: 'the head of the college of priests who ran the church' },
	{ term: 'college of clergy', meaning: 'a community of priests who ran the church together' },
	{ term: 'Dissenters', meaning: 'Protestants who worshipped outside the Church of England' },
	{ term: 'Presbyterians', meaning: 'Protestants who wanted a Church without bishops' },
	{ term: 'warp', meaning: 'the threads that run along the length of the cloth' },
	{ term: 'weft', meaning: 'the thread that is woven across it' },
	{ term: 'Bonnie Prince Charlie', meaning: 'the Stuart claimant to the throne, who invaded from Scotland in 1745' },
	{ term: 'Combinations of workers', meaning: 'early trade unions' },
	{ term: 'Luddites', meaning: 'workers who smashed the machines that were taking their jobs' },
	{ term: 'praying towns', meaning: 'villages where Native people who had become Christian lived under English supervision' },
	{
		term: 'charter',
		meaning: 'the royal document that gave the colony its rights',
		meaningIn: { manchester: 'the royal document that made it a self-governing town' }
	},
	{ term: 'privateers', meaning: 'private ships licensed by a government to attack the enemy’s' },
	{ term: 'driver', meaning: 'the man, often enslaved himself, who directed a gang in the field' },
	{ term: 'gang', meaning: 'a team of enslaved field workers' },
	{ term: 'indentured servants', meaning: 'people who had signed away several years of work to pay for their voyage' },
	{ term: 'Saint-Domingue', meaning: 'the French sugar colony that became Haiti' },
	{ term: 'Smithfield', meaning: 'a market in London where heretics were burned' },
	{ term: 'enclosure', meaning: 'turning shared land into private, fenced farms' },
	{ term: 'Huguenots', meaning: 'French Protestants' },
	{ term: 'corn', meaning: 'wheat and other grain, not maize', notIn: ['boston', 'barbados'] },
	{ term: 'manor court', meaning: 'a local court run by the landowner' },
	{ term: 'chancel arch', meaning: 'the arch between the main church and the altar end' },
	{ term: 'gentry', meaning: 'rich landowners below the rank of lord' },
	{ term: 'hanged and quartered', meaning: 'hanged, then cut into four pieces as a warning' },
	{ term: 'communion table', meaning: 'the plain table that Protestants used in place of an altar' },
	{ term: 'conduit', meaning: 'a public water supply, fed by a pipe' },
];

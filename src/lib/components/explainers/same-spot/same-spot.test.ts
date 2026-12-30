import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { placeIds, places } from './data/places';
import { gloss } from './gloss';
import { formatHash, parseHash } from './hash-state';
import { drawCutOut, drawParts, drawScene, SKY } from './scenes';
import { colonial, cottage, shell, timberHouse } from './scenes/buildings';
import { along } from './scenes/primitives';
import { search } from './search';
import { eraBands, FIRST_YEAR, LAST_YEAR, stopAt, yearsFor } from './timeline';

const everyStop = placeIds.flatMap((place) => places[place].stops.map((stop) => ({ place, stop })));

describe('the four places', () => {
	it('has 87 stops, each place running forward from the first year', () => {
		expect(everyStop).toHaveLength(87);
		for (const id of placeIds) {
			const years = yearsFor(id);
			expect(years[0]).toBe(FIRST_YEAR);
			expect(years).toEqual([...new Set(years)].sort((a, b) => a - b));
			expect(years.at(-1)).toBeLessThanOrEqual(LAST_YEAR);
		}
	});

	it.each(everyStop.map(({ place, stop }) => [`${place} ${stop.years}`, place, stop] as const))(
		'%s draws, and keeps its marks inside the picture',
		(_name, place, stop) => {
			const art = drawScene(place, stop.stage);
			expect(art).toMatch(/^</);
			expect(art).not.toMatch(/undefined|NaN/);
			expect(stop.marks.length).toBeGreaterThan(0);
			for (const mark of stop.marks) {
				expect(mark.x).toBeGreaterThanOrEqual(0);
				expect(mark.x).toBeLessThanOrEqual(400);
				expect(mark.y).toBeGreaterThanOrEqual(0);
				expect(mark.y).toBeLessThanOrEqual(250);
			}
		}
	);

	it('draws something different at every stop', () => {
		const pictures = everyStop.map(({ place, stop }) => drawScene(place, stop.stage));
		expect(new Set(pictures).size).toBe(87);
	});

	it('has the same sky at every date, so that only the year changes the picture', () => {
		for (const { place, stop } of everyStop) {
			const sky = drawParts(place, stop.stage).filter(({ layer }) => layer === 'sky');
			expect(sky.map(({ art }) => art)).toEqual([SKY]);
		}
	});

	it('names each thing in a picture once, so that it can be followed to the next date', () => {
		for (const { place, stop } of everyStop) {
			const ids = drawParts(place, stop.stage).map(({ id }) => id);
			expect(ids).toEqual([...new Set(ids)]);
			for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
		}
	});

	it('paints nearer things over further ones', () => {
		for (const { place, stop } of everyStop) {
			const parts = drawParts(place, stop.stage);
			for (const layer of ['land', 'near'] as const) {
				const depths = parts.filter((part) => part.layer === layer).map(({ depth }) => depth);
				expect(depths).toEqual([...depths].sort((a, b) => a - b));
			}
		}
	});

	it('splits a crowd by distance, so that things can stand in the middle of it', () => {
		/* These people are up on something that is one distance away. */
		const raised = ['scaffold', 'bridge', 'omnibus'];
		const figure = /translate\(\S+ (\S+)\) scale\(\S+\)"><ellipse cx="3" cy="0" rx="4.6"/g;
		let people = 0;
		for (const { place, stop } of everyStop)
			for (const { id, art } of drawParts(place, stop.stage)) {
				const feet = [...art.matchAll(figure)].map(([, y]) => Number(y));
				people += feet.length;
				if (feet.length && !raised.includes(id))
					expect([place, id, Math.max(...feet) - Math.min(...feet) < 4]).toEqual([place, id, true]);
			}
		expect(people).toBeGreaterThan(500);
	});

	it('starts a shadow along the foot of the shaded wall, so that no building floats', () => {
		const plain = { x: 0, y: 0, w: 20, h: 20, roof: 6, side: 9, wall: '#aa9988', tiles: '#776655' };
		const backFoot: [string, string][] = [
			[shell(plain), 'L29 -2.5'],
			[timberHouse(0, 0, 20), 'L29 -2.5'],
			[cottage(0, 0), 'L19 -1.4'],
			[colonial(0, 0), 'L13 -1.1']
		];
		for (const [art, corner] of backFoot) {
			const shadow = art.match(/<path d="([^"]+)" fill="#1d2438" opacity=".26"/)?.[1];
			expect(shadow).toContain(corner);
			/* The wall comes down to the same corner, so it is in the drawing twice. */
			expect(art.replaceAll(' -', '-').split(corner.replace(' -', '-')).length).toBeGreaterThan(2);
		}
	});

	it('finds the height of a slope, so that things can be stood on it', () => {
		const hill = [0, 100, 50, 50, 100, 100, 150, 150, 200, 100];
		expect([0, 50, 100, 150, 200].map((x) => Math.round(along(hill, x)))).toEqual([100, 75, 100, 125, 100]);
	});

	it('leaves the sky out of the title page’s cut-outs', () => {
		for (const { place, stop } of everyStop) {
			expect(drawCutOut(place, stop.stage, true)).not.toMatch(/same-spot-(sky|sun|cloud|pall)/);
		}
	});

	it('only fills with materials that exist', () => {
		const materials = readFileSync(join(import.meta.dirname, 'components/Materials.svelte'), 'utf8');
		for (const { place, stop } of everyStop) {
			const art = drawScene(place, stop.stage);
			for (const [, id] of art.matchAll(/url\(#([^)]+)\)/g)) expect(materials + art).toContain(`id="${id}"`);
		}
	});

	it('only crosses to somewhere else', () => {
		for (const { place, stop } of everyStop) expect(stop.crossing?.to).not.toBe(place);
	});
});

describe('timeline', () => {
	it('holds a stop until the next one starts', () => {
		const [first, second] = places.boston.stops;
		expect(stopAt('boston', second.from - 1)).toBe(first);
		expect(stopAt('boston', second.from)).toBe(second);
		expect(stopAt('boston', LAST_YEAR)).toBe(places.boston.stops.at(-1));
	});

	it('covers the whole strip with eras', () => {
		for (const view of [...placeIds, 'all'] as const) {
			const total = eraBands(yearsFor(view)).reduce((sum, band) => sum + band.width, 0);
			expect(total).toBeCloseTo(1);
		}
	});
});

describe('address', () => {
	it('survives a round trip for every stop', () => {
		for (const { place, stop } of everyStop) {
			const state = { view: place, year: stop.from };
			expect(parseHash(formatHash(state))).toEqual(state);
		}
		expect(parseHash('#all-1700')).toEqual({ view: 'all', year: 1700 });
	});

	it.each(['', '#', '#big-questions', '#paris-1700', '#boston-', '#boston-abc'])('ignores %j', (hash) => {
		expect(parseHash(hash)).toBeNull();
	});
});

describe('words', () => {
	it('loses nothing when it picks out glossary words', () => {
		for (const { place, stop } of everyStop) {
			const joined = gloss(stop.view, place).map((segments) => segments.map(({ text }) => text).join(''));
			expect(joined).toEqual(stop.view);
		}
	});

	it('searches all four places', () => {
		const found = search('smallpox');
		expect(new Set(found.map(({ place }) => place))).toEqual(new Set(['boston', 'barbados']));
		expect(search('zzzz')).toEqual([]);
	});
});

describe('people', () => {
	it('are never called slaves', () => {
		/* The word stays in the names of laws and of the trade: see README.md. */
		const essays = readFileSync(join(import.meta.dirname, 'components/BigQuestions.svelte'), 'utf8');
		const words = JSON.stringify(places) + essays;
		const uses = words.match(/\bslaves?\b(?![ -](code|law|trade|ships)\b)[^.]{0,30}/gi) ?? [];
		expect(uses).toEqual([]);
	});
});

describe('tokens.css', () => {
	it('is scoped to this explainer', () => {
		/* Read from disk: a ?raw CSS import is empty under Vitest. */
		const css = readFileSync(join(import.meta.dirname, 'styles/tokens.css'), 'utf8').replace(
			/\/\*[\s\S]*?\*\//g,
			''
		);
		const selectors = [...css.matchAll(/([^{}]+)\{/g)]
			.map(([, s]) => s.trim())
			.filter((s) => !s.startsWith('@'));
		expect(selectors.length).toBeGreaterThan(3);
		for (const selector of selectors) expect(selector).toContain(':has(.same-spot)');
	});
});

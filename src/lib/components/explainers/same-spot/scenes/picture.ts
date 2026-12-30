import { at, ellipse, mix, n, path, range, rect, seeded, material } from './primitives';

/**
 * `sky` and `haze` are left out of the cut-outs on the title page, and so is
 * `smoke` when there is lettering above. Everything on `land` is reflected in
 * the `water`; `near` is the ground the reader is standing on.
 */
export const LAYERS = ['sky', 'land', 'smoke', 'haze', 'water', 'near'] as const;
export type Layer = (typeof LAYERS)[number];

/** One thing in a picture. The same id at two dates is the same thing, changed. */
export interface Part {
	id: string;
	layer: Layer;
	art: string;
	/** The ground it stands on, for things that are put up and pulled down. */
	ground?: number;
	/** Roughly where it is across the picture, so that change runs left to right. */
	x: number;
	/**
	 * How far down the picture it meets the ground, which on a slope seen from
	 * the front is how near it is. Nearer things are painted over further ones.
	 * Open ground counts from its far edge, because things stand on it.
	 */
	depth: number;
}

/** Where one thing out of several meets the ground, and the thing. */
export type Placed = [foot: number, art: string];

export interface Reflection {
	/** Where the land meets the water. */
	shore: number;
	/** The height of the reflection as a share of the thing. */
	depth: number;
	opacity: number;
}

export class Picture {
	readonly parts: Part[] = [];

	private add(layer: Layer, id: string, depth: number, art: string, x: number, ground?: number): void {
		if (art) this.parts.push({ id, layer, depth, art, x, ground });
	}
	/** The lie of the land, behind everything that stands on it. */
	base(id: string, art: string, x = 200): void {
		this.add('land', id, 0, art, x);
	}
	/** Something that can only fade: people, patches of ground. */
	land(id: string, depth: number, art: string, x = 200): void {
		this.add('land', id, depth, art, x);
	}
	/** Something built or planted: it comes up out of the ground at `ground`. */
	stand(id: string, x: number, ground: number, art: string): void {
		this.add('land', id, ground, art, x, ground);
	}
	/**
	 * A crowd, a wood or a row of houses: anything that other things can stand
	 * in the middle of. It is split by distance so that they can.
	 */
	scatter(id: string, x: number, things: Placed[], how: { near?: boolean; planted?: boolean } = {}): void {
		const rows = new Map<number, Placed[]>();
		for (const thing of things) {
			const foot = Math.round(thing[0]);
			rows.set(foot, [...(rows.get(foot) ?? []), thing]);
		}
		for (const [foot, row] of rows)
			this.add(
				how.near ? 'near' : 'land',
				`${id}-${foot}`,
				foot,
				row
					.sort(([a], [b]) => a - b)
					.map(([, art]) => art)
					.join(''),
				x,
				how.planted ? foot : undefined
			);
	}
	smoke(id: string, art: string, x = 200): void {
		this.add('smoke', id, 0, art, x);
	}
	haze(id: string, art: string): void {
		this.add('haze', id, 0, art, 200);
	}
	water(id: string, art: string, x = 200): void {
		this.add('water', id, 0, art, x);
	}
	near(id: string, depth: number, art: string, x = 200, ground?: number): void {
		this.add('near', id, depth, art, x, ground);
	}

	/** The same sky every time. Only what people put into it changes: see `smog`. */
	sky(): void {
		this.add('sky', 'sky', 0, SKY, 200);
	}
	/** Coal smoke hanging over a town, from 0 to 1. */
	smog(amount: number): void {
		if (!amount) return;
		const banks = range(16)
			.map((k) =>
				ellipse(
					(k * 71) % 430,
					8 + ((k * 19) % 52),
					90 + ((k * 13) % 60),
					16 + ((k * 5) % 12),
					material('smog')
				)
			)
			.join('');
		this.haze(
			'smog',
			`<g opacity="${n(amount)}">${banks}${rect(-500, -600, 1400, 860, material('pall'))}</g>`
		);
	}
}

const CLOUDS: [x: number, y: number, scale: number][] = [
	[70, 26, 0.9],
	[218, 12, 1.2],
	[340, 38, 0.75],
	[150, 58, 0.45],
	[288, 66, 0.4],
	[130, -38, 1.2],
	[330, -56, 1],
	[20, -80, 1.1],
	[220, -108, 1.2]
];
const PUFFS = [
	[0, 0, 15, 5],
	[-13, 2, 12, 3.6],
	[15, 2, 14, 3.8],
	[-4, -4.5, 9, 5.5],
	[7, -3.4, 8, 5],
	[27, 3.6, 9, 2]
];
/** Nine in the morning on 1 August, at every place and every date. */
export const SKY =
	rect(-500, -600, 1400, 860, material('sky')) +
	rect(-500, -600, 1400, 860, material('sun')) +
	CLOUDS.map(([x, y, scale]) =>
		at(x, y, scale, PUFFS.map(([cx, cy, rx, ry]) => ellipse(cx, cy, rx, ry, material('cloud'))).join(''))
	).join('');

/** Smoke always leans the same way, because it is always the same morning. */
export function smoke(x: number, y: number, size = 1, opacity = 0.5): string {
	const random = seeded(`smoke ${x} ${y}`);
	return range(16)
		.map((k) => {
			const t = Math.pow(k / 15, 1.25);
			return ellipse(
				x + t * t * 48 * size + (random() - 0.5) * 2 * size,
				y - 1 - Math.pow(t, 0.7) * 28 * size,
				(1.8 + t * 10) * size,
				(1.8 + t * 6.5) * size,
				material('smoke'),
				`opacity="${n(Math.max(0.1, opacity * 1.5 * (1 - t * 0.75)))}"`
			);
		})
		.join('');
}

export const flames = (x: number, y: number, size = 1): string =>
	at(
		x,
		y,
		size,
		ellipse(0, 0.6, 12, 2, '#3a2a20', 'opacity=".45"') +
			path('M-9 1L6-5 7-3.4-8 2.6zM9 1L-6-5-7-3.4 8 2.6z', '#4a3222') +
			path('M-10 0q-1-9 3-14 1 4 3 5 0-10 7-16 0 7 3 9 1-3 0-6 7 9 4 22z', '#e8692a') +
			path('M-7 0q0-6 3-9 1 3 2 3 1-7 5-11 0 6 3 9 2 4 1 8z', '#f6a63a') +
			path('M-3 0q0-5 3-9 1 4 3 5 1 2 0 4z', '#ffe08a')
	);

/** Glints on open water, longer and brighter towards the reader. */
export const glints = (from: number, to: number, count = 40): string =>
	`<g stroke="#fff3d6" stroke-linecap="round" fill="none">${range(3)
		.map((band) => {
			const d = range(Math.ceil(count / 3))
				.map((k) => {
					const y = from + 2 + ((band + ((k * 7.3) % 10) / 10) / 3) * (to - from);
					const w = 4 + (y - from) * 0.4;
					return `M${n((k * 61.7 + band * 23) % 400)} ${n(y)}q${n(w / 2)} -.7 ${n(w)} 0`;
				})
				.join('');
			return `<path d="${d}" stroke-width="${0.4 + band * 0.25}" opacity="${n(0.3 + band * 0.1)}"/>`;
		})
		.join('')}</g>`;

/** Two ranges of far hills, paler with distance. */
export const farHills = (back: string, front: string, colour = '#9bb49f'): string =>
	path(back, mix(colour, '#b4c8dc', 0.75)) + path(front, colour);

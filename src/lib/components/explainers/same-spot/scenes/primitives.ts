/**
 * Shapes and colour for the four scenes. Every scene is a 400 by 250 picture
 * built as strings of SVG, because one view holds a couple of thousand shapes:
 * a component per shape would cost far more than it explains. Everything here
 * is author-written, so {@html} is safe.
 *
 * Every picture is of the same moment, 1 August at nine in the morning, so the
 * sun is always low on the left: left faces are lit, right faces are shaded and
 * shadows fall to the right.
 */

/** Whole tenths: finer than a pixel at any size this is shown, and shorter. */
export const n = (value: number): string => String(Math.round(value * 10) / 10);

/** Random numbers that come out the same every time for the same name. */
export function seeded(name: string): () => number {
	let state = 2166136261;
	for (const letter of name) state = Math.imul(state ^ letter.charCodeAt(0), 16777619);
	return () => {
		state = Math.imul(state ^ (state >>> 15), 2246822507);
		state = Math.imul(state ^ (state >>> 13), 3266489909);
		state ^= state >>> 16;
		return (state >>> 0) / 4294967296;
	};
}

export const range = (count: number): number[] => Array.from({ length: count }, (_, index) => index);

const channels = (hex: string): number[] =>
	[1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));

export function mix(from: string, to: string, amount: number): string {
	const target = channels(to);
	const mixed = channels(from).map((value, index) => Math.round(value + (target[index] - value) * amount));
	return `#${mixed.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}
/* Shade leans blue and light leans warm, so nothing just gets greyer or whiter. */
export const SHADE = '#1d2438';
export const dark = (colour: string, amount: number): string => mix(colour, SHADE, amount);
export const lit = (colour: string, amount: number): string => mix(colour, '#fff0cf', amount);

export const material = (name: string): string => `url(#same-spot-${name})`;

export const rect = (x: number, y: number, w: number, h: number, fill: string, attributes = ''): string =>
	`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${attributes}/>`;

export const path = (d: string, fill: string, attributes = ''): string =>
	`<path d="${d}" fill="${fill}" ${attributes}/>`;

export const circle = (x: number, y: number, r: number, fill: string, attributes = ''): string =>
	`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${attributes}/>`;

export const ellipse = (
	x: number,
	y: number,
	rx: number,
	ry: number,
	fill: string,
	attributes = ''
): string => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" ${attributes}/>`;

export const line = (d: string, colour: string, width: number, attributes = ''): string =>
	`<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" ${attributes}/>`;

/** The outline through x, y, x, y… for joining many shapes into one path. */
export function outline(points: number[]): string {
	let d = '';
	for (let i = 0; i < points.length; i += 2) d += `${i ? 'L' : 'M'}${n(points[i])} ${n(points[i + 1])}`;
	return `${d}z`;
}
/**
 * How high a curve is at `x`. The curve is start, control, end, control, end… and
 * runs left to right, so anything on a slope can be stood on it.
 */
export function along(curve: number[], x: number): number {
	let i = 0;
	while (i + 6 < curve.length && x > curve[i + 4]) i += 4;
	const [fromX, fromY, viaX, viaY, toX, toY] = curve.slice(i, i + 6);
	const bend = fromX - 2 * viaX + toX;
	const run = viaX - fromX;
	const t =
		Math.abs(bend) < 1e-6
			? (x - fromX) / (2 * run)
			: (Math.sqrt(Math.max(0, run * run + bend * (x - fromX))) - run) / bend;
	return fromY * (1 - t) ** 2 + 2 * viaY * t * (1 - t) + toY * t * t;
}

/** The same, left open, for a line. */
export const trail = (points: number[]): string => outline(points).slice(0, -1);
export const box = (x: number, y: number, w: number, h: number): string =>
	`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
export const disc = (x: number, y: number, r: number): string =>
	`M${n(x - r)} ${n(y)}a${n(r)} ${n(r)} 0 1 0 ${n(2 * r)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-2 * r)} 0`;
/** A round-headed opening. */
export const arch = (x: number, y: number, w: number, h: number): string =>
	`M${n(x)} ${n(y + h)}V${n(y + w * 0.4)}Q${n(x + w / 2)} ${n(y - w * 0.35)} ${n(x + w)} ${n(y + w * 0.4)}V${n(y + h)}z`;

export const poly = (points: number[], fill: string, attributes = ''): string =>
	path(outline(points), fill, attributes);

export const at = (x: number, y: number, scale: number, body: string, turn = 0): string =>
	`<g transform="translate(${n(x)} ${n(y)})${turn ? ` rotate(${n(turn)})` : ''} scale(${Math.round(scale * 100) / 100})">${body}</g>`;

/** How far the foot of a side wall climbs the picture as it runs back. */
export const rise = (side: number): number => side * 0.28;

/** Where something meets the ground, and how far its shadow reaches. */
export interface Footprint {
	/** Front left corner, then the width of the front. */
	x: number;
	y: number;
	w: number;
	/** How far the shaded side runs back. */
	side?: number;
	length: number;
}
/**
 * The shadow of something standing on the ground. It starts along the foot of the
 * front and of the shaded side, so no lit ground shows between a wall and its shadow.
 * Things that touch go in together, or their shadows would darken each other.
 */
export const cast = (...standing: Footprint[]): string =>
	path(
		standing
			.map(({ x, y, w, side = 0, length }) => {
				const front = x + w;
				const back = front + side;
				const top = y - rise(side);
				const drop = length * 0.16;
				return outline([
					x,
					y,
					front,
					y,
					back,
					top,
					back + length,
					top + drop,
					front + length,
					y + drop,
					x + length,
					y + drop
				]);
			})
			.join(''),
		SHADE,
		'opacity=".26"'
	);

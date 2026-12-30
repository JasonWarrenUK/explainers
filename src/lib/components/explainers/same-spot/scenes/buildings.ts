import {
	arch,
	at,
	box,
	cast,
	dark,
	line,
	lit,
	material,
	mix,
	n,
	outline,
	path,
	poly,
	range,
	rect,
	rise,
	seeded,
	SHADE
} from './primitives';

type Texture = 'brick' | 'stone' | 'slate' | 'thatch';
const GLASS = '#37445a';

const textured = (d: string, colour: string, texture?: Texture): string =>
	path(d, colour) + (texture ? path(d, material(texture)) : '');

interface Shell {
	/** Front left corner on the ground, then the size of the front. */
	x: number;
	y: number;
	w: number;
	h: number;
	/** Height of the roof above the wall. */
	roof: number;
	/** How far the shaded side runs back. */
	side?: number;
	wall: string;
	tiles: string;
	texture?: Texture;
	covering?: Texture;
	/** False when something bigger casts the shadow for it. */
	shadow?: boolean;
}

/** A plain building with its ridge along the front: a lit face, a shaded end and a roof. */
export function shell({
	x,
	y,
	w,
	h,
	roof,
	side = 5,
	wall,
	tiles,
	texture,
	covering,
	shadow = true
}: Shell): string {
	const up = rise(side);
	const end = outline([
		x + w,
		y,
		x + w + side,
		y - up,
		x + w + side,
		y - h - up,
		x + w + side * 0.5,
		y - h - roof,
		x + w,
		y - h
	]);
	const top = outline([
		x - 1,
		y - h + 0.5,
		x + w + 0.8,
		y - h + 0.5,
		x + w + side * 0.5,
		y - h - roof,
		x + side * 0.5,
		y - h - roof
	]);
	return (
		(shadow ? cast({ x, y, w, side, length: h * 0.5 }) : '') +
		textured(end, dark(wall, 0.45), texture) +
		textured(box(x, y - h, w, h), wall, texture) +
		rect(x, y - h, w, h, material('face')) +
		textured(top, tiles, covering) +
		line(`M${n(x + side * 0.5)} ${n(y - h - roof)}H${n(x + w + side * 0.5)}`, lit(tiles, 0.4), 0.6) +
		rect(x, y - h + 0.5, w, 1.2, SHADE, 'opacity=".3"')
	);
}

interface Pane {
	x: number;
	y: number;
	w: number;
	h: number;
	glass?: string;
}
interface Glazing {
	round?: boolean;
	bars?: string;
	sill?: string;
}
/** Windows, drawn together: glass, the shadow of the wall on it, glazing bars and sills. */
export function windows(panes: Pane[], { round = false, bars, sill }: Glazing = {}): string {
	const byGlass = new Map<string, string>();
	for (const { x, y, w, h, glass = GLASS } of panes)
		byGlass.set(glass, (byGlass.get(glass) ?? '') + (round ? arch(x, y, w, h) : box(x, y, w, h)));
	const reveal = panes
		.map(({ x, y, w, h }) => box(x, y + (round ? w * 0.3 : 0), w * 0.24, h - (round ? w * 0.3 : 0)))
		.join('');
	return (
		[...byGlass].map(([glass, d]) => path(d, glass)).join('') +
		path(reveal, '#141a28', 'opacity=".45"') +
		(bars
			? line(
					panes
						.map(
							({ x, y, w, h }) =>
								`M${n(x + w / 2)} ${n(y + (round ? w * 0.15 : 0))}V${n(y + h)}M${n(x)} ${n(y + h / 2)}H${n(x + w)}`
						)
						.join(''),
					bars,
					0.3
				)
			: '') +
		(sill ? path(panes.map(({ x, y, w, h }) => box(x - 0.4, y + h, w + 0.8, 0.6)).join(''), sill) : '')
	);
}
/** An even row of windows. */
export const row = (
	from: number,
	step: number,
	count: number,
	y: number,
	w: number,
	h: number,
	glass?: string
): Pane[] => range(count).map((k) => ({ x: from + k * step, y, w, h, glass }));

export const chimney = (x: number, y: number, h = 7, colour = '#a05238', w = 3.2): string =>
	rect(x, y - h, w, h, colour) +
	rect(x + w * 0.62, y - h, w * 0.38, h, dark(colour, 0.4)) +
	rect(x - 0.4, y - h, w + 0.8, 0.9, lit(colour, 0.2)) +
	path(box(x + 0.4, y - h - 1.6, 1, 1.6) + box(x + w - 1.3, y - h - 1.6, 1, 1.6), '#a9684a');

/** A brick town house. `age` runs from 0, new, to 1: sooted and patched. */
export function brickHouse(x: number, y: number, w = 18, h = 26, age = 0, name = `${x} ${y}`): string {
	const random = seeded(`brick ${name}`);
	const brick = ['#b4573c', '#a94f38', '#c06a49', '#9d4a3a', '#b86046'][Math.floor(random() * 5)];
	const wall = dark(mix(brick, '#4b4038', age * 0.55), age * 0.12);
	const tiles = dark(['#66707c', '#5c6470', '#6f6a6b'][Math.floor(random() * 3)], age * 0.25);
	const roof = 6 + random() * 3;
	const columns = w > 17 ? 3 : 2;
	const rows = h > 25 ? 3 : 2;
	const doorAt = Math.floor(random() * columns);
	const panes: Pane[] = [];
	let door = '';
	let boards = '';
	for (let r = 0; r < rows; r++)
		for (let c = 0; c < columns; c++) {
			const px = x + (w / columns) * (c + 0.5) - 1.3;
			const py = y - h + 3.4 + (r * (h - 3)) / rows;
			if (r === rows - 1 && c === doorAt)
				door =
					rect(
						px - 0.3,
						y - 7,
						3.4,
						7,
						['#2f4a44', '#5a2c2a', '#2c3c56', '#4a3b25'][Math.floor(random() * 4)]
					) + path(box(px - 0.6, y - 7.8, 4, 0.9) + box(px - 0.6, y - 0.7, 4.2, 0.9), '#cfc2aa');
			else if (age > 0.6 && random() < 0.12) boards += box(px, py, 2.6, 4.6);
			else
				panes.push({
					x: px,
					y: py,
					w: 2.6,
					h: 4.6,
					glass: random() < 0.3 ? '#93b3c4' : random() < 0.5 ? '#4d5d70' : GLASS
				});
		}
	return (
		shell({ x, y, w, h, roof, wall, tiles, texture: 'brick', covering: 'slate' }) +
		windows(panes, { bars: '#efe6d3', sill: '#cdbfa6' }) +
		(boards ? path(boards, '#6b4a30') : '') +
		door +
		(age > 0.4
			? path(
					`M${n(x + 1)} ${n(y - h + 1)}h${n(w - 2)}l-1 ${n(4 + random() * 5)}q-2 2-4 0t-5 1t-4-1z`,
					'#1a1718',
					`opacity="${n(age * 0.3)}"`
				)
			: '') +
		chimney(x + w - 2 + random() * 3, y - h - roof + 3, 6, mix('#a05238', '#3a3230', age * 0.6))
	);
}

/** A timber-framed house, gable to the street, its upper floor jettied out. It leans as it ages. */
export function timberHouse(
	x: number,
	y: number,
	w = 18,
	h = 21,
	age = 0,
	glazed = true,
	name = `${x} ${y}`
): string {
	const random = seeded(`timber ${name}`);
	const wall = mix('#f3e8d0', '#a99a83', age * 0.75);
	const beam = mix('#4c3524', '#26201d', age);
	const tiles = mix(random() < 0.6 ? '#a8864e' : '#8f6b4a', '#5a5148', age);
	const gable = w * 0.6 + random() * 2;
	const jetty = y - h * 0.48;
	const right = x + w;
	const top = y - h;
	const apex = top - gable;
	const middle = x + w / 2;
	const beams = (d: string, width: number): string => line(d, beam, width);
	const doorX = random() < 0.5 ? x + 1.6 : right - 5;
	const windowX = doorX > middle ? x + 2 : right - 6;
	const roofSide = outline([
		middle,
		apex,
		middle + 9,
		apex - 2,
		right + 11,
		top - 0.5,
		right + 2.2,
		top + 1.6
	]);
	const art =
		cast({ x, y, w, side: 9, length: h * 0.6 }) +
		poly([right, y, right + 9, y - rise(9), right + 9, top - 2.4, right + 1.1, top], dark(wall, 0.5)) +
		textured(roofSide, dark(tiles, 0.32), 'thatch') +
		rect(x, jetty, w, y - jetty, dark(wall, 0.07)) +
		poly([x - 1.1, jetty, right + 1.1, jetty, right + 1.1, top, middle, apex, x - 1.1, top], wall) +
		rect(x, jetty, w, 1.8, SHADE, 'opacity=".35"') +
		beams(
			`M${n(x - 1.1)} ${n(jetty)}H${n(right + 1.1)}M${n(x - 1.1)} ${n(top)}H${n(right + 1.1)}M${n(x)} ${n(y)}V${n(jetty)}M${n(right)} ${n(y)}V${n(jetty)}M${n(x - 1.1)} ${n(jetty)}V${n(top)}M${n(right + 1.1)} ${n(jetty)}V${n(top)}`,
			1.2
		) +
		beams(
			`M${n(middle)} ${n(top)}V${n(apex + 2)}M${n(x + w * 0.26)} ${n(top)}V${n(top - gable * 0.45)}M${n(right - w * 0.26)} ${n(top)}V${n(top - gable * 0.45)}M${n(x + w * 0.2)} ${n(top - gable * 0.38)}H${n(right - w * 0.2)}M${n(x + w * 0.3)} ${n(jetty)}V${n(top)}M${n(right - w * 0.3)} ${n(jetty)}V${n(top)}M${n(x - 1.1)} ${n(jetty - h * 0.16)}L${n(x + w * 0.3)} ${n(top)}M${n(right + 1.1)} ${n(jetty - h * 0.16)}L${n(right - w * 0.3)} ${n(top)}`,
			0.75
		) +
		windows(
			[
				{
					x: middle - w * 0.15,
					y: top + h * 0.13,
					w: w * 0.3,
					h: h * 0.2,
					glass: glazed ? '#5f7f93' : '#2f2a28'
				},
				{ x: windowX, y: y - 6.8, w: 4, h: 3, glass: glazed ? '#4d6474' : '#2f2a28' }
			],
			{ sill: beam, bars: beam }
		) +
		rect(doorX, y - 7.4, 3.6, 7.4, mix('#5b3a22', '#2b2320', age)) +
		poly(
			[middle, apex - 0.8, right + 2.4, top + 1.8, right + 0.6, top + 1.8, middle, apex + 1.6],
			dark(tiles, 0.2)
		) +
		poly([middle, apex - 0.8, x - 2.4, top + 1.8, x - 0.6, top + 1.8, middle, apex + 1.6], lit(tiles, 0.3));
	const lean = Math.round((random() - 0.5) * 50 * age) / 10;
	return lean ? `<g transform="rotate(${lean} ${n(middle)} ${n(y)})">${art}</g>` : art;
}

/** A cottage about 28 wide at scale 1, standing on (x, y) at its middle. */
export function cottage(x: number, y: number, scale = 1, brick = false, chimneyed = true): string {
	const random = seeded(`cottage ${x} ${y}`);
	const wall = brick ? '#b05a42' : mix('#ebe0c6', '#d8c4a0', random());
	const thatch = mix('#b9975a', '#8f7a52', random());
	const pane = chimneyed ? '#5f7f93' : '#3a2f28';
	const roof = brick
		? textured('M-15.2-12.4L-11.5-23H16.5L14.8-12.4z', '#6b6a70', 'slate') +
			line('M-11.5-23H16.5', '#a9a8a8', 0.7)
		: textured('M-17-10.5Q-15-24-9-25H12Q16-24 18-10.5Q8-12.6 0-11.4T-17-10.5z', thatch, 'thatch') +
			path('M-9-25H12L12.6-22.6Q2-20.8-10-22.6z', dark(thatch, 0.22)) +
			line('M-9-25H12', lit(thatch, 0.45), 0.8) +
			line('M-17-10.6Q-8-12.4 0-11.4T18-10.5', dark(thatch, 0.45), 0.8);
	return at(
		x,
		y,
		scale,
		cast({ x: -14, y: 0, w: 28, side: 5, length: 9 }) +
			(chimneyed ? chimney(5.4, -22, 7, brick ? '#8d4433' : '#a5644c', 4.4) : '') +
			path(brick ? 'M14 0L19-1.4V-14.4L16.5-23L14-13z' : 'M14 0L19-1.4V-14L16-20L14-13z', dark(wall, 0.45)) +
			textured(box(-14, -13, 28, 13), wall, brick ? 'brick' : undefined) +
			rect(-14, -13, 28, 13, material('face')) +
			rect(-14, -11.6, 28, 1.6, SHADE, 'opacity=".28"') +
			(brick ? '' : line('M-14-1H14', dark(wall, 0.3), 1)) +
			rect(-3, -9, 5.6, 9, '#5f452e') +
			rect(1.2, -9, 1.4, 9, '#3a2a1c') +
			windows(
				[
					{ x: -11.4, y: -9, w: 5, h: 4.4, glass: pane },
					{ x: 6, y: -9, w: 5, h: 4.4, glass: pane }
				],
				{ bars: chimneyed ? '#efe6d3' : '#6b4f35', sill: dark(wall, 0.25) }
			) +
			roof
	);
}

export interface MillPlan {
	x: number;
	y: number;
	w: number;
	floors: number;
}
/** A spinning mill: floors of round-headed windows under a slate roof. `far` fades it. */
export function mill({ x, y, w, floors }: MillPlan, age = 0.3, far = 0): string {
	const random = seeded(`mill ${x} ${y}`);
	const faded = (colour: string): string => mix(colour, '#b9b3a6', far);
	const wall = faded(
		dark(mix(['#a5503a', '#96472f', '#ad5f45'][Math.floor(random() * 3)], '#463b36', age * 0.5), age * 0.1)
	);
	const h = floors * 8.6 + 3;
	const columns = Math.floor((w - 3) / 5.2);
	const step = (w - 3) / columns;
	const panes: Pane[] = [];
	let sidePanes = '';
	for (let floor = 0; floor < floors; floor++) {
		const top = y - h + 3.4 + floor * 8.6;
		for (let c = 0; c < columns; c++) {
			const chance = random();
			panes.push({
				x: x + 1.5 + step * (c + 0.5) - 1.4,
				y: top,
				w: 2.8,
				h: 5,
				glass: faded(chance < 0.18 ? '#c5d8dc' : chance < 0.55 ? '#50607a' : '#3a465c')
			});
		}
		for (const back of [2.6, 7.6]) {
			const left = x + w + back;
			const up = rise(back);
			sidePanes += outline([
				left,
				top + 0.6 - up,
				left + 2.2,
				top - up,
				left + 2.2,
				top + 4.6 - up,
				left,
				top + 5.2 - up
			]);
		}
	}
	return (
		shell({
			x,
			y,
			w,
			h,
			roof: 5,
			side: 13,
			wall,
			tiles: faded('#5a6370'),
			texture: 'brick',
			covering: 'slate'
		}) +
		windows(panes, { round: true, sill: lit(wall, 0.35) }) +
		path(
			range(floors)
				.map((floor) => box(x, y - h + 1.6 + floor * 8.6, w, 0.5))
				.join(''),
			lit(wall, 0.22)
		) +
		path(sidePanes, faded('#222a3a'))
	);
}
export function stack(x: number, y: number, h: number, far = 0): string {
	const colour = mix(['#8d4433', '#7c3d31', '#994f3a'][Math.round(x) % 3], '#b9b3a6', far);
	const body = outline([x - 4.2, y, x + 4.2, y, x + 2.7, y - h, x - 2.7, y - h]);
	return (
		textured(body, colour, 'brick') +
		path(body, material('column')) +
		path(box(x - 3.5, y - h - 0.4, 7, 1.8) + box(x - 3, y - h + 3.4, 6, 0.8), dark(colour, 0.15)) +
		rect(x - 3.5, y - h - 0.4, 2, 1.8, lit(colour, 0.35))
	);
}

/** Battlements along the top of a wall. */
export function battlements(x: number, w: number, y: number, count: number, stone: string): string {
	const gap = w / (count * 2 - 1);
	const merlon = (k: number, from: number, width: number): string =>
		box(x + (k * 2 + from) * gap, y - 2.6, gap * width, 2.8);
	return (
		path(
			range(count)
				.map((k) => merlon(k, 0, 1))
				.join(''),
			lit(stone, 0.12)
		) +
		path(
			range(count)
				.map((k) => merlon(k, 0.7, 0.3))
				.join(''),
			dark(stone, 0.4)
		)
	);
}
export const pinnacles = (points: number[][], stone: string): string =>
	path(points.map(([x, y, h]) => outline([x - 0.9, y, x + 0.9, y, x, y - h])).join(''), stone) +
	path(points.map(([x, y, h]) => outline([x, y, x + 0.9, y, x, y - h])).join(''), dark(stone, 0.4));

/** A stone block with a lit front and shaded end, for towers and the like. It may be up on a roof, so it casts nothing. */
export function block(
	x: number,
	y: number,
	w: number,
	h: number,
	side: number,
	colour: string,
	texture: Texture = 'stone'
): string {
	const end = outline([
		x + w,
		y,
		x + w + side,
		y - rise(side),
		x + w + side,
		y - h - rise(side),
		x + w,
		y - h
	]);
	return (
		textured(end, dark(colour, 0.42), texture) +
		textured(box(x, y - h, w, h), colour, texture) +
		rect(x, y - h, w, h, material('face'))
	);
}

/** A wooden or brick house in the American colonies, about 18 wide at scale 1. */
export function colonial(x: number, y: number, scale = 1, brick = false, wood = '#a08b6c'): string {
	const wall = brick ? '#b0533d' : wood;
	return at(
		x,
		y,
		scale,
		cast({ x: -9, y: 0, w: 18, side: 4, length: 6 }) +
			chimney(-2, -20, 7, '#8d4f3c', 4) +
			path('M9 0L13-1.1V-14L11-19 9-13z', dark(wall, 0.45)) +
			textured(box(-9, -13, 18, 13), wall, brick ? 'brick' : undefined) +
			(brick ? '' : line('M-9-10.4H9M-9-7.8H9M-9-5.2H9M-9-2.6H9', dark(wall, 0.3), 0.35)) +
			rect(-9, -13, 18, 13, material('face')) +
			textured('M-10.4-12.4L-7-21H11L13.6-13 10-12.4z', brick ? '#666a72' : '#6b584a', 'slate') +
			line('M-7-21H11', '#b7a590', 0.6) +
			windows(
				[
					{ x: -7, y: -9.6, w: 3, h: 3.6 },
					{ x: 4, y: -9.6, w: 3, h: 3.6 },
					{ x: -7, y: -4.6, w: 3, h: 3 },
					{ x: 4, y: -4.6, w: 3, h: 3 }
				],
				{ sill: '#e3d8c2' }
			) +
			rect(-1.6, -6, 3.2, 6, '#4a2f22')
	);
}

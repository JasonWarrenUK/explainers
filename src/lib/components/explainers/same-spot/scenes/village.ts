/**
 * The English village, looking north across the fields from a low hill.
 *
 * `stage` counts from the Restoration: 0 is 1660, -11 is 1485 and 13 is 1834.
 * It is 1 August, so the corn is standing and nearly ripe wherever the year
 * let it be. A ruined harvest is drawn as flattened corn under the usual sky.
 */
import { battlements, block, chimney, cottage, row, shell, windows } from './buildings';
import { beast, cart, person, soldier, wheel } from './figures';
import { grass, hedge, oak, sheep, tree } from './nature';
import { farHills, flames, Picture, smoke, type Placed } from './picture';
import {
	along,
	arch,
	at,
	box,
	cast,
	circle,
	dark,
	disc,
	ellipse,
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
	seeded,
	SHADE,
	trail
} from './primitives';

const RIPE = '#e3c25f';
const RUINED = '#a99a68';
const PASTURE = '#93b765';

/* The lie of the land, so that things on a slope can be stood on it: the far
   hill's skyline, the skyline of the hill the fields are on, and its foot. */
const FAR_HILL = [0, 96, 80, 62, 190, 80, 300, 98, 400, 66];
const SKYLINE = [0, 108, 110, 82, 230, 100, 350, 118, 400, 94];
const FOOT = [0, 158, 200, 146, 400, 156];
const HILL = 'M0 108Q110 82 230 100T400 94V168H0z';
/** A height on the fields' hill: 0 on the skyline, 1 at the foot. */
const slope = (x: number, down: number): number => along(SKYLINE, x) * (1 - down) + along(FOOT, x) * down;

/** A boundary running down the hill: where it leaves the skyline and where it lands. */
type Edge = readonly [top: number, bottom: number];
const across = ([top, bottom]: Edge, down: number): number => top + (bottom - top) * down;
/** The boundary's points, for a hedge or a lane. */
const downhill = (edge: Edge, from: number, to: number, aside = 0): number[] =>
	range(9).flatMap((k) => {
		const down = from + ((to - from) * k) / 8;
		const x = across(edge, down) + aside;
		return [x, slope(x, down)];
	});
/** Points along the hill at one height. */
const contour = (fromX: number, toX: number, down: number): number[] =>
	range(9).flatMap((k) => {
		const x = fromX + ((toX - fromX) * k) / 8;
		return [x, slope(x, down)];
	});

/** A piece of the hill between two boundaries, from one height down to another. */
interface Plot {
	left: Edge;
	right: Edge;
	from: number;
	to: number;
}
const between = ({ left, right }: Plot, share: number): Edge => [
	left[0] + (right[0] - left[0]) * share,
	left[1] + (right[1] - left[1]) * share
];
function plotOutline({ left, right, from, to }: Plot): string {
	const reversed = (points: number[]): number[] =>
		range(points.length / 2)
			.reverse()
			.flatMap((k) => points.slice(k * 2, k * 2 + 2));
	return outline([
		...contour(across(left, from), across(right, from), from),
		...downhill(right, from, to),
		...reversed(contour(across(left, to), across(right, to), to)),
		...reversed(downhill(left, from, to))
	]);
}

/* Boundaries lean away from the middle as they come down, as they would from here. */
const WEST_END: Edge = [-20, -40];
const WEST_HEDGE: Edge = [148, 140];
const EAST_HEDGE: Edge = [282, 292];
const EAST_END: Edge = [420, 450];
const WEST_FIELD: Plot = { left: WEST_END, right: WEST_HEDGE, from: 0, to: 1.15 };
const MIDDLE_FIELD: Plot = { left: WEST_HEDGE, right: EAST_HEDGE, from: 0, to: 1.15 };
const EAST_FIELD: Plot = { left: EAST_HEDGE, right: EAST_END, from: 0, to: 1.15 };
/* The squire's sheep pasture, at the top of the west field. */
const SHEEPFOLD: Plot = { left: WEST_END, right: [78, 76], from: 0, to: 0.32 };

/** Strips of the open fields: long and thin, each somebody's. */
function strips(field: Plot, colours: string[], count: number): string {
	const art = new Map<string, string>();
	for (const k of range(count)) {
		const colour = colours[k % colours.length];
		const strip = {
			...field,
			left: between(field, k / count),
			right: between(field, (k + 0.86) / count)
		};
		art.set(colour, (art.get(colour) ?? '') + plotOutline(strip));
	}
	return [...art]
		.map(
			([colour, d]) =>
				path(d, colour) + (colour === RIPE || colour === '#d6b250' ? path(d, material('corn')) : '')
		)
		.join('');
}

function openFields(stage: number, ruined: boolean): string {
	const corn = ruined ? RUINED : RIPE;
	const second = ruined ? '#9c9166' : '#d6b250';
	const beans = ruined ? '#8f9668' : '#a3b766';
	const fallow = '#b08d62';
	const fold = SHEEPFOLD.to;
	return (
		path(HILL, '#9fb765') +
		strips(WEST_FIELD, [corn, second, beans, corn], 20) +
		/* One great field in three lies unsown. */
		range(9)
			.map((k) =>
				path(
					plotOutline({ ...MIDDLE_FIELD, from: k * 0.13, to: k * 0.13 + 0.1 }),
					k % 2 ? fallow : lit(fallow, 0.14)
				)
			)
			.join('') +
		line(
			range(9)
				.map((k) =>
					trail(contour(across(WEST_HEDGE, k * 0.13), across(EAST_HEDGE, k * 0.13), k * 0.13 + 0.03))
				)
				.join(''),
			dark(fallow, 0.25),
			0.5,
			'opacity=".6"'
		) +
		strips(EAST_FIELD, [second, corn, corn, beans], 18) +
		hedge(downhill(WEST_HEDGE, 0, 1.1), 0.9, 0.2) +
		hedge(downhill(EAST_HEDGE, 0, 1.1), 0.9, 0.2) +
		(stage >= -10
			? path(plotOutline(SHEEPFOLD), '#8fb55f') +
				path(plotOutline(SHEEPFOLD), material('ground')) +
				(stage === -4
					? hedge(contour(0, 20, fold), 1.7, 0.1) + hedge(contour(56, 76, fold), 1.7, 0.1)
					: hedge(contour(0, 76, fold), 1.7, 0.1)) +
				hedge(downhill(SHEEPFOLD.right, 0, fold), 1.7, 0.1)
			: '')
	);
}

/** After enclosure: a dozen hedged closes, each with one owner. */
const CLOSE_HEDGES: Edge[] = [[82, 74], WEST_HEDGE, [222, 222], EAST_HEDGE, [345, 360]];
const CLOSES: Plot[] = [0.5, 0.4, 0.42, 0.5, 0.4, 0.55].flatMap((split, k) => {
	const left = CLOSE_HEDGES[k - 1] ?? WEST_END;
	const right = CLOSE_HEDGES[k] ?? EAST_END;
	return [
		{ left, right, from: 0, to: split },
		{ left, right, from: split, to: 1.15 }
	];
});
const croppedCloses = (stage: number): number[] =>
	stage === 9 ? [0, 1, 2, 4, 5, 7, 8, 11] : stage === 10 ? [0, 3, 4, 6, 8, 11] : [2, 5, 8, 11];
function enclosedFields(stage: number): string {
	const wheat = croppedCloses(stage);
	return (
		path(HILL, PASTURE) +
		CLOSES.map((close, k) => {
			const cropped = wheat.includes(k);
			const colour = cropped
				? stage === 10
					? RUINED
					: k % 2
						? RIPE
						: '#e9cd6e'
				: [PASTURE, '#a5c274', '#86ab5a'][k % 3];
			const shape = plotOutline(close);
			return (
				path(shape, colour) +
				(cropped
					? path(shape, stage === 10 ? 'none' : material('corn')) +
						line(
							range(12)
								.map((i) => trail(downhill(between(close, (i + 0.5) / 12), close.from, close.to)))
								.join(''),
							dark(colour, 0.25),
							0.4,
							'opacity=".4"'
						)
					: '')
			);
		}).join('') +
		CLOSES.filter(({ from }) => from > 0)
			.map(({ left, right, from }) => hedge(contour(across(left, from), across(right, from), from), 1.5))
			.join('') +
		CLOSE_HEDGES.map((edge) => hedge(downhill(edge, 0, 1.1), 1.5)).join('')
	);
}

/** Where the rain has laid the corn flat, and the water standing in it. */
const flattened = (plots: Plot[]): string => {
	const random = seeded('rain');
	let laid = '';
	let pools = '';
	for (const plot of plots) {
		const w = plot.right[0] - plot.left[0];
		for (let k = 0; k < w * (Math.min(plot.to, 1) - plot.from); k++) {
			const down = plot.from + 0.04 + random() * (plot.to - plot.from - 0.08);
			const px = across(between(plot, 0.02 + random() * (0.96 - 12 / w)), down);
			const py = slope(px, down);
			laid += `M${n(px)} ${n(py)}q5-2.4 11 .4M${n(px + 1)} ${n(py + 1.4)}q5-2 10 .6`;
			if (k % 4 === 0) pools += `M${n(px)} ${n(py + 3)}q5-1.6 10 0t-10 0z`;
		}
	}
	return line(laid, '#75683f', 0.9, 'opacity=".75"') + path(pools, '#a9c7d0', 'opacity=".9"');
};

/* The edges of the turnpike, as x for a given y. */
const verge = {
	left: (y: number): number => along([160, 196, 212, 236, 250, 206], y),
	right: (y: number): number => along([160, 204, 206, 262, 250, 272], y)
};
/** The common once it is fenced: along the hedge line, then down beside the road. */
const FENCED_COMMON = `M0 201Q90 193 206 205L${range(9)
	.map((k) => 206 + k * 5.5)
	.map((y) => `${n(verge.left(y) - 3)} ${n(y)}`)
	.join('L')}H0z`;

function church(stage: number): string {
	const stone = '#d6cfbc';
	const glass = stage <= -9 ? '#8a3f58' : '#46505f';
	return (
		cast({ x: 190, y: 155.7, w: 22, side: 6, length: 20 }, { x: 212, y: 154, w: 38, side: 7, length: 12 }) +
		shell({
			shadow: false,
			x: 210,
			y: 154,
			w: 40,
			h: 23,
			roof: 11,
			side: 7,
			wall: stone,
			tiles: '#84838a',
			texture: 'stone',
			covering: 'slate'
		}) +
		windows(row(217, 9.6, 3, 137, 4.6, 10, glass), { round: true, bars: stone, sill: lit(stone, 0.4) }) +
		path(
			[214, 224, 233.6, 243].map((x) => `M${x} 154L${x + 0.3} 135H${x + 1.7}L${x + 2} 154z`).join(''),
			lit(stone, 0.25)
		) +
		block(190, 155.7, 22, 49.7, 6, stone) +
		path(
			box(189, 126, 2.4, 29.7) + box(189.4, 106, 1.8, 20) + box(190, 123, 22, 0.9) + box(190, 137, 22, 0.9),
			lit(stone, 0.4)
		) +
		windows([{ x: 198, y: 110, w: 5.6, h: 9.6, glass: '#3a3f4a' }], { round: true, sill: lit(stone, 0.4) }) +
		windows([{ x: 198.6, y: 126.6, w: 4.6, h: 8.4, glass }], { round: true, bars: stone }) +
		path(arch(197.6, 144.7, 7, 11), '#54402e') +
		battlements(190, 22, 106, 5, stone) +
		line('M201 104V94', '#5b452f', 0.7) +
		path('M201 94l5 1.4-5 1.4z', '#c79a2e')
	);
}

function manor(bricked: boolean): string {
	const wall = '#d9c8a4';
	return (
		chimney(281, 128, 9, '#a5644c', 5) +
		shell({
			x: 262,
			y: 157,
			w: 28,
			h: 21,
			roof: 10,
			side: 7,
			wall,
			tiles: '#96684d',
			texture: 'stone',
			covering: 'slate'
		}) +
		windows(
			range(3).flatMap((c) =>
				[0, 1].map((r) => ({
					x: 265 + c * 8.6,
					y: 139.4 + r * 8.6,
					w: 4.4,
					h: 5,
					glass: bricked && (c + r) % 2 ? '#a5533e' : '#46566a'
				}))
			),
			{ bars: bricked ? undefined : '#efe6d3', sill: lit(wall, 0.4) }
		) +
		rect(273.6, 149, 4.4, 8, '#54402e')
	);
}

/** The lane from the squire's park down to the village, beside the hedge and round behind the old manor. */
const DRIVE = downhill(EAST_HEDGE, 0, 1.1, 3);
const park = (): string =>
	path('M276 103Q306 70 346 69T400 76V104Q340 96 276 103z', '#a4c281') +
	line(`M337.5 80Q337 91 310 97T${n(DRIVE[0])} ${n(DRIVE[1])}`, '#e2d6b4', 1.4);

/** The squire's new house, half a mile off across its park. */
function greatHouse(refaced: boolean): string {
	const wall = refaced ? '#f0e6cf' : '#d9b48f';
	return (
		shell({ x: 320, y: 80, w: 35, h: 16, roof: 4, side: 5, wall, tiles: '#8b9098', covering: 'slate' }) +
		windows(
			[0, 1].flatMap((r) => row(322.6, 4.5, 7, 66 + r * 6.8, 2, 3.8)),
			{ sill: lit(wall, 0.5) }
		) +
		(refaced
			? path(box(331, 65, 13, 15), lit(wall, 0.4)) +
				path(
					range(4)
						.map((k) => box(331.4 + k * 3.7, 65, 1.3, 15))
						.join(''),
					'#fffaf0'
				) +
				path(
					range(4)
						.map((k) => box(332.4 + k * 3.7, 65, 0.5, 15))
						.join(''),
					'#b5a98e'
				) +
				poly([329.6, 65, 337.5, 59.6, 345.4, 65], '#fffaf0')
			: poly([331, 64, 337.5, 60, 344, 64], lit(wall, 0.3))) +
		rect(336, 74, 3, 6, '#54402e')
	);
}

const abbey = (): string => {
	const stone = '#d2c4a6';
	return (
		cast({ x: 126, y: 86, w: 41, side: 4, length: 8 }) +
		shell({
			shadow: false,
			x: 126,
			y: 86,
			w: 32,
			h: 13,
			roof: 7,
			side: 4,
			wall: stone,
			tiles: '#86858c',
			covering: 'slate'
		}) +
		windows(row(129, 5.4, 5, 75.4, 2.6, 7, '#5a5160'), { round: true }) +
		block(156, 86, 11, 30, 4, stone) +
		windows(row(158, 4.4, 2, 60, 2.6, 7, '#4a4650'), { round: true }) +
		battlements(156, 11, 56, 4, stone)
	);
};
const abbeyRuins = (): string => {
	const stone = '#c9bc9f';
	return (
		path(
			'M126 87V77l3-2 1 5 3-1V87zM136 87V72q3-5 6 0V87h-1.6V74q-1.4-2.6-2.8 0V87zM146 87V79l3 1 2-3 3 3V87z',
			stone
		) +
		path('M157 88V62l3-4 2 8 5-3V88z', stone) +
		path('M164 65l3-2V88H163zM131 80l2-1V87H130zM152 79l2 1V87H151z', dark(stone, 0.4)) +
		path(arch(159, 70, 3, 8), '#8fb28e') +
		path(disc(135, 87, 1.4) + disc(145, 87.4, 1.6) + disc(155, 88, 1.8), dark(stone, 0.2))
	);
};

const maypole = (): string =>
	ellipse(158, 188, 14, 1.6, SHADE, 'opacity=".22"') +
	rect(149, 140, 2.2, 48, '#a9774e') +
	rect(150.4, 140, 0.8, 48, '#6b4a30') +
	line('M150 143Q149 166 137 180M150 143Q151 166 163 180', '#c03a4a', 0.9) +
	line('M149 143Q147 160 144 178M151 143Q153 160 156 178', '#f3ead2', 0.9) +
	ellipse(150, 143, 5.4, 1.8, 'none', 'stroke="#5f8a3e" stroke-width="1.8"') +
	person(134, 187, '#7a3f55', 1) +
	person(166, 188, '#6a5a3a', 1);

const cross = (x: number, y: number, wood: boolean): string =>
	path(box(x - 1.2, y - 15, 2.4, 15) + box(x - 5, y - 11, 10, 2.2), wood ? '#8a6440' : '#cfc8b4') +
	rect(x + 0.4, y - 15, 0.8, 15, wood ? '#5b4028' : '#928c7c') +
	rect(x - 5, y - 1, 10, 3, '#bdb6a2');

const threshing = (wrecked: boolean): string => {
	const body = wrecked ? '#6b4438' : '#a8492f';
	const machine =
		rect(122, 169, 26, 11, body) +
		rect(122, 169, 26, 1.8, lit(body, 0.3)) +
		rect(140, 171, 8, 9, dark(body, 0.3)) +
		path('M124 169l3-5h9l3 5z', dark(body, 0.15)) +
		circle(134, 175, 3.4, '#3a3734') +
		circle(134, 175, 1.4, '#b9ae98');
	return (
		cast({ x: 122, y: 184, w: 26, length: 8 }) +
		(wrecked ? `<g transform="rotate(13 135 178)">${machine}</g>` : machine) +
		wheel(127, 182, 3.6) +
		(wrecked
			? wheel(150, 186, 3.2) + line('M120 187l8-3M140 188l9-2M151 181l6 3', '#6b5138', 1.6)
			: wheel(143, 182, 3.6)) +
		(wrecked
			? ''
			: ellipse(174, 183, 21, 6.6, 'none', 'stroke="#a08a5c" stroke-width="2.4"') +
				line('M148 176L174 176M174 176L160 180M174 176L188 185', '#5b452f', 1.4) +
				rect(173, 172, 2.4, 12, '#5b452f') +
				beast(161, 183, '#54402e', 0.75) +
				beast(188, 189, '#8a4b32', 0.75))
	);
};

const gorse = (x: number, y: number): string =>
	path(disc(x, y, 5) + disc(x + 5, y + 1, 4) + disc(x - 5, y + 1.4, 3.6), '#4a6a36') +
	path(disc(x - 1.4, y - 1.4, 3.6) + disc(x + 4, y - 0.6, 2.6), '#6b8f45') +
	path(
		range(7)
			.map((k) => disc(x - 5 + k * 1.8, y - 2 - ((k * 5) % 4), 0.8))
			.join(''),
		'#f0cf3f'
	);
const geese = (left: number): Placed[] =>
	[
		[left + 6, 236],
		[left + 18, 241],
		[left, 244]
	].map(([x, y]) => [
		y + 3,
		ellipse(x + 2, y + 3, 4.6, 0.8, SHADE, 'opacity=".25"') +
			ellipse(x, y, 4.2, 2.4, '#fbf8ef') +
			path(
				`M${x - 4} ${y + 0.4}Q${x} ${y + 3.6} ${x + 4} ${y + 0.4}Q${x} ${y + 2} ${x - 4} ${y + 0.4}z`,
				'#c9c3b2'
			) +
			line(`M${x + 3} ${y}q2.4-2 1.6-5.6`, '#fbf8ef', 1.4) +
			path(`M${x + 4.4} ${y - 6.6}l3 1-3 .9z`, '#e8923a')
	]);

export function village(stage: number): Picture {
	const p = new Picture();
	const enclosed = stage >= 8;
	const wartime = stage === 9;
	const estate = stage >= 4;
	const ruined = [2, 10, -7, -5].includes(stage);
	const chimneys = stage >= -6;

	p.sky();
	p.base(
		'far-hill',
		farHills('M0 88Q90 50 200 70T400 54V170H0z', 'M0 96Q80 62 190 80T400 66V170H0z', '#a5c198')
	);
	if (wartime) {
		/* From just under the far skyline down to the fields, stopping short of the park. */
		const top = range(9).flatMap((k) => [192 + k * 9.5, along(FAR_HILL, 192 + k * 9.5) + 2]);
		const wheat = outline([...top, 270, 112, 188, 112]);
		p.land(
			'high-wheat',
			84,
			path(wheat, RIPE) +
				path(wheat, material('corn')) +
				hedge(top, 0.8, 0.3) +
				hedge([268, along(FAR_HILL, 268) + 2, 270, 112], 0.8, 0.3),
			240
		);
	}
	if (estate) {
		p.land('park', 69, park(), 338);
		p.stand('great-house', 338, 80, greatHouse(stage >= 10));
		p.scatter(
			'park-trees',
			338,
			[290, 298, 372].map((x) => [92 - (x % 5), tree(x, 92 - (x % 5), 0.55, 0.25)]),
			{ planted: true }
		);
		p.land(
			'park-fence',
			97,
			line(
				range(9)
					.map((k) => 362 + k * 5)
					.map((x) => `M${x} ${n(along(SKYLINE, Math.min(x, 400)) - 1)}v-6`)
					.join('') +
					trail(range(9).flatMap((k) => [361 + k * 5, along(SKYLINE, Math.min(361 + k * 5, 400)) - 4.6])),
				'#6b5138',
				0.9
			),
			382
		);
	}
	p.scatter(
		'wood',
		366,
		range(estate ? 6 : 9).map((k) => {
			/* Part of the way down from the far skyline, or just inside the park fence. */
			const x = estate ? 366 + k * 7 : 322 + k * 9.4;
			const edge = along(SKYLINE, Math.min(x, 400));
			const y = (estate ? edge - 7 : along(FAR_HILL, x) * 0.6 + edge * 0.4) - (k % 2) * 3.4;
			return [y, tree(x, y, 0.85, 0.2, '#4f7d3c')];
		}),
		{ planted: true }
	);
	p.stand('abbey', 146, 90, stage <= -10 ? abbey() : abbeyRuins());
	if (stage === -5) {
		/* On the crest, its three feet where the ground is. */
		const ground = (x: number): number => along(FAR_HILL, x) + 2.4;
		const top = ground(60) - 14;
		p.stand(
			'beacon',
			60,
			ground(60),
			poly(
				[55, ground(55), 64, ground(64), 80, ground(80) + 1.6, 70, ground(70) + 2.6],
				SHADE,
				'opacity=".2"'
			) +
				line(
					`M60 ${n(ground(60) + 0.6)}V${n(top)}M55.4 ${n(ground(55.4))}L60 ${n(top + 2)}L64.6 ${n(ground(64.6))}`,
					'#5b452f',
					1.4
				) +
				poly([55, top - 2, 65, top - 2, 63, top + 3, 57, top + 3], '#3a3f47') +
				flames(60, top - 1, 0.55)
		);
		p.smoke('beacon-smoke', smoke(61, top - 14, 0.7, 0.55), 60);
	}
	if (stage === 13)
		p.stand(
			'workhouse',
			96,
			79,
			/* On the crest, where the ground is level enough to build. */
			shell({
				x: 80,
				y: 78,
				w: 34,
				h: 10,
				roof: 4,
				side: 4,
				wall: '#a26a54',
				tiles: '#646971',
				covering: 'slate'
			}) +
				shell({
					x: 93,
					y: 78,
					w: 8,
					h: 15,
					roof: 4,
					side: 3,
					wall: '#94604c',
					tiles: '#5a5f68',
					covering: 'slate'
				}) +
				windows([
					...row(82, 3.6, 3, 71, 1.8, 3),
					...row(103, 3.6, 3, 71, 1.8, 3),
					...row(95, 3.2, 2, 66, 1.6, 3)
				])
		);

	p.land(
		'fields',
		98,
		`<clipPath id="same-spot-hill"><path d="${HILL}"/></clipPath><g clip-path="url(#same-spot-hill)">${enclosed ? enclosedFields(stage) : openFields(stage, ruined)}${estate ? line(trail(DRIVE), '#e2d6b4', 1.8) : ''}${
			ruined
				? flattened(
						stage === 10
							? croppedCloses(stage).map((k) => CLOSES[k])
							: [
									{ ...WEST_FIELD, from: SHEEPFOLD.to + 0.05 },
									{ ...WEST_FIELD, left: [84, 82], to: SHEEPFOLD.to + 0.05 },
									EAST_FIELD
								]
					)
				: ''
		}${rect(0, 80, 400, 90, material('ground'))}</g>`
	);
	if (stage >= -10 && !enclosed)
		p.land(
			'flock',
			112,
			[
				[14, 0.12],
				[30, 0.21],
				[42, 0.1],
				[62, 0.2],
				[50, 0.26]
			]
				.map(([x, down], k) => sheep(x, slope(x, down), 1.1, k % 2 ? 1 : -1))
				.join(''),
			40
		);
	if (stage === -2)
		p.land(
			'plough-team',
			139,
			beast(172, 136, '#8a4b32', 0.75) +
				beast(185, 137, '#d8cbb0', 0.75) +
				line('M165 131L156 136M158 136l-5 4', '#4a3626', 1.4) +
				person(152, 140, '#6a4a3a', 0.72, undefined, { skirt: false }),
			168
		);
	if (enclosed) {
		const grown = [0.5, 0.62, 0.78, 0.95, 1.1, 1.3][stage - 8];
		p.scatter(
			'hedgerow-trees',
			200,
			[
				[46, 0.5],
				[across(CLOSE_HEDGES[0], 0.75), 0.75],
				[128, 0.4],
				[across(WEST_HEDGE, 0.62), 0.62],
				[176, 0.42],
				[across(CLOSE_HEDGES[2], 0.3), 0.3],
				[across(EAST_HEDGE, 0.3) - 1, 0.3],
				[318, 0.4],
				[across(CLOSE_HEDGES[4], 0.7), 0.7],
				[386, 0.55]
			].map(([x, down]) => [slope(x, down), tree(x, slope(x, down), grown, 0.08)]),
			{ planted: true }
		);
		p.land(
			'canal',
			135,
			path('M-5 139Q190 130 405 141v5Q190 134.6-5 144.6z', '#c8b98f') +
				path('M-5 140Q190 131 405 142v3Q190 133.4-5 143.4z', '#6fa0ac') +
				line('M20 141.4Q100 137 170 136.4M220 136.6Q300 138 380 142.6', '#e8f2f0', 0.5, 'opacity=".8"') +
				path('M176 133h20l-2 4.4h-16z', '#7a2f25') +
				rect(181, 130, 10, 3.2, '#c79a2e') +
				beast(214, 134.6, '#54402e', 0.4)
		);
		p.stand('new-farm', 110, 134, cottage(108, 133, 0.7, true));
		if (stage >= 9) p.stand('new-farm-wing', 126, 134, cottage(127, 133.4, 0.56, true));
	}

	p.land(
		'green',
		146,
		path('M0 158Q200 146 400 156V250H0z', '#93b862') +
			path('M0 158Q200 146 400 156V250H0z', material('ground')) +
			line('M0 158.4Q200 146.4 400 156.4', '#c3d68e', 0.8)
	);
	p.land('church', 154, church(stage), 215);
	p.land('manor', 157, manor(stage >= 2), 276);
	if (stage === -7) p.stand('cross', 173, 164, cross(173, 162, true));
	else if (stage <= -9) p.stand('cross', 173, 164, cross(173, 162, false));
	else if (stage === -8)
		p.land('cross-stump', 163, rect(170, 157, 6, 3, '#cfc8b4') + rect(168, 160, 10, 3, '#bdb6a2'), 173);
	const graves = stage === 5 ? 9 : stage === -7 ? 8 : stage >= 1 ? 4 : 0;
	if (graves) {
		const stone = stage === 5 || stage === -7 ? '#f1ebdc' : '#c4bda9';
		p.land(
			'graves',
			163,
			path(
				range(graves)
					.map((k) => arch(214 + k * 4.4, 157 + (k % 2) * 3.4, 2.6, 4.6))
					.join(''),
				stone
			) +
				path(
					range(graves)
						.map((k) => box(215.8 + k * 4.4, 158 + (k % 2) * 3.4, 0.8, 3.6))
						.join(''),
					dark(stone, 0.35)
				) +
				(graves > 4
					? path(
							range(graves)
								.map((k) => box(213.8 + k * 4.4, 161.8 + (k % 2) * 3.4, 3, 1.6))
								.join(''),
							'#9a7b52'
						)
					: ''),
			230
		);
	}

	const homes = [
		[54, 160],
		[90, 165],
		[314, 166],
		[22, 164],
		[124, 159]
	];
	homes.slice(0, stage < -9 ? 3 : stage < -6 ? 4 : 5).forEach(([x, y], k) => {
		const rebuilt = k === 0 && stage >= 3;
		const brick = rebuilt || (stage >= 11 && k % 2 === 1);
		p.stand(
			`home-${k}${brick ? '-brick' : ''}`,
			x,
			y + 1,
			cottage(x, y, rebuilt ? 1.12 : 0.84, brick, chimneys)
		);
	});
	if (stage < -9)
		p.land(
			'empty-plots',
			160,
			[
				[22, 164],
				[124, 161]
			]
				.map(
					([x, y]) =>
						path(`M${x - 13} ${y}q13-7 26 0z`, '#7da653') +
						line(`M${x - 11} ${y - 0.4}q11-6 22 0`, '#a9c777', 0.8)
				)
				.join('')
		);
	p.smoke(
		'hearths',
		(chimneys
			? [
					[59.6, 136],
					[95, 141],
					[319, 142],
					[27, 140]
				]
			: [
					[54, 140],
					[90, 145],
					[314, 146]
				]
		)
			.map(([x, y]) => smoke(x, y, 0.32, chimneys ? 0.4 : 0.3))
			.join('')
	);

	if (stage < 2)
		p.stand(
			'barn',
			353,
			166,
			shell({
				x: 338,
				y: 165,
				w: 30,
				h: 17,
				roof: 12,
				side: 8,
				wall: '#8d6b48',
				tiles: '#b0905a',
				covering: 'thatch'
			}) +
				line(
					range(7)
						.map((k) => `M${341 + k * 4} 149V165`)
						.join(''),
					'#5f452e',
					0.5
				) +
				rect(348, 151, 11, 14, stage === 1 ? '#211913' : '#5b4028') +
				(stage === 1
					? path('M348 151l-4 2v13l4-1zM359 151l4 2v13l-4-1z', '#7a5635') +
						person(346, 169, '#3b3f52', 0.85) +
						person(364, 169, '#6a4a3a', 0.85) +
						person(355, 168, '#4a4f58', 0.8)
					: line('M353.5 151V165M348 151L353.5 165M359 151L353.5 165', '#3a2a1c', 0.6))
		);
	else
		p.stand(
			'baptist-house',
			353,
			166,
			shell({
				x: 339,
				y: 165,
				w: 27,
				h: 18,
				roof: 9,
				side: 7,
				wall: '#e6dcc6',
				tiles: '#85735f',
				covering: 'slate'
			}) +
				windows(row(342, 17, 2, 151, 4.6, 8), { round: true, bars: '#efe6d3', sill: '#cbbfa5' }) +
				rect(350, 155, 5.6, 10, '#54402e')
		);
	if (stage >= 11)
		p.stand(
			'methodist-chapel',
			311,
			193,
			shell({
				x: 297,
				y: 192,
				w: 27,
				h: 20,
				roof: 9,
				side: 7,
				wall: '#ab5540',
				tiles: '#62666f',
				texture: 'brick',
				covering: 'slate'
			}) +
				windows(row(300, 16.6, 2, 176, 4.6, 9), { round: true, bars: '#efe6d3', sill: '#dccfb4' }) +
				path(arch(307.6, 180, 6, 12), '#3b2f28') +
				rect(306, 175.4, 9, 2, '#e7dcc4')
		);

	const turnpike = stage >= 6;
	p.land(
		'road',
		158,
		path(
			`M206 250Q236 212 196 160h8Q262 206 ${turnpike ? 272 : 240} 250z`,
			turnpike ? '#dccdaa' : '#bfa274'
		) +
			line(
				turnpike
					? 'M214 250Q243 212 201 164M258 250Q254 208 204 164'
					: 'M213 250Q240 212 200 164M230 250Q246 206 203 166',
				turnpike ? '#b5a27a' : '#96794f',
				1,
				'opacity=".7"'
			) +
			(turnpike
				? line('M205 250Q235 212 196 160M272 250Q262 206 204 160', '#f0e6cd', 0.8)
				: grass(208, 216, 226, 8, '#8fa550', 20)),
		230
	);
	if (turnpike) {
		p.near('toll-house', 209, cottage(271, 209, 1, true), 271, 209);
		/* The gate shuts the whole road: a post on each verge. */
		const left = verge.left(206) - 1.4;
		const right = verge.right(206) + 1.4;
		p.near(
			'toll-gate',
			207,
			ellipse(left + 3, 206.4, 4.4, 0.8, SHADE, 'opacity=".25"') +
				ellipse(right + 3, 206.4, 4.4, 0.8, SHADE, 'opacity=".25"') +
				line(`M${n(left)} 206V191M${n(right)} 206V191`, '#5b452f', 2.4) +
				path(
					box(left + 1, 195, right - left - 2, 1.8) + box(left + 1, 201, right - left - 2, 1.6),
					'#fbf7ec'
				) +
				line(`M${n(left + 2)} 202L${n(right - 2)} 195`, '#fbf7ec', 1.2),
			234,
			207
		);
	}
	if (stage >= 6)
		for (const k of range(stage < 9 ? 2 : stage < 11 ? 3 : 4))
			p.stand(`common-edge-${k}`, 17 + k * 28, 188, cottage(17 + k * 28, 187, 0.94, stage >= 9, true));
	else if (stage >= -4) p.stand('squatters', 22, 188, cottage(22, 187, 0.86));

	/* The common, until it is somebody's. */
	if (!enclosed) {
		p.near('common', 193, grass(0, 200, 206, 60, '#7f9f48', 42), 100);
		p.scatter(
			'gorse',
			100,
			/* Clear of the animals, which never wade into it. */
			[
				[14, 237],
				[38, 231],
				[76, 241],
				[178, 239],
				[197, 230]
			].map(([x, y]) => [y, gorse(x, y)]),
			{ near: true }
		);
		p.scatter(
			'common-beasts',
			100,
			[
				[213, beast(56, 213, '#8a4b32', 1.15)],
				...(stage === 6 ? [] : [[228, beast(104, 228, '#e4dac6', 1.05)] satisfies Placed]),
				/* They make room for the field preacher's crowd. */
				...geese(stage === 6 ? 92 : 124)
			],
			{ near: true }
		);
	} else {
		const crop = wartime ? RIPE : '#a6c56e';
		p.near(
			'common',
			193,
			path(FENCED_COMMON, crop) +
				(wartime ? path(FENCED_COMMON, material('corn')) : grass(0, 200, 212, 50, '#83a550', 36)) +
				line(
					range(11)
						.map((k) => `M${2 + k * 20} ${n(210 + (k > 5 ? (k - 5) * 1.2 : 0))}v-14`)
						.join('') + 'M210 213v-10',
					'#6b5138',
					2
				) +
				line('M0 199L110 198 210 206M0 204.6L110 203.6 210 211.6', '#8a6a48', 1.5) +
				line('M0 198.4L110 197.4 210 205.4', '#c7a87c', 0.5) +
				(wartime
					? ''
					: [
							[50, 232],
							[112, 238],
							/* Where the labourers gather. */
							...(stage === 12 ? [] : [[150, 228]]),
							[24, 243]
						]
							.map(([x, y], k) => sheep(x, y, 2.1, k % 2 ? 1 : -1))
							.join('')),
			100
		);
	}
	p.near('elm', 249, oak('village elm', 399, 247, 0.4 + ((stage + 11) / 24) * 0.7, '#64873c'), 390, 249);
	p.near('end-cottage', 227, cottage(338, 227, 1.5, false, chimneys), 338);
	p.near(
		'spinner',
		228,
		stage < 9
			? line('M364 226V214H372M368 226V214', '#6b5138', 1.2) +
					wheel(369, 218, 5) +
					person(379, 228, '#7a3f55', 1.1, undefined, { skirt: true })
			: person(374, 229, '#7a3f55', 1.1, undefined, { skirt: true }),
		370
	);

	events(p, stage);
	return p;
}

/** What was going on in one particular stop, over the top of everything that lasts. */
function events(p: Picture, stage: number): void {
	const crowd = (list: number[][], coats: string[], scale: number, skirt?: boolean): Placed[] =>
		list.map(([x, y], k) => [
			y,
			person(x, y, coats[k % coats.length], scale, undefined, skirt === undefined ? {} : { skirt })
		]);
	const near = { near: true };
	const plain = ['#6a4a3a', '#3b3f52', '#7a3f55'];

	if ((stage >= 0 && stage < 6) || stage <= -3) p.stand('maypole', 150, 189, maypole());
	if (stage === -2)
		p.land(
			'maypole-scar',
			187,
			ellipse(150, 187, 15, 4, '#b79c72') + ellipse(150, 187, 3, 1, '#6b5138'),
			150
		);
	if (stage === 0)
		p.near(
			'feast',
			207,
			crowd(
				range(4).map((k) => [88 + k * 9, 197]),
				['#7a3f55', '#3b3f52', '#8c4a3a', '#8a7a3a'],
				0.95
			)
				.map(([, art]) => art)
				.join('') +
				line('M84 198V207M120 198V207', '#6b4a2e', 1.6) +
				rect(81, 194, 42, 4, '#f3ead6') +
				rect(81, 197, 42, 1.4, '#c9bda2') +
				path(
					range(4)
						.map((k) => disc(87 + k * 9.6, 193.4, 1.8))
						.join(''),
					'#b3702c'
				),
			100
		);
	if (stage === -9) p.near('stone-cart', 223, cart(246, 223, '#d8cbb0'), 250);
	if (stage === -3)
		p.near(
			'emigrants',
			227,
			cart(242, 222, '#a5815a') +
				person(270, 227, '#7a3f55', 1, undefined, { skirt: true }) +
				person(278, 227, '#3b3f52', 0.68) +
				person(285, 227, '#6a4a3a', 0.58) +
				person(222, 230, '#4a4f58', 1.05, undefined, { skirt: false }),
			250
		);
	if (stage === -8) {
		p.smoke('image-smoke', smoke(251, 160, 1, 0.6), 250);
		p.scatter('images', 250, [
			[181, flames(249, 181, 0.95)],
			...crowd(
				[
					[228, 183],
					[233, 186],
					[266, 184],
					[273, 182]
				],
				['#3b3f52', '#1f1f24', '#6a4a3a'],
				0.9,
				false
			)
		]);
	}
	if (stage === -5)
		p.scatter(
			'beggars',
			228,
			crowd(
				range(5).map((k) => [214 + k * 8, 196 + (k % 2) * 6]),
				['#8a8068', '#7a705c'],
				0.95
			),
			near
		);
	if (stage === -4)
		p.scatter(
			'hedge-breakers',
			48,
			range(9).map((k) => {
				const y = slope(22 + k * 5.4, SHEEPFOLD.to) + 3 + (k % 2) * 2.4;
				return [
					y,
					person(22 + k * 5.4, y, ['#6a4a3a', '#3b3f52', '#5a5133'][k % 3], 0.75) +
						line(`M${n(24 + k * 5.4)} ${n(y - 7)}l3.4-5`, '#6b5138', 0.8)
				];
			})
		);
	if (stage === -2)
		p.scatter(
			'soldiers',
			195,
			range(12).map((k) => {
				const y = 203 + Math.floor(k / 6) * 10;
				return [y, soldier(174 + (k % 6) * 9, y, k % 2 ? '#a5573f' : '#8a7a5a', 0.95, true)];
			}),
			near
		);
	if (stage === -1) {
		p.scatter(
			'preacher',
			180,
			[
				[208, person(156, 208, '#59606b', 1.35, undefined, { skirt: true })],
				...crowd(
					range(5).map((k) => [172 + k * 7, 213 + (k % 2) * 4]),
					plain,
					1
				)
			],
			near
		);
		p.land(
			'doorstep',
			184,
			person(223, 184, '#7a3f55', 0.95, undefined, { skirt: true }) +
				person(231, 184, '#3b3f52', 0.95, undefined, { skirt: false }),
			227
		);
	}
	if (stage === 2)
		p.land(
			'taxman',
			178,
			person(182, 178, '#23242b', 1.05, undefined, { skirt: false, hat: 'cocked' }) +
				rect(184.4, 169, 4.4, 5.4, '#fbf6e6') +
				rect(186.6, 169, 0.4, 5.4, '#8a7f6a'),
			182
		);
	if (stage === 3)
		p.scatter(
			'recruiters',
			170,
			[
				[216, soldier(164, 216, '#b3303a', 1.45)],
				[
					217,
					soldier(184, 217, '#b3303a', 1.3) +
						rect(185, 206, 8, 7, '#f0e4c8', 'rx="1.6"') +
						line('M185 207.4H193M185 211.6H193', '#8c3a30', 1)
				],
				...crowd(
					[
						[142, 212],
						[150, 217]
					],
					plain,
					1.05,
					false
				)
			],
			near
		);
	if (stage === 5)
		p.near(
			'pedlar',
			216,
			person(166, 216, '#5a5133', 1.35, undefined, { skirt: false }) +
				rect(168, 203, 8, 8, '#8a5a3a') +
				rect(168, 203, 8, 1.6, '#c79a62') +
				line('M170 203V196M173 203V195', '#c25b6a', 1),
			168
		);
	if (stage === 6) {
		const listeners = ['#7a3f55', '#3b6a8a', '#8c6a3a'];
		p.scatter('walking-over', 186, crowd([[186, 190]], listeners, 0.72));
		p.scatter(
			'preacher',
			140,
			[
				...crowd(
					[
						[62, 197],
						[76, 204],
						[90, 196],
						[104, 206],
						[112, 198]
					],
					listeners,
					0.72
				),
				[
					212,
					rect(139, 206, 12, 6, '#8a5a3a') +
						rect(139, 206, 12, 1.4, '#c79a62') +
						person(145, 206, '#23242b', 1.25, undefined, { skirt: false, hat: 'none' })
				],
				...crowd(
					range(9).map((k) => [124 + (k % 5) * 10, 226 + (k > 4 ? 8 : 0)]),
					plain,
					0.95
				)
			],
			near
		);
	}
	if (stage === 7) {
		p.land(
			'surveyors',
			137,
			person(156, 134, '#23242b', 1.15, undefined, { skirt: false, hat: 'cocked' }) +
				person(183, 137, '#6a4a3a', 1.15, undefined, { skirt: false }) +
				line('M161 134L163.6 125L166 134', '#5b452f', 0.8) +
				rect(161.6, 122, 4.4, 2.6, '#b98a3c') +
				line('M166 125L181 129', '#1b1f24', 0.6),
			162
		);
		p.near(
			'waggon',
			226,
			at(
				-4,
				2,
				1,
				cart(246, 226, '#e0c98c') +
					path('M247 218Q250 206 256 206T266 218z', '#efe5cd') +
					path('M257 206Q265 207 266 218H260z', '#b9ad92')
			),
			248
		);
	}
	if (stage === 9)
		p.scatter(
			'relief-queue',
			222,
			crowd(
				range(8).map((k) => [206 + k * 6.4, 170 + (k % 2) * 1.4]),
				['#6a5a4a', '#4a4f58', '#7a5a5c'],
				0.8
			)
		);
	if (stage === 10)
		p.scatter(
			'road-gang',
			228,
			range(4).map((k) => {
				const x = 219 + k * 10;
				const y = 228 + (k % 2) * 6;
				return [
					y,
					person(x, y, '#6a6040', 1.05, undefined, { skirt: false }) +
						line(`M${x + 3} ${y - 7}l5 8`, '#8a6440', 1) +
						path(disc(x + 9, y + 3, 1.8) + disc(x + 12, y + 4, 1.3), '#9a9284')
				];
			}),
			near
		);
	if (stage === 11 || stage === 12) p.land('threshing-machine', 184, threshing(stage === 12), 140);
	if (stage === 12) {
		p.land(
			'stack',
			186,
			ellipse(176, 187, 18, 3, SHADE, 'opacity=".3"') +
				path('M161 186Q162 168 176 160Q190 168 191 186z', '#b8862f') +
				flames(176, 186, 1.3),
			176
		);
		p.smoke('stack-smoke', smoke(177, 158, 1.9, 0.75), 176);
		p.scatter(
			'labourers',
			178,
			crowd(
				range(11).map((k) => [152 + (k % 6) * 10, 220 + (k > 5 ? 10 : 0)]),
				['#6a4a3a', '#4a4f58', '#6a6040'],
				1.05,
				false
			),
			near
		);
	}
	if (stage === 13)
		p.near(
			'leaving',
			230,
			cart(240, 225, '#a5815a') +
				person(268, 230, '#7a3f55', 1, undefined, { skirt: true }) +
				person(276, 230, '#3b3f52', 0.68) +
				person(283, 230, '#6a4a3a', 0.58),
			250
		);
}

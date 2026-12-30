/**
 * Boston's peninsula from the north bank, at Charlestown.
 *
 * `stage` is the stop's place in the story: 0 is 1485 and 18 is 1830.
 */
import { block, brickHouse, chimney, colonial, row, shell, stack, windows } from './buildings';
import { beast, canoe, cart, DARK_SKIN, INDIGENOUS_SKIN, person, ship, soldier } from './figures';
import { dryWall, grass, oak, stones, stump, tree } from './nature';
import { farHills, glints, Picture, smoke, type Placed } from './picture';
import {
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
	n,
	path,
	poly,
	range,
	rect,
	SHADE
} from './primitives';

/** A wetu: a frame of bent saplings under bark and mats, or only the frame. */
const wetu = (x: number, y: number, scale: number, empty: boolean): string =>
	at(
		x,
		y,
		scale,
		empty
			? line(
					'M-13 0Q-13-16 0-16T13 0M-7 0Q-7-16 0-16T7 0M0 0V-16M-12.4-6H12.4M-9.6-11.4H9.6',
					'#8a7254',
					1.1
				) + path('M4-14.6Q12-12 13 0H8Q9-9 4-14.6z', '#8f7a58', 'opacity=".7"')
			: cast({ x: -13, y: 0, w: 26, length: 8 }) +
					path('M-13 0Q-13-16.6 0-16.6T13 0z', '#b0956a') +
					path('M2-16.6Q13-15 13 0H6Q8-12 2-16.6z', '#6d5a42') +
					line(
						'M-12.6-4.4Q0-6.4 12.6-4.4M-11.4-8.6Q0-10.6 11.4-8.6M-8.6-12.6Q0-14.4 8.6-12.6',
						'#79644a',
						0.6
					) +
					line('M-6.6-1V-14M-1-7V-16M5.6-1V-14.6', '#79644a', 0.5) +
					path('M-3 0v-5q3-4.6 6 0v5z', '#2f241b')
	);

const steepleShadow = (x: number, y: number, height: number): string =>
	cast({ x: x - 4.4, y, w: 8, side: 3, length: height * 0.35 });
const steeple = (x: number, y: number, height: number, tower = '#f1ebdd', brick = false): string => {
	const base = height * 0.55;
	return (
		block(x - 4.4, y, 8, base, 3, tower, brick ? 'brick' : 'stone') +
		windows([{ x: x - 2, y: y - base + 3, w: 3, h: 5 }], { round: true, sill: lit(tower, 0.4) }) +
		rect(x - 3.4, y - base - height * 0.12, 6, height * 0.12, '#f6f0e2') +
		rect(x + 0.8, y - base - height * 0.12, 1.8, height * 0.12, '#b9b2a2') +
		poly([x - 4, y - base - height * 0.1, x - 0.4, y - height, x + 3.4, y - base - height * 0.1], '#8a969c') +
		poly(
			[x - 0.4, y - height, x + 3.4, y - base - height * 0.1, x + 0.4, y - base - height * 0.1],
			'#59646b'
		) +
		line(`M${n(x - 0.4)} ${n(y - height)}v-4`, '#c79a2e', 0.6)
	);
};

const HILLS = {
	whole:
		'M0 184V150Q16 133 38 135T68 156Q80 131 97 131T128 157Q154 162 172 150Q194 118 214 113 230 111 242 106 256 88 272 88T303 106Q318 107 332 115 354 132 374 158L400 164V184z',
	cut: 'M0 184V150Q16 132 38 134T66 158Q78 128 96 128T124 158Q160 160 176 154Q204 124 230 122 250 104 272 98T306 116Q340 126 372 160L400 166V184z',
	lower:
		'M0 184V152Q16 140 38 142T66 160Q78 138 96 138T124 160Q170 160 200 148 250 122 276 118T330 138Q350 148 372 162L400 166V184z',
	levelled:
		'M0 184V158Q30 152 66 162 80 150 96 150T124 162Q170 162 210 152 250 136 276 134T330 148Q350 156 372 164L400 166V184z'
};
const hillAt = (stage: number): keyof typeof HILLS =>
	stage < 15 ? 'whole' : stage === 15 ? 'cut' : stage < 18 ? 'lower' : 'levelled';

const FOREST = [
	[20, 142],
	[34, 138],
	[48, 142],
	[88, 133],
	[104, 134],
	[206, 126],
	[222, 119],
	[240, 113],
	[262, 94],
	[280, 93],
	[298, 109],
	[320, 116],
	[338, 127],
	[356, 148],
	[250, 114],
	[230, 130],
	[284, 114],
	[306, 128]
];
const REGROWN = [
	[150, 160],
	[190, 160],
	[166, 167]
];
function treesAt(stage: number): number[][] {
	if (stage < 2) return FOREST;
	if (stage === 2) return [...FOREST, ...REGROWN];
	if (stage === 3) return [1, 6, 10, 12, 13].map((k) => FOREST[k]);
	if (stage === 4) return [2, 3, 4, 6, 7, 8, 9, 10, 12].map((k) => FOREST[k]);
	if (stage < 14)
		return [
			[340, 152],
			[358, 161]
		];
	return stage > 14
		? [
				[330, 166],
				[344, 168],
				[358, 169]
			]
		: [];
}

/** Where houses stand, and the order they go up in, outwards from the meeting house. */
const PLOTS = range(33).map((k) => [132 + Math.floor(k / 3) * 17 + (k % 3) * 5, 161 + (k % 3) * 9]);
const BUILD_ORDER = [
	4, 7, 10, 13, 16, 1, 19, 5, 8, 11, 14, 17, 2, 20, 22, 23, 25, 26, 28, 29, 0, 3, 6, 9, 12, 15, 18, 21, 24,
	27, 30, 31, 32
];
const HOUSES = [0, 0, 0, 7, 12, 16, 19, 21, 24, 28, 31, 33, 33, 33, 26, 33, 33, 33, 33];
/** The share of houses built in brick. */
const brickShare = (stage: number): number =>
	stage < 9 ? 0 : stage < 13 ? 0.3 : stage < 15 ? 0.4 : stage < 16 ? 0.7 : 1;

const townHouse = (brick: boolean): string => {
	const wall = brick ? '#b0533d' : '#a58f6e';
	return (
		shell({
			x: 169,
			y: 167,
			w: 18,
			h: 15,
			roof: 8,
			side: 5,
			wall,
			tiles: '#666a72',
			texture: brick ? 'brick' : undefined,
			covering: 'slate'
		}) +
		windows(row(171, 4.2, 4, 154.6, 2.4, 3.8), { bars: '#efe6d3', sill: '#e3d8c2' }) +
		path(
			range(3)
				.map((k) => `M${171.4 + k * 5.2} 167v-4q2-2.6 4 0v4z`)
				.join(''),
			'#2f2a2c'
		) +
		block(177, 145, 4.6, 6, 2, '#f1ebdd') +
		poly([176.4, 139, 179.6, 133, 183.4, 139], '#8a969c')
	);
};
const faneuilHall = (): string =>
	shell({
		x: 192,
		y: 181,
		w: 21,
		h: 16,
		roof: 6,
		side: 6,
		wall: '#b0533d',
		tiles: '#666a72',
		texture: 'brick',
		covering: 'slate'
	}) +
	windows([...row(194, 5, 4, 166.6, 2.8, 4), ...row(194, 5, 4, 174, 2.8, 7)], {
		round: true,
		bars: '#efe6d3',
		sill: '#e3d8c2'
	}) +
	block(200, 160, 5, 5, 2, '#f1ebdd') +
	path('M199.6 155.4q3.4-6 7 0z', '#8a969c');
const quincyMarket = (): string =>
	shell({
		x: 196,
		y: 183,
		w: 42,
		h: 12,
		roof: 5,
		side: 6,
		wall: '#d3d0c6',
		tiles: '#7d848b',
		covering: 'slate'
	}) +
	windows(row(203, 5, 7, 173.6, 2.4, 6), { sill: '#efece2' }) +
	path(
		range(4)
			.map((k) => box(196.8 + k * 1.7, 171, 0.8, 12))
			.join(''),
		'#fbf8ef'
	) +
	path('M212 166Q219 156 226 166z', '#9aa6ab') +
	path('M219 161Q225 161 226 166H220z', '#69757b');
const stateHouse = (ground: number): string =>
	shell({
		x: 255,
		y: ground,
		w: 32,
		h: 16,
		roof: 4,
		side: 7,
		wall: '#b0533d',
		tiles: '#7a7f86',
		texture: 'brick',
		covering: 'slate'
	}) +
	windows([...row(257, 3.4, 2, ground - 12, 2, 4), ...row(279, 3.4, 2, ground - 12, 2, 4)], {
		sill: '#efe6d3'
	}) +
	rect(263, ground - 15, 15, 9, '#f6f0e2') +
	path(
		range(5)
			.map((k) => box(264 + k * 3, ground - 15, 1.2, 9))
			.join(''),
		'#fffdf4'
	) +
	path(
		range(5)
			.map((k) => box(265.1 + k * 3, ground - 15, 0.8, 9))
			.join(''),
		'#a89f8b'
	) +
	path(
		range(4)
			.map((k) => `M${264.2 + k * 3.6} ${ground}v-4q1.3-1.8 2.6 0v4z`)
			.join(''),
		'#33262a'
	) +
	poly([262, ground - 15, 270.6, ground - 20, 279, ground - 15], '#f6f0e2') +
	path(`M263.6 ${ground - 19}Q271 ${ground - 35} 278.6 ${ground - 19}z`, '#a3adb2') +
	path(`M271 ${ground - 29.6}Q277 ${ground - 27} 278.6 ${ground - 19}H273z`, '#6d787e') +
	line(`M271 ${ground - 29}v-6`, '#c79a2e', 1);

const windmillOnTheHill = (): string =>
	cast({ x: 84, y: 131, w: 7, side: 3, length: 2 }) +
	block(84, 131, 7, 14, 3, '#a8906c') +
	poly([83, 117, 88, 112, 95, 116.4], '#6b584a') +
	line('M79 107L97 127M97 107L79 127', '#5b452f', 1) +
	path(
		'M79 107l3-1 5 6-2 2zM97 107l1 3-7 6-2-2zM97 127l-3 1-5-6 2-2zM79 127l-1-3 7-6 2 2z',
		'#efe5cd',
		'opacity=".9"'
	);

const beacon = (): string =>
	line('M272 88V62', '#5b452f', 1.6) +
	line([68, 72, 76, 80, 84].map((y) => `M269.4 ${y}h5.2`).join(''), '#5b452f', 0.8) +
	path('M266.5 57h11l-2 6.4h-7z', '#33383d') +
	path('M266.5 57h3l1 6.4h-2z', '#7d858c');

const shipyard = (): string =>
	ellipse(68, 192, 18, 1.6, SHADE, 'opacity=".25"') +
	path('M50 181Q66 188 84 180L79 190H56z', '#a87e52') +
	path('M52 185Q66 191 82 184.6L79 190H56z', '#6d4d30') +
	line([56, 61, 66, 71, 76, 80].map((x) => `M${x} 187V174`).join(''), '#8a6440', 1) +
	line('M54 178L82 177M58 192V184M78 192V184', '#6b4e34', 0.8) +
	rect(86, 184, 12, 3, '#c79a62') +
	rect(88, 181.6, 9, 2.4, '#b48a5a');

const fort = (): string =>
	cast({ x: 24, y: 141, w: 24, side: 6, length: 2 }) +
	block(24, 141, 24, 9, 6, '#9c958a') +
	path(
		range(5)
			.map((k) => box(25 + k * 5, 129.6, 2.8, 2.8))
			.join(''),
		'#b9b2a6'
	) +
	path(
		range(4)
			.map((k) => box(27 + k * 5.4, 135, 2, 1.6))
			.join(''),
		'#1b1f24'
	) +
	line('M36 131V112', '#2f241c', 1) +
	path('M36 112q3-1 5 0t5 0v5.4q-3 1-5 0t-5 0z', '#b3202c');

export function boston(stage: number): Picture {
	const p = new Picture();
	const settled = stage >= 3;
	const besieged = stage === 14;
	const hills = hillAt(stage);
	const green = stage === 2 ? '#8fa05f' : stage < 4 ? '#86a868' : stage > 15 ? '#a3a184' : '#a3b574';

	p.sky();
	p.base(
		'mainland',
		farHills('M0 112Q60 88 170 100T400 92V184H0z', 'M0 128Q90 108 200 120T400 112V184H0z', '#a2b8b4')
	);
	p.base(
		'peninsula',
		path(HILLS[hills], green) +
			path(HILLS[hills], material('ground')) +
			`<clipPath id="same-spot-peninsula-${hills}"><path d="${HILLS[hills]}"/></clipPath><g clip-path="url(#same-spot-peninsula-${hills})">${
				stage < 15
					? path(
							'M280 89Q292 90 303 106 318 107 332 115 354 132 374 158L400 164V184H346Q340 150 318 130T280 89zM104 132Q122 138 128 157Q132 170 131 184Q127 152 104 132zM46 136Q62 140 68 156Q71 170 71 184Q66 154 46 136z',
							dark(green, 0.4),
							'opacity=".22"'
						)
					: path(
							'M272 100Q306 116 340 138L372 162 400 166V184H320Q300 140 272 100z',
							dark(green, 0.4),
							'opacity=".25"'
						)
			}</g>`
	);
	p.scatter(
		'trees',
		200,
		treesAt(stage).map(([x, y]) => [y, tree(x, y, 0.82, 0.08, '#557f43')]),
		{ planted: true }
	);
	if (stage >= 5 && stage < 9)
		p.base(
			'stumps',
			[1, 3, 5, 6, 7, 10, 11, 12]
				.map((k) => FOREST[k])
				.map(([x, y]) => at(x, y + 1, 0.22, stump(0, 0)))
				.join('')
		);

	if (stage < 2) {
		const mounds = (row: number, y: number, size: number, dx = 0): string =>
			range(7)
				.map((k) => disc(153 + dx + k * 9 + row * 1.6, y + row * 7, size))
				.join('');
		p.land('fields', 156, path('M150 158L212 156 222 180H148z', '#9c7a50', 'opacity=".55"'), 176);
		p.scatter(
			'corn',
			176,
			range(3).map((row) => [
				164 + row * 7,
				path(mounds(row, 162, 3), '#4f7f38') +
					path(mounds(row, 161, 1.8, -1), '#8fb85a') +
					line(
						range(7)
							.map((k) => `M${n(153 + k * 9 + row * 1.6)} ${162 + row * 7}v-9`)
							.join(''),
						'#79a045',
						1
					) +
					path(mounds(row, 153, 0.9), '#e6c95c')
			]),
			{ planted: true }
		);
	}
	if (stage < 3) {
		const empty = stage === 2;
		p.scatter(
			'homes',
			108,
			[
				[171, wetu(84, 171, 0.9, empty)],
				[169, wetu(110, 169, 1.05, empty)],
				[174, wetu(136, 174, 0.95, empty)]
			],
			{ planted: true }
		);
		if (empty)
			p.land(
				'fields-overgrown',
				166,
				path(
					range(14)
						.map((k) => disc(154 + k * 4.6, 168 + ((k * 5) % 9), 2.6))
						.join(''),
					'#7f8f4c'
				) + grass(150, 216, 168, 40, '#a39c5c', 10),
				176
			);
		else {
			p.smoke('hearths', [84, 110, 136].map((x, k) => smoke(x, 154 - (k % 2) * 2, 0.4, 0.4)).join(''), 108);
			p.scatter('neighbours', 130, [
				[178, person(148, 178, '#8a5a3c', 0.85, INDIGENOUS_SKIN, { skirt: true })],
				[180, person(166, 180, '#7a4a34', 0.85, INDIGENOUS_SKIN, { skirt: true })],
				[179, person(122, 179, '#8a5a3c', 0.85, INDIGENOUS_SKIN, { skirt: false })],
				[180, person(97, 180, '#7a4a34', 0.6, INDIGENOUS_SKIN, { skirt: false })]
			]);
		}
	}

	if (settled) {
		town(p, stage);
		common(p, stage);
	}

	/* Water, wharves and whatever is afloat. */
	p.land('shoreline', 182, path('M0 182Q100 179 200 181T400 181V186H0z', stage < 4 ? '#cdbd8e' : '#8b7a62'));
	p.water('harbour', path('M0 184.6Q100 183 200 184.4T400 184V262H0z', stage > 16 ? '#6f909a' : '#6a9fb4'));
	p.water('light', rect(0, 183, 400, 78, material('depth')) + glints(186, 246, 48));
	afloat(p, stage);
	charlestown(p, stage, besieged);
	return p;
}

function town(p: Picture, stage: number): void {
	const share = brickShare(stage);
	const burnt = stage === 12;
	if (stage >= 16)
		[
			[290, 148],
			[302, 148],
			[314, 149],
			[326, 152],
			[338, 156]
		].forEach(([x, y], k) => p.stand(`terrace-${k}`, x, y, brickHouse(x, y, 11.6, 19, 0, `terrace ${k}`)));
	if (stage >= 15) {
		const ground = [111, 125, 125, 138][stage - 15];
		p.stand('state-house', 271, ground, stateHouse(ground));
	}
	if (stage < 14) p.stand('beacon', 272, 88, beacon());
	if (stage === 3) p.stand('windmill', 98, 134, at(10, 3, 1, windmillOnTheHill()));
	if (stage >= 7 && stage < 15) p.stand('fort', 34, 144, at(-2, 3.4, 1, fort()));

	if (stage >= 6)
		[
			[64, 171],
			[78, 169],
			[94, 167],
			[108, 171],
			[86, 179],
			[102, 181]
		]
			.slice(0, stage < 9 ? 3 : 6)
			.forEach(([x, y], k) => {
				const brick = k % 2 === 1 && stage > 8;
				p.stand(`north-end-${k}${brick ? '-brick' : ''}`, x, y, colonial(x, y, 0.75, brick));
			});
	if (stage >= 10)
		p.stand(
			'old-north',
			104,
			162,
			cast({ x: 102.6, y: 163, w: 8, side: 3, length: 17.5 }, { x: 88, y: 162, w: 15, side: 4, length: 7 }) +
				shell({
					shadow: false,
					x: 88,
					y: 162,
					w: 15,
					h: 14,
					roof: 6,
					side: 4,
					wall: '#b0533d',
					tiles: '#666a72',
					texture: 'brick',
					covering: 'slate'
				}) +
				windows(row(90, 4.6, 3, 151, 2.6, 7), { round: true, sill: '#e3d8c2' }) +
				steeple(107, 163, 50, '#b0533d', true)
		);

	/* Rows of houses, with the public buildings standing among them. */
	const standing = BUILD_ORDER.slice(0, HOUSES[stage]);
	const cleared = (x: number, y: number): boolean =>
		(stage >= 12 && y > 172 && x > 188 && x < 222) ||
		(stage >= 17 && y > 172 && x > 188 && x < 246) ||
		(stage >= 5 && y > 158 && y < 174 && x > 168 && x < 190);
	for (const k of standing.sort((a, b) => a - b)) {
		const [x, y] = PLOTS[k];
		if (k >= 30 || cleared(x, y) || (burnt && x > 222 && x < 252)) continue;
		const brick = ((k * 7) % 10) / 10 < share;
		p.stand(
			`house-${k}${brick ? '-brick' : ''}`,
			x,
			y,
			colonial(x, y, 0.82, brick, ['#a8926f', '#94846c', '#b8a27e'][(k * 5) % 3])
		);
	}
	p.stand(
		stage >= 8 ? 'meeting-house-steepled' : 'meeting-house',
		151,
		167,
		shell({
			x: 142,
			y: 167,
			w: 16,
			h: 14,
			roof: 9,
			side: 5,
			wall: '#d6c9ab',
			tiles: '#6b584a',
			covering: 'slate'
		}) +
			windows(row(144, 4.8, 3, 156, 2.6, 4.6), { sill: '#efe6d3' }) +
			(stage >= 8
				? steeple(151, 150, 26)
				: block(149, 146, 4, 5, 2, '#d6c9ab') + poly([148, 141, 151, 137, 155.4, 141], '#6b584a'))
	);
	if (stage >= 11)
		p.scatter(
			'new-steeples',
			186,
			[
				[
					160,
					steepleShadow(192, 160, 40) +
						steepleShadow(218, 160, 34) +
						steeple(192, 160, 40) +
						steeple(218, 160, 34)
				],
				[158, steepleShadow(168, 158, 32) + steeple(168, 158, 32, '#b0533d', true)]
			],
			{ planted: true }
		);
	if (stage >= 5) p.stand(`town-house${stage >= 9 ? '-brick' : ''}`, 178, 168, townHouse(stage >= 9));
	if (stage >= 7)
		p.stand(
			'kings-chapel',
			242,
			172,
			cast({ x: 237.6, y: 172.8, w: 8, side: 3, length: 11 }, { x: 246, y: 172, w: 12, side: 4, length: 6 }) +
				shell({
					shadow: false,
					x: 246,
					y: 172,
					w: 12,
					h: 11,
					roof: 6,
					side: 4,
					wall: '#cfc6b2',
					tiles: '#6d7177',
					texture: 'stone',
					covering: 'slate'
				}) +
				steeple(242, 172.8, 34.8, '#cfc6b2')
		);
	if (burnt)
		p.land(
			'burnt-ground',
			160,
			path('M222 162Q240 157 256 163L258 180H220z', '#4a413c') +
				path(
					range(12)
						.map((k) => box(224 + ((k * 7) % 30), 164 + ((k * 5) % 13), 4, 1.4))
						.join(''),
					'#2a2422'
				) +
				chimney(227, 166, 9, '#7b4a3c', 3) +
				chimney(238, 172, 10, '#7b4a3c', 3) +
				chimney(248, 168, 8, '#7b4a3c', 3) +
				chimney(232, 179, 8, '#6d4236', 3),
			238
		);
	if (stage >= 12) p.stand('faneuil-hall', 203, 181, faneuilHall());
	if (stage >= 17) p.stand('quincy-market', 219, 184, quincyMarket());
	if (stage === 8)
		p.stand(
			'jail',
			208,
			181,
			cast({ x: 201, y: 180, w: 14, side: 5, length: 7 }) +
				block(201, 180, 14, 13, 5, '#8b8780') +
				windows(row(203.6, 5.4, 2, 170, 2.6, 4.6, '#14171c'), { bars: '#5b5f66' }) +
				rect(200.4, 166, 15.4, 1.6, '#a5a199')
		);
	if (stage === 11) {
		p.stand(
			'distillery',
			294,
			184,
			shell({
				x: 285,
				y: 183,
				w: 19,
				h: 15,
				roof: 8,
				side: 6,
				wall: '#ab5540',
				tiles: '#62666f',
				texture: 'brick',
				covering: 'slate'
			}) +
				windows(row(288, 7, 2, 171.6, 3.6, 5), { round: true, sill: '#e3d8c2' }) +
				stack(302, 166, 17) +
				path(
					range(4)
						.map((k) => disc(308 + k * 4, 181.6, 1.8))
						.join(''),
					'#8a5a3a'
				)
		);
		p.smoke('distillery-smoke', smoke(302, 148, 0.6, 0.55), 302);
	}
	if (stage >= 4 && stage < 8)
		p.smoke('hearths', [150, 184, 218].map((x) => smoke(x, 142, 0.35, 0.4)).join(''));
	else if (stage >= 8)
		p.smoke(
			'hearths',
			[98, 134, 168, 206, 250].map((x, k) => smoke(x, 142 - (k % 2) * 3, 0.42, 0.45)).join('')
		);

	/* Wharves. */
	/* The railway bank covers the fifth. */
	const count = stage < 4 ? 1 : stage < 8 ? 3 : stage < 18 ? 5 : 4;
	const planks = '#9a8261';
	p.near(
		'wharves',
		182,
		range(count)
			.map((k) => {
				const x = 144 + k * 36;
				return (
					poly([x, 182, x + 7, 182, x + 9, 197, x - 1, 197], planks) +
					rect(x - 1, 197, 10, 2, dark(planks, 0.45)) +
					line(`M${x} 199v3M${x + 8} 199v3`, '#4a3a2c', 1)
				);
			})
			.join('')
	);
	if (stage >= 4)
		p.near(
			'warehouses',
			183,
			range(stage < 8 ? 3 : 5)
				/* Faneuil Hall and then Quincy Market face the water between them. */
				.filter((k) => stage < 17 || k !== 2)
				.map((k) => {
					const x = k === 1 && stage >= 12 ? 178 : 154 + k * 36 - (k > 2 ? 4 : 0);
					return colonial(x, 183, 0.86, stage >= 13 && k % 2 === 0, '#8f7d62');
				})
				.join('')
		);
	if (stage >= 9)
		p.near(
			'long-wharf',
			183,
			poly([222, 182, 231, 182, 235, 221, 220, 221], planks) +
				line(
					range(6)
						.map((k) => `M${n(221.6 - k * 0.3)} ${187 + k * 5.6}H${n(231.4 + k * 0.5)}`)
						.join(''),
					dark(planks, 0.3),
					0.4
				) +
				rect(220, 221, 15, 2.2, dark(planks, 0.45)) +
				line('M221 223v3.4M227.5 223v3.4M234 223v3.4', '#4a3a2c', 1.4) +
				path(
					range(4)
						.map((k) => disc(230.6 + (k % 2) * 1.8, 202 + k * 4.6, 1.2))
						.join(''),
					'#8a5a3a'
				)
		);
	if (stage >= 9)
		p.scatter(
			'long-wharf-sheds',
			227,
			range(stage === 9 ? 3 : 5).map((k) => [
				190 + k * 6.6,
				shell({
					x: 221 - k * 0.3,
					y: 190 + k * 6.6,
					w: 5.4 + k * 0.2,
					h: 5,
					roof: 2.4,
					side: 2,
					wall: '#a9593f',
					tiles: '#5d6169'
				})
			]),
			{ near: true }
		);
	if (stage === 4 || stage === 8 || stage === 11) {
		/* By 1727 Griffin's wharf has the first yard's place. */
		const along = stage === 11 ? 38 : 0;
		p.near('shipyard', 192, at(along, 0, 1, shipyard()), 68 + along, 194);
	}
	if (stage >= 9 && stage < 15)
		p.near(
			'griffins-wharf',
			180,
			poly([50, 180, 64, 180, 66, 194, 48, 194], planks) +
				rect(48, 194, 18, 2, dark(planks, 0.45)) +
				line('M49 196v3M57 196v3M65 196v3', '#4a3a2c', 1.2),
			57
		);
}

function common(p: Picture, stage: number): void {
	p.land(
		'common',
		157,
		path('M298 179Q300 157 332 157T404 171V183Q340 183 298 179z', stage === 14 ? '#94a565' : '#92bb68') +
			path('M298 179Q300 157 332 157T404 171V183Q340 183 298 179z', material('ground')) +
			(stage >= 15 ? line('M302 176Q340 160 402 175', '#d9caa0', 1.2) : ''),
		340
	);
	if (stage < 12 && stage !== 6)
		p.scatter('cows', 336, [
			[172, beast(328, 172, '#8a4b32', 0.7)],
			[177, beast(346, 177, '#5b4030', 0.7)],
			...(stage > 3 ? [[171, beast(366, 171, '#d8cbb0', 0.6)] satisfies Placed] : [])
		]);
	if (stage === 6)
		p.scatter('refugees', 335, [
			...range(3).map((k): Placed => [
				176,
				poly([320 + k * 17, 176, 327 + k * 17, 164, 334 + k * 17, 176], '#dccfb4') +
					poly([327 + k * 17, 164, 334 + k * 17, 176, 338 + k * 17, 174], '#8f8570') +
					poly([325 + k * 17, 176, 327 + k * 17, 169, 329 + k * 17, 176], '#4a4034')
			]),
			...range(8).map((k): Placed => {
				const y = 181 - (k % 2) * 1.4;
				return [y, person(320 + k * 7, y, ['#5a5133', '#7a3f55', '#6a4a3a'][k % 3], 0.78)];
			})
		]);
	if (stage === 12)
		p.scatter('whitefield', 336, [
			[
				160,
				person(349, 155, '#23242b', 0.8, undefined, { skirt: false, hat: 'none' }) +
					rect(344, 155, 10, 5, '#8a5a3a')
			],
			/* About one Bostonian in ten is Black by now. */
			...range(26).map((k): Placed => {
				const y = 167 + Math.floor(k / 9) * 5.4;
				return [
					y,
					person(
						319 + (k % 9) * 7.2 + (k > 8 ? 3 : 0),
						y,
						['#3b3f52', '#6a4a3a', '#7a3f55'][k % 3],
						0.68,
						k % 10 === 4 ? DARK_SKIN : undefined
					)
				];
			})
		]);
	if (stage === 13)
		p.scatter('camp', 340, [
			...range(7).map((k): Placed => {
				const x = 318 + k * 10;
				const y = 174 + (k % 2) * 4;
				return [
					y,
					poly([x, y, x + 5.6, y - 11, x + 11, y], '#f6f1e2') +
						poly([x + 5.6, y - 11, x + 11, y, x + 14, y - 1.4], '#a8a292') +
						poly([x + 4.4, y, x + 5.6, y - 5, x + 7, y], '#4a4438')
				];
			}),
			...range(6).map((k): Placed => [182, soldier(322 + k * 11, 182, '#b3202c', 0.6, true)])
		]);
	if (stage === 14)
		p.land(
			'trenches',
			167,
			line('M315 172l12-6 11 6 12-6 11 6 12-6 12 6 12-4', '#7a5f40', 5) +
				line('M315 174.4l12-6 11 6 12-6 11 6 12-6 12 6 12-4', '#3f3122', 1.8) +
				line('M315 169.6l12-6 11 6 12-6 11 6 12-6 12 6 12-4', '#b39668', 1),
			340
		);
	if (stage === 15) {
		p.land('levelling', 124, path('M196 142Q212 128 236 124L240 134Q220 140 204 152z', '#b79a6b'), 220);
		p.scatter(
			'levelling-carts',
			220,
			range(3).map((k) => [139 - k * 5, at(214 + k * 15, 139 - k * 5, 0.5, cart(0, 0, '#b79a6b'))])
		);
	}
	if (stage === 16)
		p.land('levelling', 126, path('M214 144Q236 132 262 126L266 134Q240 140 222 152z', '#b79a6b'), 240);
	if (stage === 7)
		p.near(
			'guard',
			184.5,
			range(6)
				.map((k) => soldier(197 + k * 7, 184.4, '#b3202c', 0.82, true))
				.join(''),
			205
		);
}

const steamboat = (x: number, y: number): string =>
	at(
		x,
		y,
		1,
		ellipse(2, 5, 20, 1.3, SHADE, 'opacity=".25"') +
			path('M-20-2H20L16 5H-16z', '#f4efe2') +
			path('M-18 1H18.4L16 5H-16z', '#8c3a30') +
			rect(-11, -8, 22, 6, '#fbf8ef') +
			path(
				range(6)
					.map((k) => box(-9.6 + k * 3.5, -6.4, 2, 2.6))
					.join(''),
				'#46566a'
			) +
			rect(-0.6, -19, 3.4, 11, '#23272f') +
			rect(-0.6, -19, 1, 11, '#7d858c') +
			circle(-1, 0, 5.4, '#c79a2e') +
			line('M-6 0H4M-1-5V5M-4.6-3.6L2.6 3.6M2.6-3.6L-4.6 3.6', '#7a5a20', 0.6)
	);

function afloat(p: Picture, stage: number): void {
	if (stage < 2) {
		p.scatter(
			'canoes',
			100,
			[
				[206, canoe(96, 206, 1.1)],
				[218, canoe(204, 218, 1.05)]
			],
			{ near: true }
		);
		p.near(
			'fish-trap',
			197,
			line(
				range(12)
					.map((k) => `M${302 + k * 4} ${n(186 + Math.abs(k - 6) * 1.7)}v11`)
					.join(''),
				'#6b5138',
				1.2
			) + line(`M302 200Q314 194 326 190Q338 194 348 199`, '#8a6f4c', 0.8),
			325
		);
	}
	if (stage === 1) p.near('ship', 200, ship(262, 200, 0.75), 262);
	if (stage === 2) p.near('canoes-207', 207, canoe(96, 207, 1), 100);
	if (stage === 2) p.near('ship', 194, ship(296, 194, 0.5), 296);
	const fleets: Record<number, number[][]> = {
		3: [
			[330, 210, 0.85],
			[284, 201, 0.55]
		],
		4: [
			[262, 214, 0.95],
			[334, 207, 0.72]
		],
		5: [[302, 211, 0.85]],
		6: [[272, 217, 0.95]],
		7: [[320, 211, 0.95]],
		8: [
			[324, 211, 1],
			[276, 217, 0.72],
			[368, 199, 0.55]
		],
		9: [
			[324, 211, 1],
			[276, 217, 0.72],
			[368, 199, 0.55]
		],
		10: [[274, 220, 0.72]],
		11: [
			[352, 209, 0.85],
			[286, 217, 0.92]
		],
		12: [[320, 214, 0.95]],
		15: [
			[332, 214, 1.05],
			[282, 220, 0.8]
		],
		17: [
			[320, 216, 0.95],
			[364, 204, 0.6]
		]
	};
	const afloatAt = (id: string, ships: number[][], how: { armed?: boolean; laidUp?: boolean } = {}): void =>
		p.scatter(
			id,
			320,
			ships.map(([x, y, scale]) => [y, ship(x, y, scale, how.armed, how.laidUp)]),
			{ near: true }
		);
	afloatAt('ships', fleets[stage] ?? []);
	if (stage === 10)
		p.near(
			'seahorse',
			212,
			ship(326, 212, 1.15, true) +
				line('M315.6 177V166', '#3a2c20', 1) +
				path('M315.6 166q4-1.6 7.4 0t7.4 0v6q-4 1.6-7.4 0t-7.4 0z', '#e8b92e'),
			326
		);
	if (stage === 13 || stage === 14)
		afloatAt(
			'fleet',
			[
				[376, 206, 0.62],
				[332, 220, 0.92],
				[280, 224, 0.9]
			],
			{ armed: true }
		);
	if (stage === 16)
		afloatAt(
			'ships',
			[
				[290, 217, 0.8],
				[322, 213, 0.8],
				[354, 209, 0.8]
			],
			{ laidUp: true }
		);
	if (stage === 5)
		p.near(
			'trading-canoe',
			208,
			canoe(96, 208, 1.05) + path(disc(92, 205, 2) + disc(96, 204.6, 2.2), '#b98a4c'),
			96
		);
	if (stage === 6)
		p.scatter(
			'boats-to-deer-island',
			100,
			[
				[108, 212],
				[80, 222]
			].map(([x, y]) => [
				y,
				ellipse(x, y + 4, 17, 1.4, SHADE, 'opacity=".25"') +
					range(5)
						.map((k) =>
							person(x - 10 + k * 5, y + 1, ['#6a4a3a', '#5a5133', '#7a5a4a'][k % 3], 0.78, INDIGENOUS_SKIN)
						)
						.join('') +
					soldier(x + 16, y + 1, '#59606b', 0.8, true) +
					path(
						`M${x - 17} ${y - 3}Q${x} ${y + 2} ${x + 20} ${y - 3}L${x + 15} ${y + 4}H${x - 13}z`,
						'#6b4a34'
					) +
					line(`M${x - 17} ${y - 3}Q${x} ${y + 2} ${x + 20} ${y - 3}`, '#b98a58', 0.8)
			]),
			{ near: true }
		);
	if (stage >= 17)
		p.near('mill-dam', 181, rect(344, 181, 56, 4.4, '#a39c90') + rect(344, 181, 56, 1, '#cfc8ba'), 372);
	if (stage === 18) {
		p.near('railway-bank', 184, path('M262 184H400V194Q330 201 262 184z', '#a79c84'), 345);
		p.near(
			'railway',
			191,
			rect(316, 188, 84, 3, '#8a7252') +
				rect(316, 188, 84, 0.8, '#c2a57c') +
				line([320, 336, 352, 368, 384, 398].map((x) => `M${x} 191v8`).join(''), '#5b4a3c', 1.8) +
				rect(334, 179, 12, 6.4, '#2f5a45') +
				rect(334, 179, 12, 1.4, '#7fa588') +
				path(box(335.4, 171, 2.2, 8) + box(334.8, 170, 3.4, 1.4), '#22242b') +
				path(
					range(3)
						.map((k) => box(349 + k * 14, 179, 12, 6.4))
						.join(''),
					'#c39a3c'
				) +
				path(
					range(9)
						.map((k) => box(350.4 + k * 3.5 + Math.floor(k / 3) * 3.5, 180.6, 2.2, 2.4))
						.join(''),
					'#3a3f4c'
				) +
				path([336.6, 343, 352, 358, 366, 372, 380, 386].map((x) => disc(x, 186.4, 1.8)).join(''), '#22242b'),
			345
		);
		p.near('steamboats', 216, steamboat(254, 216) + at(296, 228, 0.8, steamboat(0, 0)), 260);
		p.near(
			'steam',
			229,
			smoke(256, 196, 0.8, 0.55) + smoke(298, 212, 0.65, 0.5) + smoke(337, 169, 0.6, 0.55),
			290
		);
		p.stand('mill-stack', 134, 160, stack(134, 160, 30));
		p.smoke('mill-smoke', smoke(134, 129, 0.8, 0.55), 134);
	}
}

/** The bank the reader is standing on. */
function charlestown(p: Picture, stage: number, burned: boolean): void {
	const settled = stage >= 3;
	if (stage >= 15)
		p.near(
			'bridge',
			229,
			line(
				/* Posts under the side that shows. */
				[190, 199, 209, 220, 232].map((y) => `M${n(65.2 + (246 - y) * 0.24)} ${y}v${n(y / 24)}`).join(''),
				'#5b4a3c',
				2
			) +
				path('M48 246L73 183h8L66 246z', '#b79d78') +
				line(
					range(12)
						.map((k) => `M${n(50 + k * 2)} ${n(242 - k * 5)}h${n(15 - k * 0.6)}`)
						.join(''),
					'#8a7252',
					0.5
				) +
				line('M48 243L73 180M66 243L81 180', '#6b5644', 1.4) +
				person(60, 232, '#3b3f52', 0.85) +
				person(70, 210, '#7a3f55', 0.62, DARK_SKIN)
		);
	const bank = 'M0 230Q60 226 120 238T260 243T400 236V262H0z';
	const turf = stage < 3 ? '#7f9f58' : burned ? '#7a7058' : '#8aa562';
	p.near(
		'bank',
		230,
		path(bank, turf) +
			path(
				'M0 230Q60 226 120 238T260 243T400 236V239Q330 246 260 246T120 241T0 233z',
				stage < 4 ? '#d8c99a' : lit(turf, 0.3)
			) +
			(stage >= 15
				? stones(112, 241, 290, 4, 4.4, '#9b9488', 11)
				: grass(0, 400, 243, burned ? 50 : 120, dark(turf, 0.1), 12)) +
			(settled && stage < 15
				? path('M0 252Q60 242 130 247T400 246V250Q250 252 130 251T0 257z', '#bfa67a')
				: '')
	);
	if (stage < 5)
		p.near(
			'oak',
			247,
			oak('charlestown', 392, 247, stage < 3 ? 1.05 : 0.95, stage < 3 ? '#5f8140' : '#6a8a45'),
			390,
			249
		);
	else if (stage < 10) p.near('oak', 247, stump(384, 247, 0.9), 384);
	if (burned)
		p.near(
			'ruins',
			243,
			[14, 36, 60, 84, 106]
				.map((x, k) => {
					const y = 233 + k * 2.4;
					return (
						path(`M${x - 4} ${y}l2-6 3 3 5-5 4 6 5-2 2 5z`, '#3a302c') +
						chimney(x, y, 17, '#7a4638', 5) +
						line(`M${x + 7} ${y}l7-11M${x + 12} ${y}l-3-8`, '#2a2220', 1.6)
					);
				})
				.join('') + dryWall(180, 256, 60, '#9b9488'),
			60
		);
	else if (settled)
		p.near(
			`homes${stage > 14 ? '-brick' : ''}`,
			247,
			colonial(18, 244, 1.05, stage > 14) + colonial(42, 247, 0.95, stage > 14),
			30,
			250
		);
	if (stage >= 4 && !burned)
		p.near(
			'landing',
			236,
			poly([262, 236, 292, 236, 300, 252, 258, 252], '#a58a66') +
				line('M261 240H294M260 244H296M259 248H298', '#79634a', 0.5) +
				path(disc(306, 247, 3) + disc(312, 249, 3), '#8a5a3a') +
				path(disc(305, 246, 1.6) + disc(311, 248, 1.6), '#c79a62') +
				(stage >= 9 ? rect(316, 243, 9, 6, '#c2a57c') + rect(322, 243, 3, 6, '#8a7252') : ''),
			280,
			252
		);
	if (stage >= 15)
		p.near(
			'bollards',
			251,
			[150, 190, 344, 378]
				.map(
					(x) =>
						ellipse(x + 3, 251, 5, 1, SHADE, 'opacity=".3"') +
						rect(x - 2, 243, 4.4, 8, '#3a3f47') +
						rect(x - 2, 243, 1.2, 8, '#8a929c') +
						ellipse(x + 0.2, 243, 3, 1, '#59606b')
				)
				.join(''),
			200
		);
}

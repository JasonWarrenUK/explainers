/**
 * Manchester across the Irwell, from the Salford bank.
 *
 * `stage` counts from the Restoration: 0 is 1660, -11 is 1485 and 13 is 1834.
 */
import {
	battlements,
	block,
	brickHouse,
	chimney,
	mill,
	pinnacles,
	row,
	shell,
	stack,
	timberHouse,
	windows,
	type MillPlan
} from './buildings';
import { beast, cart, flag, person, rider, soldier, wheel } from './figures';
import { dryWall, field, grass, hedge, oak, sheep, stones, stump, tree } from './nature';
import { farHills, glints, Picture, smoke, type Placed } from './picture';
import {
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
	path,
	poly,
	range,
	rect,
	rise,
	SHADE
} from './primitives';

const GROUND = 'M0 118Q80 108 160 113T300 107T400 112V192H0z';

const openFields = (): string =>
	path(GROUND, '#a3bb70') +
	field([0, 119, 60, 112, 72, 126, 0, 134], '#b9c275') +
	field([60, 112, 120, 111, 140, 124, 72, 126], '#dcc06a', 9) +
	field([170, 113, 226, 110, 250, 124, 182, 128], '#e3c974', 10) +
	field([226, 110, 286, 107.6, 322, 121, 250, 124], '#9fb765') +
	field([286, 107.6, 340, 108, 388, 121, 322, 121], '#d3bd6c', 8) +
	field([340, 108, 400, 112, 400, 122, 388, 121], '#aabf72') +
	field([0, 134, 72, 126, 84, 146, 0, 152], '#a8bd6a') +
	field([182, 128, 250, 124, 282, 146, 196, 152], '#a9bf6d') +
	field([250, 124, 322, 121, 372, 144, 282, 146], '#d9c272', 11) +
	field([322, 121, 400, 122, 400, 143, 372, 144], '#9db562') +
	hedge([60, 112, 72, 126, 84, 146], 1.1, 0.3) +
	hedge([0, 134, 72, 126, 140, 124], 1.1, 0.3) +
	hedge([170, 113, 182, 128, 196, 152], 1.2, 0.28) +
	hedge([182, 128, 250, 124, 322, 121, 400, 122], 1.2, 0.3) +
	hedge([250, 124, 282, 146], 1.4, 0.2) +
	hedge([322, 121, 372, 144], 1.4, 0.2);
/* Left, foot and size. */
const OPEN_TREES = [
	[20, 116, 0.5],
	[47, 113, 0.45],
	[146, 112, 0.5],
	[203, 111, 0.4],
	[262, 108, 0.45],
	[312, 107, 0.5],
	[366, 109, 0.5],
	[386, 122, 0.8],
	[330, 124, 0.7],
	[238, 126, 0.75],
	[160, 130, 0.8],
	[64, 130, 0.8],
	[18, 137, 0.9]
];

const lastFields = (): string =>
	path(GROUND, '#a5a877') +
	field([0, 119, 60, 112, 72, 126, 0, 134], '#b3b277') +
	field([286, 107.6, 340, 108, 388, 121, 322, 121], '#c4b276', 7) +
	field([340, 108, 400, 112, 400, 143, 372, 144], '#a3aa70') +
	hedge([0, 134, 72, 126], 1.1, 0.4) +
	hedge([322, 121, 372, 144], 1.4, 0.35);
const LAST_TREES = [
	[20, 116, 0.5],
	[366, 109, 0.5],
	[386, 122, 0.8],
	[18, 137, 0.9]
];

/** The Collegiate Church. `soot` runs from 0 to 1. */
function church(soot: number, clock: boolean): string {
	const stone = dark(mix('#d2ab84', '#54483f', soot), soot * 0.08);
	const glass = '#2f3a50';
	const buttress = (x: number): string => box(x, 161, 1.6, 17);
	return (
		cast({ x: 82, y: 179.7, w: 22, side: 6, length: 28 }, { x: 104, y: 178, w: 64, side: 8, length: 24 }) +
		block(106, 164, 58, 21, 8, stone) +
		windows(row(109, 7.9, 7, 146, 4.6, 8, glass), { round: true, bars: stone }) +
		battlements(106, 58, 143, 13, stone) +
		pinnacles(
			[106, 122, 137, 152, 164].map((x) => [x, 141, 6]),
			stone
		) +
		poly([104, 162, 166, 162, 164, 156, 106, 156], mix('#7b8490', '#3c3f47', soot)) +
		block(104, 178, 64, 16, 8, stone) +
		battlements(104, 64, 162, 14, stone) +
		windows(row(108.6, 10, 6, 165, 5.6, 9.5, glass), { round: true, bars: stone, sill: lit(stone, 0.3) }) +
		path(
			range(7)
				.map((k) => buttress(105.2 + k * 10))
				.join(''),
			lit(stone, 0.16)
		) +
		path(
			range(7)
				.map((k) => box(106.8 + k * 10, 163, 0.7, 15))
				.join(''),
			dark(stone, 0.4)
		) +
		pinnacles([[168, 160, 6]], stone) +
		block(82, 179.7, 22, 58.7, 6, stone) +
		path(box(80.6, 150, 3, 29.7) + box(80.9, 121, 2.4, 29), lit(stone, 0.18)) +
		rect(102, 121, 2.4, 58.7, dark(stone, 0.18)) +
		path(box(82, 139, 22, 0.9) + box(82, 158, 22, 0.9), lit(stone, 0.3)) +
		windows(row(88, 6, 2, 125, 4.4, 10.5, '#262b38'), { round: true }) +
		line('M88 129h4.4M88 131.6h4.4M94 129h4.4M94 131.6h4.4', stone, 0.5) +
		windows([{ x: 88.6, y: 142.4, w: 9, h: 13, glass }], { round: true, sill: lit(stone, 0.3) }) +
		line('M91.6 143V155.4M94.6 143V155.4M88.6 149H97.6', stone, 0.5) +
		(clock
			? circle(93, 163.6, 2.6, '#e9ddbd') + line('M93 163.6V162M93 163.6L91.4 163.6', '#2b2320', 0.4)
			: '') +
		path('M89.6 179.7V172Q93 168.4 96.4 172V179.7z', '#4a3323') +
		battlements(82, 22, 121, 6, stone) +
		pinnacles(
			[
				[82, 119, 9],
				[104, 119, 9],
				[93, 119, 7],
				[110, 118, 8]
			],
			stone
		) +
		(soot > 0.2
			? path(
					'M82 121H104V132q-4 5-8 1t-9 4t-5-3zM104 162H168V167q-8 3-15 0t-18 2t-20-1t-11 1z',
					'#151316',
					`opacity="${n(soot * 0.4)}"`
				)
			: '')
	);
}

const scaffold = (): string => {
	const pole = '#a57a48';
	const poles = [79, 86, 93, 100, 107].map((x) => `M${x} 178V${x % 2 ? 112 : 110}`).join('');
	return (
		line(poles, pole, 0.9) +
		path([166, 153, 141, 129, 118].map((y) => box(77, y + 0.8, 33, 0.7)).join(''), dark(pole, 0.4)) +
		path([166, 153, 141, 129, 118].map((y) => box(77, y, 33, 1)).join(''), lit(pole, 0.2)) +
		line('M79 166L93 153M93 153L79 141M93 141L107 129M107 129L93 118', pole, 0.6) +
		person(88, 129, '#8a4b3a', 0.55, undefined, { skirt: false }) +
		person(101, 141, '#4f6a7a', 0.55, undefined, { skirt: false }) +
		rect(94, 139, 3, 2, '#d8c6a6')
	);
};

/** The priests' college beside the church, later Chetham's. */
const college = (soot: number): string => {
	const stone = dark(mix('#c69f7e', '#54483f', soot), soot * 0.08);
	return (
		shell({
			x: 52,
			y: 172,
			w: 26,
			h: 17,
			roof: 7,
			side: 5,
			wall: stone,
			tiles: mix('#8a6a58', '#46403f', soot),
			texture: 'stone',
			covering: 'slate'
		}) +
		windows(row(55, 6.2, 4, 159, 3.2, 6), { round: true, sill: lit(stone, 0.3) }) +
		chimney(60, 151, 6, stone)
	);
};
const school = (): string =>
	shell({
		x: 140,
		y: 184,
		w: 17,
		h: 13,
		roof: 7,
		wall: '#cfae8c',
		tiles: '#7a6354',
		texture: 'stone',
		covering: 'slate'
	}) +
	windows([...row(142, 9.6, 2, 174, 3.4, 5)], { round: true, bars: '#cfae8c' }) +
	rect(146.6, 176.4, 3.8, 7.6, '#4a3323');

const tenterFrames = (): string =>
	[
		[350, 129],
		[372, 139]
	]
		.map(
			([x, y]) =>
				line(`M${x} ${y - 8}v11M${x + 12} ${y - 8}v11M${x + 24} ${y - 8}v11`, '#6b5138', 1.1) +
				path(`M${x} ${y - 7}q6 2 12 0 6 2 12 0v7q-6 2-12 0-6 2-12 0z`, '#f6f0df') +
				path(
					`M${x + 6} ${y - 6}q6 1.6 6-1v7q-3 1.4-6 .8zM${x + 19} ${y - 6}q5 1.6 5-1v7q-3 1.4-5 .8z`,
					'#c9c2b0',
					'opacity=".7"'
				)
		)
		.join('');

const plagueHuts = (places: number[][]): Placed[] =>
	places.map(([x, y]) => [
		y,
		cast({ x: x - 11, y, w: 22, side: 4, length: 6 }) +
			poly([x - 11, y, x, y - 13, x + 11, y], '#a58f62') +
			poly([x - 11, y, x, y - 13, x + 11, y], material('thatch')) +
			poly([x, y - 13, x + 11, y, x + 15, y - rise(4), x + 5, y - 14], '#665a42') +
			path(arch(x - 2.4, y - 6, 4.8, 6), '#2f261e')
	]);

/** St Ann's, with its cupola until that was taken down. */
const stAnns = (cupola: boolean, soot: number): string => {
	const stone = mix('#d29a7c', '#5a4a42', soot);
	return (
		cast({ x: 243, y: 165.4, w: 15, side: 5, length: 20 }, { x: 258, y: 164, w: 28, side: 8, length: 13 }) +
		block(258, 164, 28, 26, 8, stone) +
		windows(row(261, 8, 3, 142, 4.6, 11), { round: true, bars: '#efe4d2', sill: lit(stone, 0.4) }) +
		rect(257, 137, 30, 1.6, lit(stone, 0.4)) +
		block(243, 165.4, 15, 53.4, 5, stone) +
		windows([{ x: 248, y: 118, w: 5, h: 9 }], { round: true, sill: lit(stone, 0.4) }) +
		path(box(242, 111, 17.4, 2) + box(242.6, 132, 16, 1.2), lit(stone, 0.45)) +
		(cupola
			? path('M244 111Q250.5 94 257 111z', '#8a9a95') +
				path('M250.5 98Q255 102 257 111H252z', '#5e6e6e') +
				line('M250.5 100V90', '#5e6e6e', 0.9)
			: battlements(243, 15, 111, 4, stone))
	);
};
const infirmary = (): string =>
	shell({
		x: 318,
		y: 156,
		w: 40,
		h: 22,
		roof: 6,
		side: 8,
		wall: '#c9775a',
		tiles: '#626872',
		texture: 'brick',
		covering: 'slate'
	}) +
	poly([330, 134, 338, 128, 346, 134], '#e9ddc6') +
	windows([...row(321, 7.2, 5, 137, 3.4, 5.4), ...row(321, 7.2, 5, 146.4, 3.4, 5.4)], {
		bars: '#efe6d3',
		sill: '#e9ddc6'
	});
const exchange = (): string =>
	shell({ x: 221, y: 184, w: 22, h: 27, roof: 4, wall: '#e4d3b0', tiles: '#6b717b', covering: 'slate' }) +
	poly([219.6, 157, 232, 150, 244.4, 157], '#efe3c6') +
	poly([223, 156, 232, 151.4, 241, 156], '#c9b894') +
	path(
		range(3)
			.map((k) => arch(224.6 + k * 5.6, 170, 3.8, 14))
			.join(''),
		'#3b3a44'
	) +
	windows(row(225, 5.6, 3, 160, 3, 5), { bars: '#efe6d3' }) +
	path(
		range(4)
			.map((k) => box(221.8 + k * 6, 158, 1.8, 26))
			.join(''),
		'#fbf3df'
	) +
	path(
		range(4)
			.map((k) => box(223 + k * 6, 158, 0.6, 26))
			.join(''),
		'#b9a884'
	);

const barn = (open: boolean): string =>
	shell({
		x: 345,
		y: 184,
		w: 28,
		h: 17,
		roof: 11,
		side: 7,
		wall: '#8d6b48',
		tiles: '#b0905a',
		covering: 'thatch'
	}) +
	line(
		range(6)
			.map((k) => `M${349 + k * 4.4} 168V184`)
			.join(''),
		'#5f452e',
		0.5
	) +
	rect(353, 171, 10, 13, open ? '#211913' : '#5b4028') +
	(open
		? path('M353 171L349 173V185L353 184zM363 171L367 173V185L363 184z', '#7a5635')
		: line('M358 171V184M353 171L358 184M363 171L358 184', '#3a2a1c', 0.6));
const chapel = (wrecked: boolean): string =>
	shell({
		x: 345,
		y: 184,
		w: 28,
		h: 21,
		roof: wrecked ? 3 : 9,
		side: 7,
		wall: '#d8c9ac',
		tiles: wrecked ? '#3a322e' : '#75655c',
		covering: 'slate'
	}) +
	windows([...row(348, 16, 2, 168, 5, 9, wrecked ? '#17151a' : undefined)], {
		round: true,
		bars: wrecked ? undefined : '#efe6d3',
		sill: '#efe3c9'
	}) +
	rect(356.4, 173, 5, 11, wrecked ? '#17151a' : '#4a3323') +
	(wrecked
		? path('M347 168q2-8 6-6l1 6zM363 168q2-9 6-6l1 6z', '#1a1718', 'opacity=".6"') +
			line('M350 163L358 152M362 163L368 155M344 187L352 184M366 187L374 185', '#3a2a20', 1.4)
		: '');
const warehouse = (): string =>
	shell({
		x: 341,
		y: 184,
		w: 31,
		h: 35,
		roof: 9,
		side: 9,
		wall: '#95503b',
		tiles: '#565c67',
		texture: 'brick',
		covering: 'slate'
	}) +
	windows(
		range(3).flatMap((r) => [...row(344, 21, 2, 153 + r * 9.4, 4.4, 5.6)]),
		{ round: true, sill: '#c08a6c' }
	) +
	path(
		range(3)
			.map((r) => box(353.6, 152 + r * 9.6, 5.6, 7.4))
			.join(''),
		'#5b3f2a'
	) +
	line('M356.4 146V143H362M362 143V156', '#33261c', 0.7) +
	rect(360, 156, 4, 3.4, '#e8dcc0');
const sheds = (): string =>
	cast({ x: 280, y: 163, w: 58, side: 6, length: 10 }) +
	poly([338, 163, 344, 163 - rise(6), 344, 153, 338, 154], dark('#94503c', 0.45)) +
	range(4)
		.map(
			(k) =>
				poly([280 + k * 14, 154, 280 + k * 14, 144, 294 + k * 14, 154], '#8fa3ad') +
				poly([280 + k * 14, 144, 288 + k * 14, 143, 302 + k * 14, 153, 294 + k * 14, 154], '#5a6068')
		)
		.join('') +
	rect(280, 154, 58, 9, '#94503c') +
	rect(280, 154, 58, 9, material('brick'));

const earthBank = (): string =>
	path('M0 183Q60 181 120 183T240 184T400 184V198H0z', '#a5865a') +
	path('M0 183Q60 181 120 183T240 184T400 184V192.8Q300 194.2 200 192.6T0 192.4z', '#c2a673') +
	line(
		range(34)
			.map((k) => {
				const x = 50 + k * 10.6 + (k % 3) * 2;
				return `M${n(x)} 197l-1.4-4M${n(x)} 197l.4-5.4M${n(x)} 197l1.9-3.6`;
			})
			.join(''),
		'#7c9148',
		0.6
	);
const quay = (soot: number): string => {
	const stone = mix('#b9a180', '#4f473f', soot);
	return (
		rect(0, 183, 400, 10.4, mix('#c9b595', '#6a6056', soot)) +
		rect(0, 193, 400, 5, stone) +
		rect(0, 193, 400, 5, material('stone')) +
		rect(0, 195.2, 400, 1.8, SHADE, 'opacity=".35"') +
		rect(0, 193, 400, 0.7, lit(stone, 0.4)) +
		path([140, 236, 300].map((x) => box(x, 193, 7, 4)).join(''), dark(stone, 0.45)) +
		line([140, 236, 300].map((x) => `M${x + 1} 194.2h5M${x + 1} 195.6h5`).join(''), lit(stone, 0.15), 0.6)
	);
};
const bridge = (soot: number): string => {
	const stone = mix('#d0b78f', '#5b5249', soot);
	const arches = [
		[4, 16],
		[28, 17],
		[53, 15]
	];
	const opening = ([x, w]: number[]): string => `M${x} 202V192Q${x + w / 2} 178 ${x + w} 192V202z`;
	return (
		/* The ramp down to the bank at the town end. */
		poly([73, 178, 102, 187, 98, 189, 73, 197], dark(stone, 0.12)) +
		poly([73, 178, 102, 187, 98, 189, 73, 197], material('stone')) +
		poly([-2, 176, 74, 179, 74, 199, -2, 200], stone) +
		poly([-2, 176, 74, 179, 74, 199, -2, 200], material('stone')) +
		path(arches.map(opening).join(''), dark(stone, 0.55)) +
		path(
			arches.map(([x, w]) => `M${x + 2} 202V193Q${x + w / 2 + 1} 181 ${x + w - 2} 193V202z`).join(''),
			'#26303c'
		) +
		path(arches.map(([x, w]) => outline4(x + w + 1, 203, x + w + 6, 188)).join(''), lit(stone, 0.14)) +
		poly([-2, 172.6, 75, 175.6, 102, 184, 102, 187.4, 75, 179.4, -2, 176.4], lit(stone, 0.2)) +
		line('M-2 176.6L75 179.6 102 187.6', dark(stone, 0.4), 0.7)
	);
};
const outline4 = (x: number, foot: number, right: number, top: number): string =>
	`M${n(x)} ${foot}L${n(x + 1)} ${top}H${n(right)}L${n(right + 1)} ${foot}z`;

const streetLamp = (x: number): string =>
	line(`M${x} 190V175`, '#23272f', 1) +
	poly([x - 1.8, 175, x + 1.8, 175, x + 2.4, 170, x - 2.4, 170], '#dfe8e4') +
	poly([x - 3, 170, x + 3, 170, x + 1, 167.4, x - 1, 167.4], '#23272f');

const viaduct = (): string => {
	const brick = '#8c6a55';
	const arches = range(5).map((k) => 304 + k * 20.5);
	const vault = (x: number, right: number, top: number): string =>
		`M${x} 186V173Q${(x + right) / 2} ${top} ${right} 173V186z`;
	const wheels = [
		[319, 3.2],
		[327, 2.2],
		...range(3).flatMap((k) => [
			[337.6 + k * 19, 2],
			[347 + k * 19, 2]
		])
	];
	return (
		rect(300, 160, 104, 26, brick) +
		rect(300, 160, 104, 26, material('brick')) +
		path(arches.map((x) => vault(x, x + 15, 158)).join(''), dark(brick, 0.55)) +
		path(arches.map((x) => vault(x + 2.4, x + 15, 160)).join(''), '#2a2628') +
		rect(299, 157, 105, 3.4, lit(brick, 0.25)) +
		rect(299, 160, 105, 0.8, dark(brick, 0.5)) +
		rect(316, 148, 13, 5.4, '#2f5a45') +
		rect(316, 148, 13, 1.3, '#7fa588') +
		path(box(317.6, 140, 2, 8.4) + box(317, 139.4, 3.2, 1.2), '#22242b') +
		rect(327, 146.6, 3, 7, '#c9a04c') +
		path(
			range(3)
				.map((k) => box(334 + k * 19, 147, 16.6, 7))
				.join(''),
			'#c39a3c'
		) +
		path(
			range(3)
				.map((k) => box(334 + k * 19, 147, 16.6, 1.2))
				.join(''),
			'#ecd08a'
		) +
		path(
			range(3)
				.map((k) => box(349.2 + k * 19, 147, 1.4, 7))
				.join(''),
			'#806225'
		) +
		path(
			range(9)
				.map((k) => box(335.6 + k * 5.3 + Math.floor(k / 3) * 3.1, 149, 3, 2.6))
				.join(''),
			'#3a3f4c'
		) +
		path(wheels.map(([x, r]) => disc(x, 157 - r, r)).join(''), '#22242b') +
		path(wheels.map(([x, r]) => disc(x, 157 - r, r * 0.55)).join(''), '#8b8577')
	);
};

interface PlannedMill extends MillPlan {
	from: number;
	chimneyX: number;
	chimney: number;
	far: number;
}
/* Furthest first. `from` is the stage each one goes up at. */
const MILLS: PlannedMill[] = [
	{ from: 12, x: 8, y: 132, w: 34, floors: 4, chimneyX: 49, chimney: 64, far: 0.34 },
	{ from: 9, x: 212, y: 130, w: 40, floors: 5, chimneyX: 259, chimney: 79, far: 0.34 },
	{ from: 8, x: 286, y: 132, w: 40, floors: 4, chimneyX: 333, chimney: 66, far: 0.24 },
	{ from: 9, x: 344, y: 131, w: 40, floors: 5, chimneyX: 391, chimney: 72, far: 0.34 },
	{ from: 10, x: 258, y: 131, w: 28, floors: 3, chimneyX: 280, chimney: 80, far: 0.34 },
	{ from: 9, x: 160, y: 151, w: 46, floors: 5, chimneyX: 214, chimney: 82, far: 0.14 },
	{ from: 12, x: 286, y: 150, w: 50, floors: 5, chimneyX: 344, chimney: 77, far: 0.12 },
	{ from: 11, x: 346, y: 152, w: 44, floors: 4, chimneyX: 339, chimney: 74, far: 0.12 },
	{ from: 12, x: 48, y: 150, w: 30, floors: 4, chimneyX: 42, chimney: 72, far: 0.14 }
];

/* Plots along the street, with the stage at which each is rebuilt in brick. */
const PLOTS = [
	{ x: 180, w: 19, h: 21, brick: 7 },
	{ x: 201, w: 18, h: 19, brick: 6 },
	{ x: 222, w: 18, h: 22, brick: 5 },
	{ x: 243, w: 18, h: 20, brick: 4 },
	{ x: 296, w: 18, h: 21, brick: 3 },
	{ x: 318, w: 18, h: 18, brick: 2 }
];

export function manchester(stage: number): Picture {
	const p = new Picture();
	/* Counting stops from 1660 on, with everything earlier held at 0. */
	const late = Math.max(stage, 0);
	const soot = late < 7 ? 0 : [0.12, 0.25, 0.42, 0.55, 0.68, 0.8, 0.88][late - 7];
	const masses = stage === 10;
	const industrial = late >= 10;

	p.sky();
	p.base(
		'moors',
		farHills(
			'M0 98Q40 86 86 92T170 88T250 80T330 66T400 78V150H0z',
			'M0 112Q50 98 110 106T230 98T320 90T400 100V160H0z'
		)
	);
	p.base(
		'fields',
		industrial
			? path(GROUND, '#8b8575') + path('M0 122Q200 112 400 120V190H0z', '#847d70')
			: late >= 8
				? lastFields()
				: openFields()
	);
	if (!industrial)
		p.scatter(
			'field-trees',
			200,
			(late < 8 ? OPEN_TREES : LAST_TREES).map(([x, y, size]) => [
				y,
				tree(x, y, size, late < 8 ? 0.32 - size * 0.2 : 0.4)
			]),
			{ planted: true }
		);
	if (late < 8)
		p.scatter('flock', 200, [
			...[
				[207, 138],
				[220, 135],
				[231, 140],
				[30, 144]
			].map(([x, y], k): Placed => [y, sheep(x, y, 0.9, k % 2 ? 1 : -1)]),
			...(stage === -11 || (stage >= -3 && stage !== -2 && late < 4)
				? [
						[131, beast(364, 131, '#8c5a3a', 0.45)] satisfies Placed,
						[136, beast(384, 136, '#e8e0d0', 0.45)] satisfies Placed
					]
				: [])
		]);
	if ((stage >= -10 && stage <= -5) || stage === 4 || stage === 5)
		p.stand('tenter-frames', 350, 142, tenterFrames());
	if (stage === -2)
		p.scatter(
			'plague-huts',
			330,
			plagueHuts([
				[360, 132],
				[386, 128],
				[384, 142]
			]),
			{ planted: true }
		);
	if (stage === -4) {
		const huts = [
			[360, 132],
			[386, 128],
			[384, 142]
		];
		p.scatter('plague-huts', 330, plagueHuts(huts), { planted: true });
		p.smoke('plague-smoke', huts.map(([x, y]) => smoke(x + 3, y - 14, 0.35, 0.4)).join(''), 350);
	}
	if (stage === 1)
		p.scatter('races', 260, [
			...range(5).map((k): Placed => {
				const y = 118 - (k % 2) * 3;
				const coat = ['#b3202c', '#2f5a7a', '#c8a63e'][k % 3];
				return [y, rider(246 + k * 13, y, coat, 0.55, ['#8a4b32', '#54402e', '#d8cbb0'][k % 3])];
			}),
			[120, flag(308, 120, '#b3202c')]
		]);

	for (const planned of MILLS) {
		if (late < planned.from) continue;
		const { from, chimneyX, y, x, far } = planned;
		p.stand(`stack-${chimneyX}`, chimneyX, y, stack(chimneyX, y, planned.chimney, far));
		p.stand(`mill-${chimneyX}`, x, y, mill(planned, from < 10 ? 0.4 : 0.15, far));
	}
	if (late >= 11) p.stand('weaving-sheds', 308, 163, sheds());
	if (late >= 6 && late <= 8) p.stand('infirmary', 338, 156, infirmary());

	/* Behind the street: gardens, then houses on every scrap of ground. */
	const rear = [0, 0, 0, 1, 3, 4, 6, 7, 9, 10, 6, 10, 10, 10][late];
	const houseAge = late < 8 ? 0 : late < 10 ? 0.3 : late < 12 ? 0.5 : 0.75;
	for (const k of range(rear))
		p.stand(
			`rear-${k}`,
			176 + k * 20,
			170,
			brickHouse(176 + k * 20, 170, 18.4, 21 + ((k * 7) % 5), houseAge)
		);
	if (late >= 9)
		for (const k of range(late >= 12 ? 5 : 3))
			p.stand(`west-${k}`, k * 17, 166, brickHouse(-6 + k * 17, 166, 16, 18 + ((k * 7) % 4), houseAge));
	if (late >= 3) p.stand('st-anns', 250, 164, stAnns(late < 8, soot));

	const sootStep = late < 7 ? 0 : soot;
	p.land('church', 178, church(sootStep, stage >= -3), 100);
	if (stage === -11) p.stand('scaffold', 92, 178, at(0, 1.7, 1, scaffold()));
	p.land('college', 172, college(sootStep), 65);
	if (stage === -7)
		p.land(
			'church-gilt',
			178,
			path(box(92.2, 100, 1.6, 14) + box(88.6, 104, 8.8, 1.6), '#e2c04a') +
				path(
					range(9)
						.map((k) => `M${28 + (k % 5) * 5 + (k > 4 ? 3 : 0)} ${k > 4 ? 171 : 165}v-4q1.4-2 2.8 0v4z`)
						.join(''),
					'#e9e4d6'
				),
			60
		);
	if (stage >= -10) p.stand('school', 149, 184, school());

	/* The street. */
	const plotCount = stage < -8 ? (stage === -9 ? 5 : 4) : 6;
	PLOTS.slice(0, plotCount).forEach((plot, k) => {
		const { x, w, h, brick } = plot;
		if (stage >= 5 && stage <= 8 && x === 222) return p.stand('exchange', 232, 184, exchange());
		if ((masses || late >= 12) && x > 290) return;
		if (late >= brick)
			return p.stand(
				`plot-${k}-brick`,
				x,
				184,
				brickHouse(x, 184, w, late >= 8 ? 28 + ((k * 5) % 5) : 24, houseAge)
			);
		const merchant = x > 290 && stage >= -3;
		p.stand(
			`plot-${k}-timber${merchant ? '-tall' : ''}`,
			x,
			184,
			timberHouse(x, 184, merchant ? 20 : w, merchant ? 34 : h, 0, stage >= -6)
		);
	});
	if (stage >= -8)
		p.stand(
			'old-wellington',
			279,
			184,
			timberHouse(266, 184, 24, 33, late < 7 ? 0 : late < 10 ? 0.4 : 0.9, true, 'wellington')
		);
	if (stage === 0 || stage === 1) p.stand('barn', 359, 184, barn(stage === 1));
	if (late >= 2 && late < 7) p.stand('chapel', 359, 184, chapel(stage === 4));
	if (late >= 7 && late < 12 && !masses) p.stand('warehouse', 356, 184, warehouse());
	if (late >= 12) p.stand('viaduct', 340, 186, viaduct());

	/* Smoke, always blowing the same way. */
	const fires = late < 3 ? [189, 231, 252] : [];
	if (fires.length) p.smoke('hearths', fires.map((x) => smoke(x, 151, 0.3, 0.4)).join(''));
	if (late >= 3 && late < 7)
		p.smoke('hearths', [197, 240, 262].map((x) => smoke(x, 150, 0.35, 0.4)).join(''));
	if (late >= 7)
		p.smoke(
			'hearths',
			range(Math.min(rear, 9))
				.map((k) => smoke(195 + k * 20, 138, late === 7 ? 0.6 : 0.4, 0.55))
				.join('')
		);
	const working = MILLS.filter(({ from }) => late >= from);
	if (working.length)
		p.smoke(
			'engines',
			working
				.map(({ chimneyX, y, chimney: height }) =>
					smoke(chimneyX, y - height - 1, late >= 12 ? 1.35 : 1.15, 0.6)
				)
				.join('')
		);

	/* The far bank. */
	p.land('bank', 184.5, late >= 5 ? quay(soot) : earthBank());
	if (late === 11)
		p.land(
			'omnibus',
			173,
			/* Low enough for the parapet to hide its wheels. */
			at(
				0,
				5,
				1,
				`<g transform="translate(44 173) scale(-1 1)">${beast(24, 0, '#54402e', 0.8)}</g>` +
					rect(30, 156, 30, 14, '#c79a2e') +
					rect(30, 156, 30, 2, '#ecd08a') +
					rect(56, 158, 4, 12, '#8a6a22') +
					path(
						range(4)
							.map((k) => box(33 + k * 6, 160, 4, 4.4))
							.join(''),
						'#3a3f4c'
					) +
					person(37, 156, '#3b4252', 0.6, undefined, { skirt: false, hat: 'tall' }) +
					person(46, 156, '#5a4038', 0.6, undefined, { skirt: false, hat: 'tall' })
			),
			44
		);
	if (stage === -8)
		p.scatter('silver-carts', 40, [
			[173, cart(27, 175.6, '#e2c04a')],
			[175, cart(61, 178, '#c9ccd0')]
		]);
	p.land('bridge', 186, bridge(soot), 30);
	if (stage === 13)
		p.stand(
			'bridge-works',
			34,
			203,
			line([6, 20, 34, 48, 62, 72].map((x) => `M${x} 203V165`).join(''), '#9a744a', 1) +
				path([168, 181, 193].map((y) => box(2, y, 74, 1)).join(''), '#b58a58')
		);
	if (stage === -2)
		p.land(
			'barricade',
			185.5,
			line('M50 177L64 164M54 178L68 166M50 166L66 178M48 172H70', '#6b5138', 2) +
				path(disc(50, 175, 3) + disc(57, 177, 3) + disc(67, 176, 3), '#a5865a'),
			58
		);
	if (late >= 7 && late < 12 && !masses) {
		p.land(
			'canal',
			157,
			path('M374 198L383 158H400V198z', '#c2b498') +
				path('M374 198L383 158H385L378 198z', '#e2d6bc') +
				path('M379 200L386 158H400V200z', '#5f8b96') +
				path('M387 172h11l-1 3.6h-8.6z', '#4a3626') +
				path('M389 172q4-4 7 0z', '#1b1b1e'),
			388
		);
		/* Where it comes out through the quay. */
		p.land(
			'canal-mouth',
			185,
			path('M374 198L377.4 183H400V198z', '#c2b498') +
				path('M374 198L377.4 183H380.5L378 198z', '#e2d6bc') +
				path('M379 200L381.5 183H400V200z', '#5f8b96') +
				path('M382 190h18v5h-15z', '#3a2a20') +
				path('M384 190q4-5 8 0 4-5 8 0z', '#1b1b1e'),
			388
		);
	}
	if (stage === 5)
		p.stand(
			'pier',
			340,
			202,
			rect(322, 194, 46, 4, '#9a7a54') +
				line('M326 197V203M340 197V203M354 197V203M366 197V203', '#5b452f', 1.6)
		);
	if (industrial) p.stand('gas-lamps', 215, 191, [150, 215, 278].map(streetLamp).join(''));

	/* People, in numbers that are part of the story. */
	const walkers = late > 11 ? 24 : late > 8 ? 9 : 3;
	const coats =
		late > 11 ? ['#3b4252', '#5a4038', '#4a4a52', '#6d5560', '#34463f'] : ['#3f5a78', '#8a4b3a', '#7a3f55'];
	if (![-10, -7, -6, -5, -4, -3, -2, 0].includes(stage) && !masses)
		p.scatter(
			'walkers',
			200,
			range(walkers).map((k) => {
				const y = 189 + (k % 3) * 1.3;
				return [
					y,
					person(
						late > 11 ? 124 + k * 9.4 + ((k * 5) % 4) : late > 8 ? 128 + k * 23 : 176 + k * 24,
						y,
						coats[k % coats.length],
						late > 11 && k % 5 === 2 ? 0.52 : 0.74,
						undefined,
						late > 9 && k % 6 === 0 ? { skirt: false, hat: 'tall' } : {}
					)
				];
			})
		);
	if (stage === -10 || stage === -4 || stage === -3)
		p.land(
			'packhorses',
			190,
			range(3)
				.map(
					(k) =>
						beast(200 + k * 25, 190, ['#54402e', '#7a5a3c', '#54402e'][k], 0.95) +
						path(
							disc(197 + k * 25, 180.4, 3.4) + disc(202 + k * 25, 180, 3.6),
							stage === -4 ? '#f3ecd8' : '#d9c79a'
						)
				)
				.join('') + person(280, 191, '#5a4638', 0.85, undefined, { skirt: false })
		);
	if (stage === -9)
		p.land(
			'market',
			192.4,
			range(6)
				.map((k) => {
					const x = 186 + k * 24;
					const colour = ['#b3402c', '#e8dcc0', '#3f6a86'][k % 3];
					return at(
						0,
						-3.6,
						1,
						line(`M${x + 2} 194v-11M${x + 18} 194v-11`, '#4a3626', 1) +
							path(`M${x - 1} 184l3-7h16l3 7z`, colour) +
							path(`M${x + 11} 177h7l3 7h-7z`, dark(colour, 0.22)) +
							rect(x + 2, 188, 16, 3, '#9a7446') +
							path(
								disc(x + 5, 187, 1.6) + disc(x + 9, 187, 1.6) + disc(x + 13, 187, 1.6),
								['#d9b04c', '#a5532f', '#efe5cf'][k % 3]
							) +
							person(x + 10, 196, ['#7a3f55', '#3b3f52', '#6a4a3a'][k % 3], 0.85)
					);
				})
				.join('')
		);
	if (stage === -8)
		p.land(
			'commissioners',
			190,
			person(106, 190, '#1f1f24', 0.9, undefined, { skirt: false }) +
				person(115, 190, '#6a4a3a', 0.9, undefined, { skirt: false }),
			110
		);
	if (stage === -7)
		p.scatter('procession', 108, [
			...range(9).map((k): Placed => {
				const y = 190 + (k % 2) * 1.6;
				return [y, person(104 + k * 8, y, '#f3eee0', 0.9, undefined, { skirt: true, hat: 'none' })];
			}),
			[189, flag(110, 189, '#b3202c') + flag(132, 189, '#e2c04a') + flag(154, 189, '#2f5a7a')]
		]);
	if (stage === -6)
		p.land(
			'cloth-seal',
			192,
			person(212, 192, '#1f1f24', 0.95, undefined, { skirt: false }) +
				person(240, 192, '#6a4a3a', 0.9, undefined, { skirt: false }) +
				rect(214, 184, 22, 2.4, '#9a7446') +
				line('M216 186V193M234 186V193', '#5b452f', 1.2) +
				['#b3402c', '#3f6a86', '#efe4d2', '#6f9a4c']
					.map((colour, k) => rect(215 + k * 5.2, 181 - (k % 2), 5, 3 + (k % 2), colour))
					.join('') +
				range(4)
					.map((k) =>
						rect(
							252 + (k % 3) * 9 + (k > 2 ? 5 : 0),
							k > 2 ? 183 : 188,
							8.4,
							4.6,
							['#efe4d2', '#3f6a86', '#b3402c', '#c8a63e'][k]
						)
					)
					.join('')
		);
	if (stage === -5)
		p.scatter('recruits', 110, [
			...range(12).map((k): Placed => {
				const x = 106 + k * 8;
				const y = 189 + (k % 2) * 1.6;
				return [
					y,
					person(x, y, '#a8402b', 0.9, undefined, { skirt: false }) +
						line(`M${x + 2} ${184 + (k % 2)}V165`, '#3a2a20', 0.8)
				];
			}),
			[188, flag(106, 189, '#f3eee0')]
		]);
	if (stage === -1)
		p.scatter(
			'schoolboys',
			120,
			range(11).map((k) => {
				const y = 188 + (k % 2) * 2.4;
				return [y, person(106 + k * 6, y, '#2a4f9c', 0.7, undefined, { skirt: false, hat: 'none' })];
			})
		);
	if (stage === 0) {
		const bunting = (kind: number): string =>
			range(30)
				.filter((k) => k % 3 === kind)
				.map((k) => `M${n(176 + k * 5)} ${n(166 + Math.sin((k % 10) / 3) * 3)}h4l-2 5z`)
				.join('');
		p.land(
			'bunting',
			185,
			line(
				range(31)
					.map((k) => `${k ? 'L' : 'M'}${175.5 + k * 5} ${n(166 + Math.sin((k % 10) / 3) * 3)}`)
					.join(''),
				'#e9e4d6',
				0.5
			) +
				path(bunting(0), '#b3202c') +
				path(bunting(1), '#fbf6ea')
		);
		p.land('church-flag', 179, flag(104, 122, '#b3202c'), 104);
		p.scatter('coronation', 200, [
			...range(18)
				.filter((k) => k < 2 || k > 4)
				.map((k): Placed => {
					const y = 190 + (k % 2) * 2.4;
					return [y, person(176 + k * 9.6, y, ['#b3402c', '#3f6a86', '#c8a63e', '#7a3f55'][k % 4], 0.85)];
				}),
			[
				192,
				rect(206, 179, 9, 13, '#c9c3b2') +
					rect(212, 179, 3, 13, '#8f8a80') +
					ellipse(210.5, 192, 8, 1.8, '#c9c3b2') +
					path('M206 182q-5 1-5.6 9h2.4q1-6 3.2-7z', '#8e1f3f')
			]
		]);
	}
	if (stage === 1)
		p.scatter(
			'congregation',
			360,
			range(10).map((k) => {
				const y = 189 + (k % 3) * 1.8;
				return [y, person(334 + k * 5.6, y, ['#3b3f52', '#4a4f58', '#6a4a3a'][k % 3], 0.85)];
			})
		);
	if (stage === 3) {
		p.stand('square', 300, 189, [272, 300, 334].map((x) => tree(x, 189, 0.72)).join(''));
		p.land(
			'promenade',
			191,
			[
				[282, '#7a3f55'],
				[290, '#2f4a6b'],
				[312, '#b3402c'],
				[320, '#3b3f52'],
				[328, '#c8a63e']
			]
				.map(([x, clothes], k) =>
					person(
						Number(x),
						191,
						String(clothes),
						0.92,
						undefined,
						k % 2 ? { skirt: false, hat: 'cocked' } : { skirt: true }
					)
				)
				.join(''),
			310
		);
	}
	if (stage === 4) {
		p.smoke('riot-smoke', smoke(357, 158, 0.7, 0.55), 357);
		p.scatter('mob', 350, [
			...range(14).map((k): Placed => {
				const y = 189 + (k % 3) * 1.8;
				const coat = ['#6a4a3a', '#3b3f52', '#7a3f55'][k % 3];
				return [y, person(308 + k * 6.4, y, coat, 0.88, undefined, { skirt: false })];
			}),
			[188, flag(320, 188, '#f3eee0')]
		]);
	}
	if (masses) {
		p.land('st-peters-field', 153, path('M286 150Q340 144 400 148V188H286z', '#a9a676'), 340);
		p.scatter('reform-meeting', 340, [
			[
				159,
				[316, 322, 328]
					.map((x) => person(x, 153, '#23242b', 0.55, undefined, { skirt: false, hat: 'tall' }))
					.join('') +
					rect(312, 153, 20, 5, '#8a6440') +
					line('M314 158V162M330 158V162', '#5b452f', 1)
			],
			[
				162,
				[298, 308, 338, 348]
					.map((x, k) => flag(x, 162, ['#2f7a4a', '#b3202c', '#f6f1e2', '#3f6a86'][k]))
					.join('')
			],
			...range(5).map((r): Placed => {
				const y = 164 + r * 5.4;
				return [
					y,
					range(11)
						.map((k) =>
							person(
								290 + k * 6.8 + (r % 2) * 3,
								y,
								['#3b3f52', '#6a4a3a', '#e8e3d6', '#7a3f55', '#5a6a7a'][(k * 3 + r) % 5],
								0.6
							)
						)
						.join('')
				];
			}),
			...range(5).map((k): Placed => {
				const x = 376 + (k % 2) * 12;
				const y = 164 + k * 5.6;
				return [
					y,
					`<g transform="translate(${2 * x} 0) scale(-1 1)">${rider(x, y, '#24407a', 0.8)}${line(`M${x + 2} ${n(y - 10)}L${x + 7} ${n(y - 17)}`, '#e8eef0', 0.8)}</g>`
				];
			})
		]);
		p.scatter(
			'walkers',
			200,
			range(6).map((k) => [189 + (k % 3), person(132 + k * 24, 189 + (k % 3), coats[k % 3], 0.74)])
		);
	}

	p.smog([0, 0, 0, 0, 0, 0, 0, 0.1, 0.2, 0.46, 0.52, 0.56, 0.6, 0.64][late]);

	/* The river. */
	p.water(
		'river',
		rect(
			0,
			196,
			400,
			60,
			['#6fa3ad', '#6f9a9a', '#7b8a74', '#5d5b4c', '#38342f'][
				late < 7 ? 0 : late < 9 ? 1 : late < 11 ? 2 : late < 13 ? 3 : 4
			]
		)
	);
	p.water('light', rect(0, 196, 400, 60, material('depth')) + glints(196, 232));
	if (late < 5)
		p.near(
			'rowing-boat',
			212,
			ellipse(252, 212, 17, 1.4, SHADE, 'opacity=".25"') +
				person(252, 209, '#7d8b5a', 0.85, undefined, { skirt: false }) +
				path('M236 206Q250 212 268 205.6L264 211.4Q250 214 240 211.4z', '#7a5434') +
				line('M236 206Q250 212 268 205.6', '#b98a58', 0.8) +
				line('M256 202L272 212', '#8d6a42', 0.8),
			250
		);
	else if (late < 11)
		p.near(
			'sailing-flat',
			217,
			ellipse(308, 217, 29, 1.6, SHADE, 'opacity=".25"') +
				path('M276 208H338L333 217H283z', '#4e3828') +
				path('M276 208H338L337.4 210H276.6z', '#c98a4a') +
				rect(306, 172, 1.7, 37, '#7c5a38') +
				path('M308.6 175Q329 184 332 205L308.6 206z', '#e6d3ab') +
				path('M321 182Q330 191 332 205L321 205.6z', '#a98f6c', 'opacity=".55"') +
				path('M305.4 178L289 206H305.4z', '#d6c096') +
				path(
					[
						[285, 206],
						[292, 205.4],
						[288.4, 203]
					]
						.map(([x, y]) => box(x - 3, y - 2, 6, 4.4))
						.join(''),
					'#efe5cf'
				),
			300
		);
	else
		p.near(
			'coal-barge',
			217,
			ellipse(290, 217, 42, 1.6, SHADE, 'opacity=".3"') +
				path('M246 209H330L326 217H251z', '#2b2422') +
				rect(246, 208.4, 84, 1.5, '#8a3a2a') +
				path('M256 208.4Q266 200 276 205T296 203T312 208.4z', '#17161a') +
				line('M258 207Q266 201 274 205', '#5a5b66', 0.7) +
				person(321, 209, '#3b4654', 0.85, undefined, { skirt: false, hat: 'tall' }),
			290
		);

	nearBank(p, stage, late);
	return p;
}

/** Salford: a riverside path in 1485, a street by 1834. */
function nearBank(p: Picture, stage: number, late: number): void {
	const bank = 'M0 226Q70 218 150 228T300 233T400 226V260H0z';
	if (late >= 10)
		p.near('near-bank', 226, rect(0, 228, 400, 32, '#5f5a56') + stones(0, 229, 400, 6, 5.2, '#756e67', 10));
	else if (late >= 4)
		p.near(
			'near-bank',
			226,
			path(bank, '#84854f') +
				path('M0 236Q120 230 240 236T400 234V260H0z', '#a58a63') +
				line('M0 247Q130 240 260 246T400 243M0 254Q130 248 260 253T400 250', '#7a6243', 1.2, 'opacity=".6"') +
				grass(0, 400, 232, 70, '#7c8a48')
		);
	else
		p.near(
			'near-bank',
			226,
			path(bank, '#6f8b45') +
				path('M0 226Q70 218 150 228T300 233T400 226V229Q330 236 270 235T140 231T0 230z', '#a6b765') +
				path(
					'M60 260Q110 240 170 238T300 239T400 239V243Q340 244 300 243T190 246Q165 250 150 260z',
					'#b59467'
				) +
				line('M78 260Q124 243 176 240T300 240.6T400 240.6', '#d3b689', 1.2, 'opacity=".7"') +
				grass(0, 110, 238, 80, '#7f9a4a', 12) +
				grass(190, 400, 246, 70, '#75913f', 12) +
				path([18, 230, 300].map((x) => disc(x, 246, 1.1)).join(''), '#d9705a') +
				path([37, 262, 332].map((x) => disc(x, 249, 1.1)).join(''), '#f3e7c0')
		);
	/* One oak, three hundred years, then a stump. */
	if (late < 10) p.near('oak', 246, oak('irwell', 397, 243, 0.42 + ((stage + 11) / 20) * 0.95), 390, 246);
	else p.near('oak', 246, stump(380, 245), 380);
	if (late >= 5 && late < 10) p.near('wall', 254, dryWall(0, 254, late >= 8 ? 96 : 60), 40, 256);
	if (late >= 11) {
		const posts = range(40).map((k) => 2 + k * 8.6);
		p.near(
			'railings',
			256,
			line(posts.map((x) => `M${n(x)} 254V233`).join(''), '#1f232b', 1.1) +
				path(posts.map((x) => `M${n(x - 1)} 233.4H${n(x + 1)}L${n(x)} 229.6z`).join(''), '#1f232b') +
				path(box(0, 236, 344, 1.4) + box(0, 249, 344, 1.4), '#1f232b') +
				rect(0, 236, 344, 0.35, '#8a929c'),
			60,
			256
		);
		p.near(
			'lamp',
			255,
			ellipse(136, 254.6, 18, 1.6, SHADE, 'opacity=".35"') +
				path(box(116.4, 188, 2.6, 67) + box(114.8, 246, 6, 9) + box(112, 199, 11.4, 1.2), '#23272f') +
				path(box(116.4, 188, 0.7, 58) + box(114.8, 246, 1, 9), '#8a929c') +
				poly(
					[113, 188, 122.4, 188, 124.4, 175, 111, 175],
					'#c9d6d4',
					'opacity=".6" stroke="#23272f" stroke-width="1.1"'
				) +
				line('M117.7 175V188', '#23272f', 0.7) +
				poly([109.6, 175, 125.8, 175, 119.6, 169, 115.8, 169], '#23272f') +
				circle(117.7, 167.6, 1.4, '#23272f') +
				line('M112.4 177L114 186', '#fff', 0.7),
			118,
			256
		);
	}
	if (stage === -2) {
		p.near(
			'royalist-guns',
			241,
			[134, 172]
				.map(
					(x) =>
						ellipse(x + 6, 241, 14, 1.5, SHADE, 'opacity=".3"') +
						line(`M${x + 2} 236L${x - 10} 241`, '#6b5138', 2.2) +
						poly([x, 235, x + 19, 228, x + 20, 231, x + 2, 239], '#3a3f47') +
						line(`M${x + 1} 235.6L${x + 18.6} 228.8`, '#9aa3ad', 0.8) +
						wheel(x + 6, 237, 4.8)
				)
				.join(''),
			166
		);
		p.near(
			'gunners',
			246,
			[122, 158, 196, 210].map((x) => person(x, 246, '#8c4438', 1.3, undefined, { skirt: false })).join(''),
			166
		);
		p.near('gun-smoke', 247, smoke(194, 227, 0.8, 0.6), 194);
	}
}

/**
 * A west-coast estate on Barbados, looking down to the bay.
 *
 * `stage` is the stop's place in the story: 0 is 1485 and 17 is 1834. Hurricanes
 * are drawn as what they left behind, under the same sky as every other stop.
 */
import { block, chimney, row, shell, stack, windows } from './buildings';
import { beast, canoe, DARK_SKIN, flag, INDIGENOUS_SKIN, LIGHT_SKIN, person, ship, soldier } from './figures';
import { canopy, dryWall, grass, palm, stump } from './nature';
import { flames, Picture, smoke, type Placed } from './picture';
import {
	along,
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
	seeded,
	SHADE
} from './primitives';

function windmill(x: number, y: number, scale: number, torn: boolean): string {
	const sail = (turn: number): string =>
		`<g transform="rotate(${turn})">${line('M0 0V-23', '#5b452f', 1.4)}${path('M.6-22H6V-5H.6z', '#f3ecda', 'opacity=".95"')}${line('M.6-18H6M.6-14H6M.6-10H6M3.4-22V-5', '#a59a80', 0.4)}</g>`;
	return at(
		x,
		y,
		scale,
		cast({ x: -9, y: 0, w: 18, length: 16 }) +
			path('M-9 0L-6-30H6L9 0z', '#e6dbc2') +
			path('M-9 0L-6-30H6L9 0z', material('stone')) +
			path('M-9 0L-6-30H6L9 0z', material('column')) +
			(torn
				? path('M-6-30l2-3 3 2 2-3 3 3 2-1V-29H-6z', '#cfc3a6')
				: path('M-7-30Q0-40 7-30z', '#7d6a55') + path('M0-35Q5-35 7-30H2z', '#4f4236')) +
			windows([{ x: -1.6, y: -23, w: 3, h: 4 }], { sill: '#f3ecda' }) +
			path('M-3 0V-7Q0-10 3-7V0z', '#46372b') +
			(torn
				? line('M0-32L-9-45M0-32L14-27M9-3L22-1', '#5b452f', 1.4) + path('M10-4l10 1-1 3-9-1z', '#e6dcc4')
				: `<g transform="translate(-1 -32)">${[22, 112, 202, 292].map(sail).join('')}${circle(0, 0, 1.6, '#4a3828')}</g>`)
	);
}

/** An enslaved family's house: wattle and thatch, or small and wooden, or blown flat. */
function hut(x: number, y: number, scale: number, wooden: boolean, flat = false): string {
	const random = seeded(`hut ${x} ${y}`);
	const wall = wooden ? mix('#bb9c74', '#a08a6c', random()) : mix('#b09668', '#9c8458', random());
	const roof = wooden ? '#83766a' : mix('#c0a562', '#a58c52', random());
	return at(
		x,
		y,
		scale,
		flat
			? ellipse(1, 0, 15, 2.4, SHADE, 'opacity=".2"') +
					path('M-14-1L-3-8 12-3 14 0-10 1z', '#a8915e') +
					path('M-14-1L-3-8 12-3 14 0-10 1z', material('thatch')) +
					line('M-12 0L4-7M-4 1L10-8M6 0L14-6M-9-4L-14-8', '#6b5138', 1)
			: cast({ x: -10, y: 0, w: 20, side: 4, length: 8 }) +
					path('M10 0L14-1.1V-12L10-11z', dark(wall, 0.45)) +
					rect(-10, -11, 20, 11, wall) +
					rect(-10, -11, 20, 11, material('face')) +
					line(
						wooden ? 'M-10-8H10M-10-5.4H10M-10-2.8H10' : 'M-7 0V-11M-3.4 0V-11M3.6 0V-11M7 0V-11',
						dark(wall, 0.25),
						0.4
					) +
					path('M-2.6 0V-8H2.6V0z', '#3a2b20') +
					path('M-13-9.4L-3-21H5L15-10z', roof) +
					path('M-13-9.4L-3-21H5L15-10z', material(wooden ? 'slate' : 'thatch')) +
					path('M5-21L15-10 10-9.8 2-21z', dark(roof, 0.3), 'opacity=".6"') +
					line('M-3-21H5', lit(roof, 0.5), 0.7)
	);
}

function greatHouse(stage: number, torn: boolean): string {
	const scale = stage < 4 ? 0.8 : stage < 7 ? 1 : 1.18;
	const stone = stage >= 4;
	const wall = stone ? '#f1e7d0' : '#c9b48c';
	return at(
		332,
		162,
		scale,
		shell({
			x: -20,
			y: 0,
			w: 38,
			h: 20,
			roof: torn ? 1.4 : 11,
			side: 9,
			wall,
			tiles: torn ? '#5b4a3c' : '#9b6048',
			texture: stone ? 'stone' : undefined,
			covering: 'slate'
		}) +
			(torn
				? line('M-19-20L-10-28M-8-20L0-29M4-20L10-28M-14-24L8-25', '#6b5138', 1.2) +
					path('M-19-21l8-6 5 6zM12-21l7-4 6 5z', '#9b6048')
				: '') +
			windows(
				[
					...row(-17, 9.4, 4, -16.4, 4.4, 5.6, torn ? '#232329' : undefined),
					...(stage >= 4 ? [...row(-17, 9.4, 1, -7.6, 4.4, 5.6), ...row(11, 9, 1, -7.6, 4.4, 5.6)] : [])
				],
				{ bars: torn ? undefined : '#fbf6e8', sill: '#fff9ea' }
			) +
			rect(-3, -8.6, 5, 8.6, '#5b4030') +
			(stage >= 11 && !torn
				? path('M-25-9.6H23L25.6-7.8H-27z', '#7d5a48') +
					path(
						range(8)
							.map((k) => box(-25 + k * 6.6, -8, 1.3, 8))
							.join(''),
						'#fffaf0'
					) +
					line('M-25-2.6H22', '#fffaf0', 0.6)
				: '')
	);
}

/* The cart road from the town to where you stand: each side as y, x down the hill. */
const ROAD_LEFT = [122, 160, 152, 214, 192, 212, 232, 210, 262, 194];
const ROAD_RIGHT = [121, 172, 160, 228, 188, 230, 216, 232, 262, 216];
/** How far along the picture the road is at `y`: 0 is its left side and 1 its right. */
const onRoad = (y: number, across = 0.5): number =>
	along(ROAD_LEFT, y) * (1 - across) + along(ROAD_RIGHT, y) * across;

/* The estate's fields: left, top, width, height. */
const FIELDS = [
	[108, 146, 78, 22],
	[145, 176, 59, 32],
	[250, 182, 52, 38],
	[322, 173, 84, 21],
	[310, 201, 94, 37],
	[20, 148, 74, 18]
];
/** A block of cane, about twice head height by August. */
function cane([x, y, w, h]: number[], colour: string, tall: number): string {
	const random = seeded(`cane ${x}`);
	const slant = h * 0.16;
	const tones = [colour, lit(colour, 0.28), dark(colour, 0.24)];
	const blades = tones.map(() => '');
	const rows = Math.ceil(h / 7);
	for (let r = 0; r < rows; r++)
		for (let k = 0; k < w / 3.2; k++) {
			const px = x + slant * (1 - r / rows) + k * 3.2 + random() * 1.6;
			const py = y + 5 + (r * h) / rows;
			blades[Math.floor(random() * 3)] +=
				`M${n(px)} ${n(py)}q${n(random() - 0.5)} ${n(-tall * 0.6)} ${n(random() * 5 - 1.4)} ${n(-tall)}`;
		}
	return (
		poly([x + slant, y, x + w + slant, y, x + w, y + h, x, y + h], dark(colour, 0.35)) +
		poly(
			[x + w + slant, y - tall * 0.5, x + w, y + h - tall * 0.5, x + w, y + h, x + w + slant, y],
			dark(colour, 0.55),
			'opacity=".5"'
		) +
		blades.map((d, k) => line(d, tones[k], 0.9)).join('')
	);
}
/** Bare soil dug into a grid of square holes, one for each plant. */
function caneHoles([x, y, w, h]: number[]): string {
	const across = Math.floor((w - 4) / 9);
	const holes = range(4).flatMap((r) =>
		range(across).map((k) => [x + 5 + k * 9 - r * 0.6, y + 2.4 + r * 7.4])
	);
	return (
		poly([x + 6, y, x + w + 6, y, x + w, y + h, x, y + h], '#a9824f') +
		path(holes.map(([a, b]) => box(a, b, 6.4, 5)).join(''), '#6b4c30') +
		path(holes.map(([a, b]) => box(a, b + 4.2, 6.4, 1.2)).join(''), '#cfa873') +
		line(holes.map(([a, b]) => `M${n(a + 3.2)} ${n(b + 3.4)}v-3`).join(''), '#8fb85a', 0.8)
	);
}
const flattenedCane = ([x, y, w, h]: number[]): string => {
	const random = seeded(`flat ${x}`);
	return (
		poly([x + 5, y, x + w + 5, y, x + w, y + h, x, y + h], '#98904f') +
		line(
			range(Math.round((w * h) / 34))
				.map(
					() =>
						`M${n(x + random() * w)} ${n(y + 3 + random() * (h - 4))}l${n(5 + random() * 5)} ${n(random() * 3 - 1)}`
				)
				.join(''),
			'#d0c274',
			0.8
		) +
		line(
			range(Math.round((w * h) / 50))
				.map(
					() =>
						`M${n(x + random() * w)} ${n(y + 3 + random() * (h - 4))}l${n(5 + random() * 5)} ${n(random() * 3 - 1)}`
				)
				.join(''),
			'#5f5a30',
			0.8
		)
	);
};

const scaffold = (x: number, y: number): string =>
	line(
		`M${x} ${y}l4-26M${x + 8} ${y}l4-26M${x + 1} ${y - 6}h8M${x + 2} ${y - 13}h8M${x + 3} ${y - 20}h8`,
		'#9a744a',
		1.1
	);

export function barbados(stage: number): Picture {
	const p = new Picture();
	const hurricane = stage === 12;
	const storm = hurricane || stage === 16;
	const rebellion = stage === 14;
	const estate = stage >= 3;
	const grassland =
		stage < 2 ? '#5f9a52' : storm ? '#a3ac68' : stage === 8 || stage === 9 ? '#9fb560' : '#93bd5f';

	p.sky();
	p.base(
		'sea',
		rect(-500, 74, 1400, 50, '#2f93ab') +
			rect(-500, 74, 1400, 1.2, '#cfe9ea', 'opacity=".7"') +
			path('M0 92Q100 88 200 92T400 88V124H0z', '#49b3bd') +
			path('M0 106Q80 98 170 101T400 92V128H0z', '#8bd3cb') +
			line(
				'M20 82h26M90 79h18M150 86h30M330 80h24M210 81h20M370 84h22M40 95h22M120 96h26',
				'#e6f6f2',
				0.7,
				'opacity=".7"'
			) +
			line('M0 112Q80 103 170 106T400 97', '#fbfffb', 1.2, 'opacity=".85"')
	);
	ships(p, stage, hurricane);
	p.base(
		'beach',
		path('M0 116Q80 106 170 109T400 100V130H0z', '#f0e0b2') +
			line('M0 117Q80 107 170 110T400 101', '#d9c48e', 0.8)
	);
	p.base(
		'island',
		path('M0 124Q80 112 170 116T400 106V262H0z', grassland) +
			path('M0 124Q80 112 170 116T400 106V262H0z', material('ground')) +
			grass(0, 400, 134, 90, dark(grassland, 0.08), 112)
	);

	forest(p, stage);
	if (stage === 0) {
		p.scatter(
			'village',
			98,
			[
				[74, 129],
				[98, 125],
				[122, 127]
			].map(([x, y]) => [
				y,
				cast({ x: x - 14, y, w: 28, length: 7 }) +
					poly([x - 14, y, x, y - 19, x + 14, y], '#c0a562') +
					poly([x - 14, y, x, y - 19, x + 14, y], material('thatch')) +
					poly([x, y - 19, x + 14, y, x + 4, y], '#6f5c36', 'opacity=".55"') +
					path(`M${x - 3} ${y}v-5q3-4 6 0v5z`, '#3a2b20')
			]),
			{ planted: true }
		);
		p.smoke('hearths', smoke(100, 106, 0.55, 0.4), 98);
		p.scatter('villagers', 100, [
			[134, person(110, 134, '#8a5a3c', 0.8, INDIGENOUS_SKIN, { skirt: true })],
			[135, person(86, 135, '#7a4a34', 0.8, INDIGENOUS_SKIN, { skirt: false })],
			[133, person(134, 133, '#8a5a3c', 0.55, INDIGENOUS_SKIN)]
		]);
		p.scatter('canoes', 230, [
			[94, canoe(215, 94, 0.95)],
			[87, canoe(268, 87, 0.65)]
		]);
	}
	if (stage === 1) {
		p.land('glade', 217, ellipse(184, 230, 40, 11, '#8fb566'), 184);
		p.scatter(
			'pigs',
			184,
			[
				[168, 229],
				[186, 234],
				[200, 227]
			].map(([x, y]) => [
				y,
				at(
					x,
					y,
					0.8,
					ellipse(3, 1, 9, 1.4, SHADE, 'opacity=".25"') +
						path('M-7 0V-3M-4 0V-3M3 0V-3M6 0V-3', '#2f2421', 'stroke="#2f2421" stroke-width="1.6"') +
						ellipse(0, -5, 8, 4, '#5a463d') +
						ellipse(-1, -6.4, 6, 2, '#8a6f60') +
						path('M6-7L12-4.6 11-2.6 6-3z', '#4a3a34') +
						path('M6-8l2-2.4.6 3z', '#3a2c28')
				)
			])
		);
	}
	if (stage === 2) clearing(p);
	if (estate) {
		fields(p, stage, storm, rebellion);
		coast(p, stage, hurricane, storm);
		works(p, stage, storm);
		homes(p, stage, hurricane, storm);
		people(p, stage);
	}
	foreground(p, stage);
	return p;
}

function ships(p: Picture, stage: number, hurricane: boolean): void {
	const inTheBay = (bay: number[][]): void =>
		p.scatter(
			'ships',
			270,
			bay.map(([x, y, scale]) => [y, ship(x, y, scale, stage === 13)])
		);
	if (stage === 1) inTheBay([[262, 92, 0.6]]);
	if (stage === 2)
		inTheBay([
			[256, 93, 0.62],
			[300, 86, 0.45]
		]);
	if (stage < 3) return;
	if (hurricane)
		return p.land(
			'wrecks',
			117,
			[
				[206, 111],
				[250, 109.6],
				[104, 113]
			]
				.map(([x, y], k) =>
					at(
						x,
						y,
						1,
						path('M-13-3Q0 0 13-4L9 4H-9z', '#6b4a34') +
							path('M-12 0Q0 2 11-1L9 4H-9z', '#3f2c20') +
							line('M0-3V-15M-6-10L6-13', '#3a2c20', 1),
						k % 2 ? -24 : 26
					)
				)
				.join(''),
			150
		);
	const bay = [
		[300, 85, 0.42],
		[256, 93, 0.62]
	];
	if (stage === 8 || stage === 13) bay.push([212, 90, 0.55], [338, 89, 0.5]);
	if (stage >= 11 && stage !== 14) bay.push([96, 92, 0.5]);
	inTheBay(bay);
}

function forest(p: Picture, stage: number): void {
	if (stage > 3) return;
	const random = seeded('forest');
	const crowns = range(330)
		.map(() => [random() * 410 - 5, 128 + random() * 124, 6.5 + random() * 5])
		.filter(([x, y]) => {
			if (stage === 3) return x > 306 && y > 176;
			if (stage === 2)
				return !((x > 118 && x < 262 && y > 138 && y < 232) || (x > 112 && x < 180 && y < 142));
			if (stage === 1) return Math.hypot((x - 184) / 44, (y - 228) / 14) > 1;
			return !(x < 152 && y < 142);
		})
		.sort((a, b) => a[1] - b[1]);
	/* In belts, so that anything in a clearing has trees behind it and in front. */
	for (const from of range(11).map((k) => 124 + k * 12))
		p.stand(
			`forest-${from}`,
			200,
			from + 12,
			canopy(
				crowns.filter(([, y]) => y >= from && y < from + 12),
				from < 158 ? '#5a9150' : from < 202 ? '#4b8449' : '#3f7743'
			)
		);
	if (stage < 3)
		p.scatter(
			'shore-palms',
			200,
			range(8)
				.filter((k) => stage !== 2 || k > 3 || k < 2)
				.map((k) => [128 - k * 1.8, palm(20 + k * 52, 128 - k * 1.8, 0.8 + (k % 3) * 0.08)]),
			{ planted: true }
		);
}

function clearing(p: Picture): void {
	p.land(
		'clearing',
		138,
		path('M120 144Q190 132 262 146L268 226Q190 240 116 228z', '#b69a62') +
			path('M120 144Q190 132 262 146L268 226Q190 240 116 228z', material('ground')),
		190
	);
	p.scatter(
		'stumps',
		176,
		range(16).map((k) => {
			const row = Math.floor(k / 6);
			return [166 + row * 24, at(142 + (k % 6) * 19 + (row % 2) * 6, 166 + row * 24, 0.42, stump(0, 0))];
		})
	);
	p.scatter(
		'tobacco',
		190,
		range(3).map((row) => {
			const y = 172 + row * 24;
			const plants = range(row ? 6 : 4).map((k) => 150 + k * 19 + (row % 2) * 6);
			return [
				y,
				path(
					plants.map((x) => `M${x} ${y}q-7-1-8-5 5-1 8 3 0-6 3-8 3 4 0 8 4-4 8-2-2 4-8 4z`).join(''),
					'#5f9a45'
				) + path(plants.map((x) => `M${x} ${y}q-7-1-8-5 5 0 8 5z`).join(''), '#a5cc74')
			];
		}),
		{ planted: true }
	);
	p.scatter(
		'holetown',
		147,
		[
			[131, hut(136, 131, 0.7, true)],
			[129, hut(160, 129, 0.7, true)]
		],
		{ planted: true }
	);
	p.scatter(
		'settlers',
		218,
		[
			[150, hut(214, 150, 0.9, true)],
			[172, hut(240, 172, 1, true)]
		],
		{ planted: true }
	);
	p.land(
		'labourers',
		214,
		range(4)
			.map(
				(k) =>
					person(151.5 + k * 19, 211, k < 3 ? '#8c8a76' : '#75685c', 0.95, k < 3 ? LIGHT_SKIN : DARK_SKIN, {
						skirt: false,
						hat: k < 3 ? 'brim' : 'none'
					}) + line(`M${154.5 + k * 19} 203l4 8`, '#6b5138', 1)
			)
			.join(''),
		185
	);
}

function fields(p: Picture, stage: number, storm: boolean, rebellion: boolean): void {
	FIELDS.forEach((plot, k) => {
		if (stage === 3 && k > 2) return;
		const [x, y, w, h] = plot;
		const dug = k === 1 && stage >= 9;
		if (storm) p.land(`field-${k}`, y, flattenedCane(plot), x + w / 2);
		else if (dug) p.land(`field-${k}`, y, caneHoles(plot), x + w / 2);
		else if (rebellion && k === 3)
			p.land(
				`field-${k}`,
				y,
				poly([x + 5, y, x + w + 5, y, x + w, y + h, x, y + h], '#4a382a') +
					line(
						range(26)
							.map((i) => `M${x + 3 + i * 3} ${y + 6 + ((i * 7) % 14)}v-5`)
							.join(''),
						'#1f1813',
						1
					),
				x
			);
		else
			p.land(
				`field-${k}`,
				y,
				cane(plot, k % 2 ? '#7fb54a' : '#8fc256', k === 1 ? 14 : k === 4 ? 13 : 9),
				x + w / 2
			);
	});
	if (stage >= 6 && stage < 12) {
		const wide = stage >= 8;
		const d = wide
			? 'M286 178Q299 198 290 214T301 252H286Q290 228 278 214T279 180z'
			: 'M287 180Q293 198 289 214T294 252H288Q286 228 284 214T284 181z';
		p.land(
			'gully',
			183,
			path(d, '#c29263') +
				line(
					wide ? 'M282 182Q289 200 283 214T291 250' : 'M285 184Q288 200 286 214T290 250',
					'#7a5236',
					wide ? 2.2 : 1.2
				) +
				(wide ? line('M279 186l-7-3M291 206l8-3M282 222l-9-2M297 238l8-1', '#c29263', 2) : ''),
			290
		);
	}
	p.land(
		'road',
		121,
		path(
			`M128 119.4H${stage < 11 ? 176 : 202}V122H172Q228 160 230 188T216 262H194Q210 232 212 192T160 122H128z`,
			'#ead8ae'
		) +
			line(
				'M166 122Q221 152 219 192T202 256M169 122Q226 152 225 190T210 256',
				'#c4ab7c',
				0.9,
				'opacity=".8"'
			),
		205
	);
}

function coast(p: Picture, stage: number, hurricane: boolean, storm: boolean): void {
	const count = stage < 4 ? 2 : stage < 8 ? 4 : stage < 11 ? 6 : 9;
	range(count).forEach((k) => {
		if (hurricane && k % 3) return;
		const x = 130 + k * 8;
		const y = 119 - (k % 2) * 2.4;
		p.stand(
			`bridgetown-${k}`,
			x,
			y,
			shell({
				x,
				y,
				w: 6.6,
				h: 6.4,
				roof: 3,
				side: 2,
				wall: stage >= 11 ? ['#e6b9a0', '#f0dfb8', '#d9cdb0'][k % 3] : '#cdb88e',
				tiles: '#8d5945'
			}) +
				windows([
					{ x: x + 1.2, y: y - 4.6, w: 1.4, h: 2 },
					{ x: x + 4, y: y - 4.6, w: 1.4, h: 2 }
				])
		);
	});
	if (stage >= 6)
		p.stand(
			'fort',
			368,
			109,
			cast({ x: 354, y: 108, w: 26, side: 5, length: 5 }) +
				block(354, 108, 26, 10, 5, '#c2b59b') +
				path(
					range(5)
						.map((k) => box(354.6 + k * 5.4, 95.6, 3, 2.8))
						.join(''),
					'#d9cdb4'
				) +
				path(
					range(4)
						.map((k) => box(357 + k * 5.6, 101, 2, 1.8))
						.join(''),
					'#23242b'
				) +
				(hurricane
					? ''
					: line('M367 97V82', '#3a2c20', 1) + path('M367 82q3-1 5 0t5 0v5q-3 1-5 0t-5 0z', '#b3202c'))
		);
	if (stage >= 13)
		p.stand(
			'barracks',
			364,
			119,
			shell({
				x: 338,
				y: 118,
				w: 52,
				h: 9,
				roof: 4,
				side: 5,
				wall: '#c98468',
				tiles: '#7d5a4c',
				texture: 'brick',
				covering: 'slate'
			}) + windows(row(341, 5, 10, 111, 2, 3.4), { round: true, sill: '#efe6d3' })
		);
	if (stage >= 7) {
		const stone = '#e8dec6';
		p.stand(
			`church${hurricane ? '-ruined' : ''}`,
			66,
			141,
			hurricane
				? cast({ x: 52, y: 141, w: 31, side: 3, length: 6 }) +
						path('M52 141V131l4-2 3 3 5-4 4 4 6-2V141z', stone) +
						block(74, 141, 9, 15, 3, stone)
				: cast({ x: 52, y: 141, w: 31, side: 4, length: 10 }) +
						shell({
							shadow: false,
							x: 52,
							y: 141,
							w: 22,
							h: 12,
							roof: 8,
							side: 4,
							wall: stone,
							tiles: '#85766a',
							texture: 'stone',
							covering: 'slate'
						}) +
						windows(row(55, 6, 3, 131, 2.8, 6.4), { round: true, sill: '#fff9ea' }) +
						block(74, 141, 9, 27, 4, stone) +
						path(
							range(3)
								.map((k) => box(74 + k * 3.6, 111.6, 1.8, 2.8))
								.join(''),
							stone
						) +
						windows([{ x: 77, y: 118, w: 3, h: 5 }], { round: true })
		);
	}
	if (stage >= 4) {
		p.scatter(
			'mills-far',
			200,
			[
				[140, windmill(118, 140, 0.45, storm)],
				[130, windmill(306, 130, 0.42, storm)]
			],
			{ planted: true }
		);
		if (stage >= 11)
			p.scatter(
				'mills-new',
				200,
				[
					[142, windmill(388, 142, 0.45, storm)],
					[131, windmill(196, 131, 0.36, storm)],
					[140, windmill(30, 140, 0.42, storm)]
				],
				{ planted: true }
			);
	}
}

function works(p: Picture, stage: number, storm: boolean): void {
	const working = !storm && stage !== 17;
	p.stand(
		'boiling-house',
		268,
		169,
		stack(280, 160, 27) +
			shell({
				x: 251,
				y: 168,
				w: 30,
				h: 14,
				roof: storm ? 1.4 : 10,
				side: 8,
				wall: '#dfd0ab',
				tiles: storm ? '#5b4a3c' : '#7d6a55',
				texture: 'stone',
				covering: 'slate'
			}) +
			(storm ? line('M254 154L262 146M266 154L274 145M279 154L285 147', '#6b5138', 1.2) : '') +
			path(
				range(3)
					.map((k) => `M${254.6 + k * 9} 168v-7q3-4 6 0v7z`)
					.join(''),
				'#3a2c22'
			)
	);
	if (stage >= 8)
		p.stand(
			'still-house',
			296,
			174,
			chimney(300, 162, 18, '#a9593f', 3) +
				shell({
					x: 288,
					y: 173,
					w: 16,
					h: 13,
					roof: storm ? 1.2 : 7,
					side: 5,
					wall: '#cfbc92',
					tiles: storm ? '#5b4a3c' : '#7d6a55',
					texture: 'stone',
					covering: 'slate'
				}) +
				rect(293, 164, 5, 9, '#46372b') +
				path(
					range(4)
						.map((k) => disc(309 + (k % 2) * 4, 172.6 - Math.floor(k / 2) * 3, 1.9))
						.join(''),
					'#8a5a3a'
				)
		);
	p.stand('great-house', 332, 164, greatHouse(stage, storm));
	p.stand('mill', 232, 168, windmill(232, 166, 1.02, storm));
	if (working)
		p.smoke('boiling', smoke(280, 132, 0.95, 0.55) + (stage >= 8 ? smoke(301, 142, 0.4, 0.45) : ''), 280);
	if (stage >= 4) {
		const blown = storm || stage === 9;
		p.stand(
			`palms${blown ? '-blown' : ''}`,
			376,
			166,
			palm(374, 165, 0.95, blown) + palm(392, 167, 1.1, blown)
		);
	}
}

function homes(p: Picture, stage: number, hurricane: boolean, storm: boolean): void {
	const count = [0, 0, 0, 3, 7, 7, 7, 8, 9, 10, 11, 14, 14, 13, 13, 14, 14, 14][stage];
	const wooden = stage >= 15;
	const flat = (k: number): boolean => (hurricane ? k % 4 !== 1 : storm && k % 3 === 0);
	p.land('yards', 195, ellipse(76, 224, 84, 29, '#c4a873', 'opacity=".5"'), 70);
	for (const k of range(count)) {
		const x = 22 + (k % 5) * 25 + Math.floor(k / 5) * 8;
		const y = 204 + Math.floor(k / 5) * 17;
		if (flat(k)) p.land(`home-${k}`, y + 1, hut(x, y, 0.9, wooden, true), x);
		else p.stand(`home-${k}${wooden ? '-wooden' : ''}`, x, y + 1, hut(x, y, 0.9, wooden));
	}
	if (stage >= 10)
		p.land(
			'gardens',
			240,
			path('M4 243H120L124 256H0z', '#8a6440') +
				path(
					range(20)
						.map((k) => disc(8 + (k % 10) * 11.6, 246 + Math.floor(k / 10) * 5, 2.5))
						.join(''),
					'#3f7a3c'
				) +
				path(
					range(20)
						.map((k) => disc(7.4 + (k % 10) * 11.6, 245 + Math.floor(k / 10) * 5, 1.5))
						.join(''),
					'#8fc060'
				),
			62
		);
	if (stage === 13 || stage === 14)
		p.stand(
			'chapel',
			177,
			242,
			shell({
				x: 163,
				y: 241,
				w: 24,
				h: 13,
				roof: 9,
				side: 6,
				wall: '#eadfc6',
				tiles: '#85766a',
				covering: 'slate'
			}) +
				windows(row(166, 14.6, 2, 231, 3.6, 6), { round: true, sill: '#fff9ea' }) +
				rect(172.4, 232, 5.4, 9, '#4a3a2e') +
				path(box(176, 211, 1.4, 8) + box(173.8, 213, 5.8, 1.3), '#4a3a2e')
		);
	if (stage === 15)
		p.land(
			'chapel-rubble',
			240,
			ellipse(177, 240, 20, 3, SHADE, 'opacity=".2"') +
				path('M158 240l5-6 6 3 4-7 7 5 6-4 5 5 4 4z', '#d6c9ac') +
				path('M173 230l7 5 6-4 5 5 4 4H180z', '#a59a80') +
				line('M160 238L176 228M178 239L194 231M168 241L186 236', '#6b5138', 1.4),
			176
		);
	if (stage === 16)
		p.scatter(
			'rebuilding',
			200,
			[
				[316, 164],
				[346, 164],
				[222, 168],
				[66, 206],
				[100, 223]
			].map(([x, y]) => [
				y + 2,
				scaffold(x, y) + person(x - 5, y + 2, '#6b6a72', 0.8, DARK_SKIN, { skirt: false })
			])
		);
}

function people(p: Picture, stage: number): void {
	const work = ['#8a8790', '#6d5a68', '#94826f'];
	/* Most people on the estate are African, or the children of Africans. */
	if ([3, 4, 5, 6, 7, 8, 9, 11, 13, 15].includes(stage))
		p.scatter(
			'field-gang',
			165,
			range(stage === 3 ? 5 : 9).map((k) => {
				const y = (stage >= 9 ? 206 : 211) + (k % 2) * 2;
				return [
					y,
					person(148 + k * 7, y, work[k % 3], 0.88, stage === 3 && k % 2 ? LIGHT_SKIN : DARK_SKIN) +
						line(`M${151 + k * 7} ${y - 7}l5 7`, '#6b5138', 1)
				];
			})
		);
	if (stage >= 4 && stage < 14 && stage !== 10 && stage !== 12)
		p.land(
			'overseer',
			188,
			person(215, 188, '#efe5cd', 1, LIGHT_SKIN, { skirt: false, hat: 'brim' }) +
				line('M217 181l5 4', '#4a3626', 0.8),
			216
		);
	if (stage === 5)
		p.scatter(
			'rebels',
			206,
			range(7).map((k) => {
				const y = 168 + k * 11;
				return [y, person(onRoad(y, 0.7), y, '#b0a88c', 0.92, LIGHT_SKIN, { skirt: false, hat: 'none' })];
			})
		);
	if (stage === 9)
		p.scatter(
			'carriers',
			212,
			range(5).map((k) => {
				const y = 208 + k * 9;
				const x = onRoad(y, 0.3 + (k % 2) * 0.4);
				return [
					y,
					person(x, y, work[k % 3], 0.98, DARK_SKIN, { skirt: true }) +
						path(`M${x - 5} ${y - 16}h10l-2 4.4h-6z`, '#8a6440') +
						ellipse(x, y - 16, 5, 1.4, '#4a3524')
				];
			})
		);
	if (stage === 10)
		p.scatter(
			'to-market',
			207,
			range(8).map((k) => {
				const y = 156 + k * 11;
				const x = onRoad(y, 0.25 + (k % 2) * 0.5);
				const size = 0.78 + k * 0.03;
				return [
					y,
					person(x, y, ['#a5465a', '#5f7f9a', '#3b7a6a'][k % 3], size, DARK_SKIN, { skirt: true }) +
						ellipse(x, y - 14.4 * size, 4, 1.8, '#c79a4e') +
						path(
							disc(x - 1.6, y - 15.6 * size, 1.4) + disc(x + 1.4, y - 15.8 * size, 1.5),
							['#d9622e', '#6f9a3c', '#e2c04a'][k % 3]
						)
				];
			})
		);
	if (stage === 17)
		p.scatter(
			'to-church',
			210,
			range(16).map((k) => {
				const y = 154 + k * 6;
				return [
					y,
					person(
						onRoad(y, 0.22 + (k % 2) * 0.56),
						y,
						['#fbf7ea', '#e9d26a', '#fbf7ea', '#d98fa0', '#9fc7dc'][k % 5],
						0.78 + k * 0.02,
						DARK_SKIN,
						k % 3 === 0 ? { skirt: false, hat: 'tall' } : { skirt: true, hat: 'brim' }
					)
				];
			})
		);
	if (stage === 13)
		p.scatter(
			'children',
			84,
			range(7).map((k) => {
				const y = 240.6 + (k % 2) * 1.4;
				return [y, person(38 + k * 13, y, ['#a5465a', '#8a8790', '#c8a63e'][k % 3], 0.58, DARK_SKIN)];
			})
		);
	if (stage === 15)
		p.scatter(
			'townspeople',
			150,
			range(5).map((k) => {
				const y = 129 + (k % 2) * 3;
				return [
					y,
					person(
						140 + k * 8,
						y,
						['#fbf7ea', '#a5465a', '#e2c04a', '#3b6a8a', '#4a4f58'][k],
						0.8,
						k === 2 ? '#8a5a3e' : DARK_SKIN,
						k % 2 ? { skirt: true } : { skirt: false, hat: 'tall' }
					)
				];
			})
		);
	if (stage === 14) {
		p.scatter('rebellion', 168, [
			...range(12).map((k): Placed => {
				const x = 148 + (k % 6) * 9 + (k > 5 ? 4 : 0);
				const y = 211 + Math.floor(k / 6) * 6;
				return [
					y,
					person(x, y, work[k % 3], 0.98, DARK_SKIN) +
						(k % 2 ? line(`M${x + 3} ${y - 6}l4-13`, '#6b5138', 1) : '')
				];
			}),
			[211, flag(168, 208, '#e6dabd')]
		]);
		p.scatter(
			'garrison-troops',
			218,
			range(6).map((k) => {
				const y = 162 + k * 9;
				return [y, soldier(onRoad(y), y, '#b3202c', 0.86, true)];
			})
		);
		const fires = [
			[336, 186, 0.9],
			[358, 190, 1.1],
			[384, 186, 1],
			[56, 162, 0.8]
		];
		p.scatter(
			'fires',
			360,
			fires.map(([x, y, scale]) => [y, flames(x, y, scale * 1.15)])
		);
		p.smoke(
			'fire-smoke',
			fires.map(([x, y, scale]) => smoke(x + 2, y - 18, 1.3 * scale, 0.75)).join(''),
			360
		);
	}
}

/** What is growing where the reader stands: forest, then a cleared bank, then an estate wall. */
function foreground(p: Picture, stage: number): void {
	const leaf = (x: number, y: number, turn: number, size: number, colour: string): string =>
		at(
			x,
			y,
			size,
			path('M0 0Q-9-16 0-34Q9-16 0 0z', colour) +
				path('M0 0Q9-16 0-34z', dark(colour, 0.28)) +
				line('M0 0V-32M0-8L-4-13M0-14L-4.6-20M0-20L-3.4-25', lit(colour, 0.4), 0.6),
			turn
		);
	if (stage < 3)
		p.near(
			'undergrowth',
			258,
			[
				[250, -34, 0.8],
				[262, 8, 0.95],
				[276, 38, 0.8],
				[330, -30, 1],
				[346, 2, 1.25],
				[362, 32, 1.05],
				[384, -14, 1.2],
				[398, 20, 1.1]
			]
				.map(([x, turn, size], k) => leaf(x, 256, turn, size, ['#3f7a3f', '#5a9648', '#4a8a4a'][k % 3]))
				.join('') +
				(stage < 2
					? [
							[16, -24, 1],
							[30, 8, 1.2],
							[46, 36, 0.9]
						]
							.map(([x, turn, size], k) => leaf(x, 257, turn, size, ['#4a8a4a', '#3f7a3f', '#5a9648'][k]))
							.join('')
					: ''),
			320,
			258
		);
	else if (stage === 3) {
		p.land('undergrowth', 244, grass(300, 400, 244, 50, '#7fa84c', 12), 350);
		p.scatter(
			'felled',
			350,
			[
				[252, stump(352, 252, 0.9)],
				[247, stump(384, 247, 0.7)],
				[249, stump(326, 249, 0.6)]
			],
			{ planted: true }
		);
	} else
		p.near(
			'estate-wall',
			257,
			grass(300, 400, 240, 30, '#7fa84c', 6) + dryWall(310, 257, 92, '#d3c6a8'),
			350,
			259
		);
	if (stage === 3) p.land('ox', 172, beast(304, 172, '#8a4b32', 0.7), 304);
}

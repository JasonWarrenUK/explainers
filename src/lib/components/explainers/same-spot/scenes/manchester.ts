/**
 * Manchester across the Irwell, from the Salford bank.
 *
 * `stage` counts from the Restoration: 0 is 1660, -11 is 1485 and 13 is 1834.
 */
import { beast, brickHouse, circle, clouds, path, person, rect, smoke, tree } from './primitives';

const timberHouse = (x: number, y: number, w = 22, h = 26): string =>
	rect(x, y - h, w, h, '#f1ead9') +
	path(`M${x - 3} ${y - h}L${x + w / 2} ${y - h - 14}L${x + w + 3} ${y - h}z`, '#5a4334') +
	path(
		`M${x} ${y - h / 2}H${x + w}M${x + w / 3} ${y - h}V${y}M${x + (w * 2) / 3} ${y - h}V${y}M${x} ${y - h}V${y}M${x + w} ${y - h}V${y}M${x} ${y - h}l${w / 3} ${h / 2}`,
		'none',
		'stroke="#3a2a20" stroke-width="1.7"'
	) +
	rect(x + w / 2 - 2.5, y - 8, 5, 8, '#3a2a20');

type MillPlot = [x: number, y: number, w: number, h: number];

const cottonMill = ([x, y, w, h]: MillPlot, lit: boolean): string => {
	let art =
		rect(x + w - 3, y - h - 28, 7, h + 28, '#7a3b2e') +
		smoke(x + w, y - h - 28, 1.1, 0.5) +
		rect(x, y - h, w, h, '#94452f') +
		rect(x - 1, y - h - 3, w + 2, 3, '#57555d');
	for (let r = 0; r < Math.floor(h / 8); r++)
		for (let c = 0; c < Math.floor((w - 3) / 6); c++)
			art += rect(x + 3 + c * 6, y - h + 3 + r * 8, 3, 4.5, lit ? '#ffd66b' : '#dfe6e8');
	return art;
};

/** Tenter frames: cloth stretched out to dry. */
const frames = (): string =>
	[
		[334, 130],
		[362, 134]
	]
		.map(
			([x, y]) =>
				rect(x, y - 8, 1.4, 12, '#5b452f') +
				rect(x + 12, y - 8, 1.4, 12, '#5b452f') +
				rect(x + 24, y - 8, 1.4, 12, '#5b452f') +
				path(`M${x} ${y - 7}q6 2 12 0 6 2 13 0v7q-7 2-13 0-6 2-12 0z`, '#f6f0df')
		)
		.join('');

export function manchester(stage: number): string {
	let art = '';
	/* Counting stops from 1660 on, with everything earlier held at 0. */
	const late = Math.max(stage, 0);
	const sk = [
		'#bfdcea',
		'#bfdcea',
		'#bfdcea',
		'#bfdcea',
		'#bfdcea',
		'#bfdcea',
		'#bfdcea',
		'#bcd3dd',
		'#b9ccd4',
		'#aeb7b8',
		'#a3a9a9',
		'#9b9f9e',
		'#949694',
		'#8a8a8c'
	][late];
	art +=
		rect(
			-500,
			-600,
			1400,
			850,
			{ '-5': '#b9c2c4', '-4': '#cfc9b2', '-2': '#d3bfae', 13: '#59607a' }[stage] || sk
		) +
		(late < 8 && ![-5, -4, -2].includes(stage) ? clouds() : '') +
		path('M0 100Q70 74 160 90T300 80T400 88V150H0z', late > 8 ? '#8f9a93' : '#9fb7a6') +
		path('M0 122Q180 104 400 118V190H0z', late > 8 ? '#94a07c' : '#9cc27a');
	if (late < 9) for (let k = 0; k < 7; k++) art += tree(150 + k * 40, 124 - (k % 3) * 3, 0.6);
	if (late < 9)
		art += path(
			'M200 118L230 150M290 112L310 150M350 114L380 150',
			'none',
			'stroke="#5d8242" stroke-width="1.6"'
		);
	if ((stage >= -10 && stage <= -5) || (stage >= 4 && stage < 8 && stage != 6 && stage != 7)) art += frames();
	if (stage == -2) art += [316, 332, 348].map((x) => path(`M${x - 7} 142l7-9 7 9z`, '#8a7a5a')).join('');
	if (late < 4 && (stage == -11 || (stage >= -3 && stage != -2)))
		art += beast(338, 140, '#8a4b32', 0.6) + beast(366, 134, '#e8e3d6', 0.6);

	if (late >= 7) {
		const o = [0.12, 0.2, 0.38, 0.45, 0.5, 0.58, 0.6][late - 7];
		[
			[0, 18],
			[14, 40],
			[-10, 64]
		].forEach(
			(a) =>
				(art += path(
					`M0 ${a[1] + 8}q50 ${-14 + a[0]} 100 0t100 0 100 0 100 0V${a[1] + 30}q-50 ${12 + a[0] / 2} -100 0t-100 0-100 0-100 0z`,
					'#5e5c60',
					`opacity="${o * 0.6}"`
				))
		);
	}
	const mills: MillPlot[] = [
			[284, 134, 40, 40],
			[330, 134, 36, 34],
			[236, 134, 38, 46],
			[190, 134, 38, 36],
			[146, 134, 36, 42],
			[352, 142, 40, 46],
			[210, 142, 42, 44],
			[52, 138, 34, 34],
			[14, 140, 34, 42]
		],
		millCount = [0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 6, 7, 9, 9][late];
	for (let k = 0; k < millCount; k++) art += cottonMill(mills[k], late >= 10);
	// back row
	const back = [0, 0, 0, 1, 3, 4, 6, 7, 9, 11, 11, 11, 11, 11][late];
	for (let k = 0; k < (late == 10 ? 6 : back); k++)
		art += brickHouse(142 + k * 23, 158, 22, late >= 8 ? 24 : 20, k % 2 ? '#a94f3b' : '#bb6048');
	if (late == 6 || late == 7 || (late >= 8 && late < 9))
		art +=
			rect(318, 130, 40, 24, '#cf7a5c') +
			path('M316 130L338 120 360 130z', '#57555d') +
			[322, 330, 344, 352].map((x) => rect(x, 135, 4, 6, '#f0e9da')).join('');
	// church
	art +=
		rect(118, 134, 46, 34, '#b58f78') +
		rect(116, 130, 50, 5, '#7f6354') +
		[124, 136, 148].map((x) => path(`M${x} 160v-14q4-7 8 0v14z`, '#4a4048')).join('') +
		rect(94, 102, 26, 66, '#c49d84') +
		[94, 102, 110, 116].map((x) => rect(x, 96, 4, 7, '#c49d84')).join('') +
		rect(113, 102, 7, 66, '#a37e69') +
		path('M101 126v-12q4-6 8 0v12z', '#4a4048');
	art +=
		rect(60, 148, 32, 20, '#b9937c') +
		path('M58 148L63 142H89L94 148z', '#7f6354') +
		[65, 73, 81].map((x) => rect(x, 154, 3, 6, '#4a4048')).join('');
	if (stage == -11)
		art +=
			[90, 98, 106, 114, 122].map((x) => rect(x, 88, 1.2, 80, '#8a6a48')).join('') +
			[100, 116, 132, 148].map((y) => rect(88, y, 38, 1.4, '#8a6a48')).join('');
	if (stage >= -10)
		art +=
			rect(140, 166, 18, 16, '#c4a184') +
			path('M138 166L149 156 160 166z', '#5a4334') +
			rect(147, 173, 4, 9, '#3a2a20');
	if (late >= 3)
		art +=
			rect(243, 112, 15, 50, '#c98d72') +
			rect(241, 109, 19, 4, '#efe4d2') +
			(late < 8
				? path('M243 109Q250 94 258 109z', '#7d8a86') + rect(249.5, 92, 2, 9, '#7d8a86')
				: rect(244, 104, 13, 6, '#c98d72')) +
			path('M247 126v-7q3-5 7 0v7z', '#4a4048') +
			rect(258, 136, 28, 26, '#c98d72') +
			[262, 270, 278].map((x) => path(`M${x} 152v-8q2-4 5 0v8z`, '#4a4048')).join('');
	// front row
	const bn = [0, 0, 2, 3, 4, 5, 6, 7, 8, 8, 8, 8, 8, 8][late];
	const tn = [4, 4, 5, 5, 5, 6, 6, 6, 7, 7, 8][stage + 11] || 8;
	for (let k = 0; k < tn; k++) {
		const x = 166 + k * 23;
		if ((late >= 12 || late == 10) && k >= 5) continue;
		art +=
			k == 4 && (stage == 10 || stage >= 12)
				? timberHouse(x, 182, 21, 26)
				: k >= 8 - bn
					? brickHouse(x, 182, 22, late >= 8 ? 32 : 26)
					: timberHouse(x, 182, 21, 22);
	}
	if (stage == 1 || stage == 0)
		art +=
			rect(344, 164, 30, 18, '#7d6043') +
			path('M340 165L347 152H371L378 165z', '#a88647') +
			rect(354, 169, 9, 13, late ? '#1f1712' : '#6a5038') +
			(late ? person(350, 188) + person(368, 188, '#6a4a3a') : '');
	if (late >= 2 && late < 7)
		art +=
			rect(344, 160, 28, 22, '#d8c9ac') +
			path('M340 160H376L370 148H346z', '#6a5a52') +
			[348, 362].map((x) => path(`M${x} 174v-8q3-4 6 0v8z`, '#3d4a52')).join('');
	if (late == 5)
		art +=
			rect(210, 156, 26, 26, '#e4d3b0') +
			path('M207 156L223 147 239 156z', '#57555d') +
			[212, 218, 226, 232].map((x) => rect(x, 158, 2, 24, '#fff')).join('');

	if (late >= 7 && late < 12 && late != 10)
		art +=
			rect(340, 150, 34, 34, '#8f4a37') +
			path('M338 150L357 139 376 150z', '#4b4a52') +
			[0, 1, 2]
				.map((r) => [345, 354, 363].map((x) => rect(x, 155 + r * 9, 5, 5, '#2f3b43')).join(''))
				.join('');
	if (late == 11)
		art +=
			[0, 1, 2, 3].map((k) => path(`M${280 + k * 14} 158v-10l14-6v16z`, '#5d6a72')).join('') +
			rect(280, 158, 56, 8, '#94452f');
	// bank, river
	art +=
		path('M0 180Q60 172 120 178L400 182V206H0z', '#b06a4e') +
		path('M0 188H400V200H0z', '#96563f') +
		rect(0, 198, 400, 52, late > 10 ? '#5d5b4c' : late > 8 ? '#6b7a74' : '#6da3b8') +
		[0, 1, 2, 3, 4, 5]
			.map((k) => rect(30 + k * 62, 212 + (k % 3) * 11, 34, 1.6, '#fff', 'opacity=".35"'))
			.join('');
	art +=
		path('M0 180H66V206H60q-2-15-11-15t-11 15h-6q-2-15-11-15T10 206H0z', '#c8b9a0') +
		rect(0, 176, 68, 5, '#ddd0b8');
	if (stage == 13)
		art +=
			rect(20, 172, 26, 36, '#5d5b4c') +
			[4, 14, 24, 34, 44, 54].map((x) => rect(x, 160, 1.6, 46, '#8a6a48')).join('') +
			[164, 176, 190].map((y) => rect(2, y, 60, 1.6, '#8a6a48')).join('');
	if (late >= 5)
		art +=
			rect(286, 194, 64, 7, '#d6c6a4') +
			(late < 12
				? path('M292 206h34l-5 9h-24z', '#6a4a30') +
					rect(308, 186, 1.8, 20, '#3a2a20') +
					path('M310 188l14 14h-14z', '#efe4d2')
				: '');
	if (late >= 7 && late < 12 && late != 10)
		art +=
			path('M375 200L383 156H399L404 200z', '#c2b498') +
			path('M379 202L386 157H396L404 202z', '#4b7d92') +
			path('M381 190h17l-2 6h-13z', '#3a2a20') +
			path('M383 190q3-5 6 0 3-5 7 0z', '#1b1b1e') +
			path('M386 170h10l-1.4 4h-7z', '#3a2a20') +
			path('M388 170q3-4 6 0z', '#1b1b1e');
	if (late == 7) art += [163, 209, 255, 320].map((x, k) => smoke(x, 136 - (k % 2) * 3, 0.75, 0.5)).join('');
	if (late >= 10)
		[150, 214, 278].forEach(
			(x) =>
				(art +=
					rect(x, 176, 1.6, 18, '#1b1f24') +
					circle(x + 0.8, 174, 8, '#ffe08a', 'opacity=".45"') +
					circle(x + 0.8, 174, 3, '#ffd34d'))
		);
	if (late == 10) {
		art +=
			path('M284 146H400V190H284z', '#a9a878') +
			path('M284 146H400V151H284z', '#8f8e66') +
			rect(312, 152, 20, 6, '#6b4a2e') +
			[316, 322, 328].map((x) => person(x, 152, '#1f1f24', 0.6)).join('') +
			[296, 306, 338, 348]
				.map(
					(x, k) =>
						rect(x, 140, 1.3, 26, '#3a2a20') +
						rect(x + 1, 140, 14, 8, ['#2f7a4a', '#b3202c', '#fff', '#2f5a7a'][k])
				)
				.join('');
		for (let r = 0; r < 5; r++)
			for (let k = 0; k < 11; k++)
				art += person(
					289 + k * 6.6 + (r % 2) * 3,
					163 + r * 5.6,
					['#3b3f52', '#6a4a3a', '#e8e3d6', '#7a3f55', '#5a6a7a'][(k * 3 + r) % 5],
					0.62
				);
		for (let k = 0; k < 4; k++)
			art +=
				person(376 + (k % 2) * 13, 160 + k * 8, '#24407a', 0.7) +
				beast(376 + (k % 2) * 13, 166 + k * 8, '#54402e', 0.8) +
				rect(369 + (k % 2) * 13, 145 + k * 8, 1, 9, '#fff');
	}
	if (late == 11)
		art +=
			rect(30, 156, 34, 15, '#c79a2e', 'rx="2"') +
			[33, 41, 49, 57].map((x) => rect(x, 159, 5, 5, '#dfe6e8')).join('') +
			circle(37, 173, 4, '#1b1f24') +
			circle(57, 173, 4, '#1b1f24') +
			beast(18, 174, '#54402e', 0.8);
	if (late >= 12) {
		art +=
			rect(266, 170, 134, 26, '#b0866c') +
			[0, 1, 2, 3, 4]
				.map((k) => path(`M${272 + k * 26} 200v-12q9-14 18 0v12z`, late > 8 ? '#5a4a42' : '#fff'))
				.join('') +
			rect(264, 166, 136, 5, '#d3b79c') +
			rect(292, 155, 16, 9, '#2b5a3b', 'rx="2"') +
			rect(294, 146, 3.5, 10, '#1b1f24') +
			smoke(296, 146, 0.7, 0.7) +
			[312, 332, 352].map((x) => rect(x, 156, 18, 8, '#c79a2e')).join('') +
			[295, 304, 316, 326, 336, 346, 356, 366].map((x) => circle(x, 165, 2.3, '#1b1f24')).join('');
	}
	if (stage == -10 || stage == -4 || stage == -3)
		art +=
			beast(206, 193, '#54402e', 0.9) +
			rect(200, 180, 12, 6, '#e8dcc0') +
			beast(232, 193, '#54402e', 0.9) +
			rect(226, 180, 12, 6, '#e8dcc0');

	if (stage == -6)
		art +=
			person(212, 192, '#1f1f24', 1.1) + rect(216, 184, 16, 3, '#efe4d2') + person(236, 192, '#6a4a3a', 1);

	if (stage == -2)
		art +=
			rect(56, 164, 5, 16, '#5b452f') +
			rect(48, 168, 20, 3, '#5b452f') +
			rect(48, 174, 20, 3, '#5b452f') +
			path('M70 250Q170 214 270 250z', '#8aa56a') +
			[140, 176].map((x) => rect(x, 232, 18, 5, '#2b2622') + circle(x + 6, 238, 4.5, '#5b452f')).join('') +
			[126, 164, 200, 214].map((x) => person(x, 244, '#24407a', 1.2)).join('') +
			smoke(196, 228, 1, 0.5);
	for (let k = 0; k < (late > 8 ? 7 : 3); k++)
		art += person(172 + k * 13, 190, ['#3b3f52', '#6a4a3a', '#7a3f55'][k % 3], 0.75);

	const cart = (x: number, y: number, load: string): string =>
		rect(x, y - 9, 20, 8, '#6b4a2e') +
		rect(x + 2, y - 15, 7, 6, load) +
		rect(x + 10, y - 14, 8, 5, '#e8dcc0') +
		circle(x + 4, y, 4, '#3a2a20') +
		circle(x + 16, y, 4, '#3a2a20') +
		beast(x - 10, y + 3, '#54402e', 1);
	const flag = (x: number, y: number, colour: string): string =>
		rect(x, y - 26, 1.2, 26, '#3a2a20') + rect(x + 1.2, y - 26, 10, 7, colour);
	if (stage == -9)
		for (let k = 0; k < 6; k++)
			art +=
				path(`M${188 + k * 24} 184l11-9 11 9z`, ['#b3202c', '#e8dcc0', '#2f5a7a'][k % 3]) +
				rect(190 + k * 24, 184, 1.4, 10, '#3a2a20') +
				rect(207 + k * 24, 184, 1.4, 10, '#3a2a20') +
				rect(192 + k * 24, 188, 14, 3, '#8a6a48') +
				person(199 + k * 24, 197, ['#7a3f55', '#3b3f52', '#6a4a3a'][k % 3], 1);
	if (stage == -8)
		art +=
			cart(22, 178, '#e2c04a') +
			cart(66, 180, '#c9ccd0') +
			person(96, 184, '#1f1f24', 1) +
			person(106, 184, '#6a4a3a', 1);
	if (stage > 2 && stage <= 11 && stage != 10) art += timberHouse(281, 182, 20, 25);
	if (stage >= -8 && stage <= 2)
		art +=
			rect(264, 142, 30, 40, '#f1ead9') +
			path('M260 142L279 124 298 142z', '#5a4334') +
			path(
				'M264 155H294M264 168H294M274 142V182M284 142V182M264 142V182M294 142V182',
				'none',
				'stroke="#3a2a20" stroke-width="1.8"'
			);
	if (stage == -7) {
		art += rect(105.5, 80, 2.4, 18, '#e2c04a') + rect(101, 85, 11.5, 2.4, '#e2c04a');
		for (let k = 0; k < 9; k++) art += person(74 + k * 8, 184 + (k % 2) * 2, '#fff', 1.1);
		art += flag(78, 180, '#b3202c') + flag(100, 180, '#e2c04a') + flag(122, 182, '#2f5a7a');
		for (let k = 0; k < 9; k++)
			art += rect(28 + (k % 5) * 6 + (k > 4 ? 3 : 0), 156 + (k > 4 ? 8 : 0), 3, 6, '#efece2');
	}
	if (stage == -6)
		art +=
			rect(206, 184, 34, 4, '#6b4a2e') +
			rect(208, 188, 2, 8, '#6b4a2e') +
			rect(236, 188, 2, 8, '#6b4a2e') +
			['#b3202c', '#2f5a7a', '#efe4d2', '#6f9a4c'].map((f, k) => rect(208 + k * 8, 179, 7, 5, f)).join('') +
			[0, 1, 2, 3]
				.map((k) =>
					rect(250 + k * 12, 188 - (k % 2) * 4, 11, 6, ['#efe4d2', '#2f5a7a', '#b3202c', '#c8a63e'][k])
				)
				.join('');
	if (stage == -5) {
		for (let k = 0; k < 12; k++)
			art +=
				person(6 + k * 15, 178 + (k > 4 ? Math.min(12, (k - 4) * 3) : 0), '#a8402b', 1.15) +
				rect(9 + k * 15, 154 + (k > 4 ? Math.min(12, (k - 4) * 3) : 0), 1.1, 22, '#3a2a20');
		art += flag(30, 176, '#fff');
	}
	if (stage == -4) {
		art += [318, 340, 362, 386]
			.map(
				(x, k) =>
					path(`M${x - 12} ${146 - (k % 2) * 8}l12-15 12 15z`, '#8a7a5a') +
					rect(x - 3, 139 - (k % 2) * 8, 6, 7, '#3a2f24') +
					smoke(x + 4, 130 - (k % 2) * 8, 0.6, 0.45)
			)
			.join('');
		for (let k = 0; k < 14; k++) art += rect(304 + k * 7, 150 + (k % 2) * 3, 5, 2, '#7b5a3a');
	}
	if (stage == -3)
		art +=
			timberHouse(299, 182, 30, 42) +
			timberHouse(332, 182, 30, 42) +
			[303, 312, 321, 336, 345, 354].map((x) => rect(x, 148, 5, 8, '#5f7f93')).join('') +
			cart(214, 194, '#e8dcc0');
	if (stage == -1)
		for (let k = 0; k < 11; k++) art += person(72 + k * 6.5, 184 + (k % 2) * 3, '#2a4f9c', 0.85);
	if (stage == 0) {
		for (let k = 0; k < 18; k++)
			if (k < 2 || k > 4)
				art += person(
					170 + k * 11,
					193 + (k % 2) * 3,
					['#b3202c', '#2f5a7a', '#c8a63e', '#7a3f55'][k % 4],
					1
				);
		for (let k = 0; k < 30; k++)
			art += path(
				`M${164 + k * 6.4} ${150 + Math.abs((k % 10) - 5) * -1.2 + 6}h5l-2.5 6z`,
				['#b3202c', '#fff', '#2f5a7a'][k % 3]
			);
		art +=
			rect(206, 176, 10, 16, '#c9c3b2') +
			path('M206 180q-6 2-7 12h3q1-7 4-9z', '#8e1f3f') +
			flag(108, 102, '#b3202c');
	}
	if (stage == 1) {
		for (let k = 0; k < 5; k++)
			art +=
				beast(206 + k * 22, 121 - (k % 2) * 3, ['#8a4b32', '#54402e', '#d8cbb0'][k % 3], 0.75) +
				person(206 + k * 22, 115 - (k % 2) * 3, ['#b3202c', '#2f5a7a', '#c8a63e'][k % 3], 0.55);
		art += flag(322, 122, '#b3202c');
		for (let k = 0; k < 11; k++)
			art += person(330 + k * 6, 190 + (k % 3) * 3, ['#3b3f52', '#4a4f58', '#6a4a3a'][k % 3], 1);
	}
	if (stage == 3)
		art +=
			path('M262 183h84v9h-84z', '#eadcbd') +
			[270, 300, 336].map((x) => tree(x, 190, 0.8)).join('') +
			(
				[
					[280, '#7a3f55'],
					[288, '#2f4a6b'],
					[312, '#b3202c'],
					[320, '#3b3f52'],
					[328, '#c8a63e']
				] as [x: number, clothes: string][]
			)
				.map(([x, clothes]) => person(x, 191, clothes, 1.05))
				.join('');
	if (stage == 4) {
		for (let k = 0; k < 14; k++)
			art += person(306 + k * 6.5, 190 + (k % 3) * 3, ['#6a4a3a', '#3b3f52', '#7a3f55'][k % 3], 1.05);
		art +=
			smoke(356, 152, 0.7, 0.5) +
			rect(347, 165, 8, 10, '#1b1b1e') +
			rect(361, 165, 8, 10, '#1b1b1e') +
			flag(320, 186, '#fff');
	}
	if (stage == 13) {
		art += rect(-500, -600, 1400, 850, '#141a38', 'opacity=".45"');
		/* Which mill is in front at this point: only its windows are lit. */
		const millAt = (X: number, Y: number): number => {
			let t = -1;
			mills.slice(0, millCount).forEach((m, k) => {
				if (X >= m[0] - 1 && X <= m[0] + m[2] + 4 && Y >= m[1] - m[3] - 3 && Y <= m[1]) t = k;
			});
			return t;
		};
		for (let k = 0; k < millCount; k++) {
			const [x, y, w, h] = mills[k];
			for (let r = 0; r < Math.floor(h / 8); r++)
				for (let c = 0; c < Math.floor((w - 3) / 6); c++) {
					const X = x + 3 + c * 6,
						Y = y - h + 3 + r * 8;
					if (Y < (x < 100 ? 132 : 120) && millAt(X + 1.5, Y + 2) == k && !(X > 238 && X < 262 && Y > 86))
						art += rect(X, Y, 3.4, 4.8, '#ffd66b');
				}
		}
		art += [150, 214, 278]
			.map((x) => circle(x + 0.8, 174, 13, '#ffe08a', 'opacity=".35"') + circle(x + 0.8, 174, 3.4, '#fff1b8'))
			.join('');
		for (let k = 0; k < 12; k++)
			art += person(150 + k * 9, 192 + (k % 2) * 3, ['#2a2d3a', '#3a2f33'][k % 2], 1);
	}
	return art;
}

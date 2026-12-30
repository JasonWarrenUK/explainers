/**
 * The English village, looking north across the fields from a low hill.
 *
 * `stage` counts from the Restoration: 0 is 1660, -11 is 1485 and 13 is 1834.
 * One hill clip serves every copy on the page, since the shape never changes.
 */
import { beast, circle, clouds, path, person, rect, smoke, tree } from './primitives';

type Flag = boolean | number;

const cottage = (x: number, y: number, s = 1, brick: Flag = 0, smokeHole: Flag = 0): string =>
	`<g transform="translate(${x} ${y}) scale(${s})">${rect(-14, -13, 28, 13, brick ? '#a9523d' : '#e9dfc6')}${brick ? path('M-16-13L-12-23H12L16-13z', '#5d5a62') : path('M-17-11Q-14-25 0-25T17-11Q0-14-17-11z', '#b08d4c')}${smokeHole ? smoke(0, -24, 0.45, 0.35) : rect(6, -29, 5, 8, brick ? '#7d3a2c' : '#a5644c')}${rect(-3, -9, 6, 9, '#54402e')}${rect(-11, -9, 5, 5, smokeHole ? '#6b4f35' : '#5f8299')}${rect(6, -9, 5, 5, smokeHole ? '#6b4f35' : '#5f8299')}</g>`;

export function village(stage: number): string {
	const enclosed = stage >= 8,
		wartime = stage == 9,
		big = stage >= 4,
		wet = [2, 10, -7, -5].includes(stage),
		smokeHoles = stage < -6;
	let art = '';
	art += rect(-500, -600, 1400, 850, wet ? '#c3ccd0' : stage == 12 ? '#e3b58d' : '#bfdcea');
	if (!wet && stage != 12) art += clouds();
	art += path('M0 92Q80 58 190 76T400 62V170H0z', wet ? '#a9b79c' : '#a9c49a');
	// far hill: wood, house, workhouse
	if (big) {
		art += path('M276 101Q306 68 346 67T400 74V104H276z', '#8fb872');
		art +=
			rect(320, 62, 36, 16, '#e8dcc0') +
			path('M317 62L338 53 359 62z', stage >= 10 ? '#f2ead6' : '#8d8b8e') +
			[324, 331, 342, 349].map((x) => rect(x, 66, 3, 5, '#4c5a62')).join('') +
			rect(336, 68, 4, 10, '#54402e');
		if (stage >= 10) art += [327, 333, 341, 347].map((x) => rect(x, 62, 1.6, 16, '#fff')).join('');
	}
	for (let k = 0; k < (big ? 5 : 8); k++)
		art += tree(big ? 368 + k * 8 : 322 + k * 10, 88 - (k % 2) * 4, 0.9);
	if (big) art += path('M362 96L400 92', 'none', 'stroke="#6b5138" stroke-width="2" stroke-dasharray="3 2"');
	if (wartime)
		art +=
			path('M190 77Q250 90 300 82V106H190z', '#ecc84f') +
			path(
				'M206 82V100M224 86V100M242 88V100M260 88V100M278 86V100',
				'none',
				'stroke="#d3b350" stroke-width="2"'
			);
	const hill = 'M0 108Q110 82 230 100T400 94V168H0z';
	art += `<clipPath id="same-spot-hill"><path d="${hill}"/></clipPath><g clip-path="url(#same-spot-hill)">`;
	const w = wet ? ['#b5ac7a', '#a6a070', '#97a077', '#8f8564'] : ['#e3c768', '#d3b350', '#a3bd6a', '#b9925e'];
	if (!enclosed) {
		art += rect(0, 70, 400, 100, w[2]);
		for (let k = 0; k < 18; k++)
			art += path(
				`M${-20 + k * 9} 170Q${k * 9 + 2} 130 ${14 + k * 9} 76h5Q${k * 9 + 9} 130 ${-13 + k * 9} 170z`,
				w[k % 3 ? 0 : 1]
			);
		for (let k = 0; k < 9; k++)
			art += path(
				`M150 ${94 + k * 8}Q210 ${88 + k * 8} 278 ${99 + k * 8}v4Q210 ${92 + k * 8} 150 ${98 + k * 8}z`,
				stage == 0 || stage > 4 ? w[3] : w[k % 2 ? 3 : 1]
			);
		for (let k = 0; k < 16; k++)
			art += path(
				`M${276 + k * 10} 170Q${270 + k * 10} 130 ${284 + k * 10} 76h5Q${277 + k * 10} 130 ${282 + k * 10} 170z`,
				w[k % 4 == 0 ? 2 : k % 2]
			);
		if (stage >= -10) {
			art +=
				rect(0, 92, 74, 28, '#7fb060') +
				path(
					stage == -4 ? 'M0 119H20M52 119H74V92' : 'M0 119H74V92',
					'none',
					'stroke="#2f5a2c" stroke-width="4"'
				);
			[
				[14, 108],
				[30, 112],
				[42, 104],
				[60, 110],
				[22, 101]
			].forEach(
				(a) => (art += circle(a[0], a[1], 3.6, '#f2efe6') + circle(a[0] + 3.4, a[1] - 1.4, 1.6, '#3a3734'))
			);
		}
	} else {
		const g = ['#93b765', '#a9c578', '#7fa857', '#b6cc86'],
			c = wartime
				? ['#ecc84f', '#e3bd45', '#a9c578', '#f0d066']
				: stage == 10
					? ['#a39a6b', '#93b765', '#978d62', '#8ba36a']
					: ['#93b765', '#dcc05e', '#a9c578', '#7fa857'];
		const F = [
			[0, 70, 74, 60],
			[76, 70, 84, 42],
			[76, 114, 84, 56],
			[0, 132, 74, 40],
			[162, 70, 72, 40],
			[162, 112, 72, 58],
			[236, 70, 80, 54],
			[236, 126, 80, 44],
			[318, 70, 82, 42],
			[318, 114, 82, 56]
		];
		F.forEach((f, k) => (art += rect(f[0], f[1], f[2], f[3], stage == 8 ? g[k % 4] : c[k % 4])));
		F.forEach((f, k) => {
			art += rect(f[0] + f[2], f[1], 3, f[3], '#3f6535') + rect(f[0], f[1] + f[3], f[2], 2.6, '#3f6535');
		});
	}
	if (wet && stage != 10)
		for (let k = 0; k < 26; k++)
			art += path(
				`M${(k * 31) % 400} ${104 + ((k * 17) % 46)}q7-5 15 1`,
				'none',
				'stroke="#7a7048" stroke-width="2"'
			);
	art += '</g>';
	if (stage == -2)
		art +=
			beast(302, 138, '#8a4b32', 0.9) +
			beast(318, 139, '#d8cbb0', 0.9) +
			path('M294 134L282 138M284 138l-6 5', 'none', 'stroke="#4a3626" stroke-width="1.8"') +
			person(277, 142, '#6a4a3a', 0.8);
	if (enclosed) {
		const sz = [0.35, 0.5, 0.65, 0.8, 0.95, 1.15][stage - 8];
		[
			[60, 112],
			[76, 140],
			[128, 113],
			[150, 126],
			[172, 112],
			[236, 120],
			[290, 125],
			[318, 128],
			[386, 114]
		].forEach((a) => (art += tree(a[0], a[1], sz)));
		art +=
			path('M-5 137Q190 128 405 139v4.5Q190 132.5 -5 141.5z', '#5e94a8') + rect(178, 127, 18, 4, '#8a2f25');
		art += cottage(108, 132, 0.66, 1);
		if (stage >= 9) art += cottage(122, 132, 0.52, 1);
	}
	if (stage <= -10)
		art +=
			rect(126, 66, 34, 14, '#d8cbb0') +
			path('M124 66L143 57 162 66z', '#77737a') +
			rect(158, 48, 11, 32, '#d8cbb0') +
			[158, 162, 166].map((x) => rect(x, 45, 2.4, 4, '#d8cbb0')).join('') +
			[130, 138, 146].map((x) => rect(x, 70, 3, 7, '#4a4650')).join('');
	else
		art +=
			rect(128, 72, 5, 8, '#c4b79c') +
			rect(137, 68, 4, 12, '#c4b79c') +
			rect(146, 74, 8, 6, '#c4b79c') +
			path('M158 80V58l4-4 2 8 5-3v21z', '#c4b79c');
	if (stage == -5)
		art +=
			rect(59, 66, 2, 14, '#5b452f') +
			path('M54 66q2-12 6-15 5 6 6 15z', '#f0762b') +
			smoke(60, 52, 0.9, 0.5);
	if (stage == 13) {
		art +=
			'<g transform="translate(23 38) scale(.56)">' +
			rect(22, 72, 60, 18, '#9c6a55') +
			rect(46, 64, 12, 26, '#8a5a47') +
			path('M18 72H86L82 66H22z', '#55525a') +
			[26, 34, 62, 70].map((x) => rect(x, 77, 4, 6, '#2f3b43')).join('') +
			'</g>';
	}
	art += path('M0 158Q200 146 400 156V250H0z', wet ? '#8ea37a' : '#8db56c');
	// church
	art +=
		rect(212, 128, 38, 24, '#c9c3b2') +
		path('M209 128H253L247 117H215z', '#77737a') +
		rect(190, 106, 24, 46, '#d8d2c1') +
		[190, 197, 204, 210].map((x) => rect(x, 102, 4, 5, '#d8d2c1')).join('') +
		rect(208, 106, 6, 46, '#b5ae9d') +
		rect(199, 113, 5, 8, '#4a4650') +
		rect(220, 134, 4, 9, '#4a4650') +
		rect(232, 134, 4, 9, '#4a4650') +
		rect(199, 142, 6, 10, '#54402e');
	// manor
	art +=
		rect(281, 117, 5, 12, '#a5644c') +
		rect(262, 136, 30, 20, '#d6c6a4') +
		path('M259 136H295L289 126H265z', '#8b5d45') +
		[266, 274, 282].map((x, k) => rect(x, 141, 4, 6, stage >= 2 && k ? '#9b4a38' : '#3d4a52')).join('');
	if (stage >= 1)
		for (let k = 0; k < (stage == 5 ? 9 : 3); k++)
			art += rect(216 + k * 4, 156 + (k % 2) * 3, 2, 4, stage == 5 ? '#efece2' : '#bdb8aa');
	// cottages
	[
		[54, 158],
		[90, 163],
		[312, 164],
		[22, 162],
		[124, 157]
	]
		.slice(0, stage < -9 ? 3 : stage < -6 ? 4 : 5)
		.forEach(
			(a, k) =>
				(art += cottage(
					a[0],
					a[1],
					k == 0 && stage >= 3 ? 1.12 : 0.8,
					k == 0 && stage >= 3 ? 1 : stage >= 11 && k % 2 ? 1 : 0,
					smokeHoles
				))
		);
	if (stage < -9)
		art += [
			[22, 163],
			[124, 160]
		]
			.map((a) => path(`M${a[0] - 13} ${a[1]}q13-7 26 0z`, '#6f9a4c'))
			.join('');
	if (stage <= -6 || stage == -8)
		art +=
			stage == -8
				? rect(170, 157, 6, 3, '#c9c3b2')
				: stage == -6
					? ''
					: rect(172, 146, 2.4, 16, stage == -7 ? '#7b5a3a' : '#c9c3b2') +
						rect(168, 150, 10, 2.4, stage == -7 ? '#7b5a3a' : '#c9c3b2') +
						rect(168, 161, 10, 3, '#c9c3b2');
	// barn / meeting house
	if (stage < 2)
		art +=
			rect(336, 140, 34, 22, '#7d6043') +
			path('M332 141L340 128H366L374 141z', '#a88647') +
			rect(348, 146, 11, 16, stage == 1 ? '#241c16' : '#6a5038') +
			(stage == 1 ? person(345, 166) + person(364, 166, '#6a4a3a') : '');
	else
		art +=
			rect(338, 144, 28, 18, '#e4dcc8') +
			path('M334 144H370L364 134H340z', '#7b6a55') +
			rect(349, 151, 6, 11, '#54402e') +
			rect(342, 148, 4, 7, '#3d4a52') +
			rect(358, 148, 4, 7, '#3d4a52');
	if (stage >= 11)
		art +=
			'<g transform="translate(-62 -2)">' +
			rect(338, 170, 30, 20, '#a9523d') +
			path('M335 170L353 158 371 170z', '#5d5a62') +
			path('M350 190v-10q3-5 6 0v10z', '#3b2f28') +
			rect(341, 175, 5, 8, '#e7e0d2') +
			rect(360, 175, 5, 8, '#e7e0d2') +
			'</g>';
	// road
	art += path(
		'M206 250Q236 212 196 158h8Q262 206 ' + (stage >= 6 ? '272' : '240') + ' 250z',
		stage >= 6 ? '#d9ccb0' : '#b79c72'
	);
	if (stage >= 6)
		art +=
			rect(219, 196, 34, 2, '#fff') +
			rect(216, 192, 3, 14, '#6b5138') +
			rect(252, 192, 3, 14, '#6b5138') +
			cottage(270, 206, 0.6, 1);
	// foreground common
	if (!enclosed) {
		for (let k = 0; k < 6; k++)
			art +=
				circle(10 + k * 31, 236 - (k % 2) * 10, 7, '#5d8242') +
				circle(14 + k * 31, 232 - (k % 2) * 10, 2, '#e8c63f');
		art +=
			beast(56, 212, '#8a4b32', 1.1) +
			(stage == 6 ? '' : beast(108, 232, '#e8e3d6', 1)) +
			[
				[130, 236],
				[142, 241],
				[124, 244]
			]
				.map(
					(a) =>
						`<ellipse cx="${a[0]}" cy="${a[1]}" rx="4.2" ry="2.4" fill="#fff"/>` +
						path(`M${a[0] + 3} ${a[1]}q2.4-2 1.6-5.6`, 'none', 'stroke="#fff" stroke-width="1.5"') +
						path(`M${a[0] + 4.4} ${a[1] - 6}l3 1-3 .9z`, '#e8923a')
				)
				.join('');
	} else {
		art += path('M0 200Q90 192 206 204L226 250H0z', wartime ? '#e3bd45' : '#a4c872');
		for (let k = 0; k < 11; k++) art += rect(k * 20, 195 + (k > 5 ? (k - 5) * 1.2 : 0), 2.4, 14, '#6b5138');
		art += path(
			'M0 199L110 198 214 206M0 204L110 203 214 211',
			'none',
			'stroke="#6b5138" stroke-width="1.8"'
		);
		if (!wartime)
			[
				[50, 232],
				[112, 238],
				[150, 228],
				[24, 244]
			].forEach(
				(a) => (art += circle(a[0], a[1], 5, '#f2efe6') + circle(a[0] + 5, a[1] - 2, 2.2, '#3a3734'))
			);
	}
	if (stage >= 6) {
		const m = stage < 9 ? 2 : stage < 11 ? 3 : 4;
		for (let k = 0; k < m; k++) art += cottage(16 + k * 24, 187, 0.72, stage >= 9 ? 1 : 0);
	}
	// end cottage
	art +=
		cottage(338, 226, 1.5, 0, smokeHoles) +
		(stage < 9
			? rect(362, 212, 2, 14, '#54402e') +
				circle(368, 220, 5, 'none', 'stroke="#54402e" stroke-width="1.6"') +
				person(376, 227, '#7a3f55', 1.2)
			: person(374, 228, '#7a3f55', 1.2));
	// specials
	if ((stage >= 0 && stage < 6) || stage <= -3)
		art +=
			rect(149, 142, 2, 46, '#8a5a3a') +
			path(
				'M150 143L136 180M150 143L164 180M150 143L143 184M150 143L157 184',
				'none',
				'stroke="#b3283a" stroke-width="1.2"'
			) +
			person(134, 186) +
			person(166, 187, '#6a4a3a');
	if (stage == 0)
		art +=
			rect(82, 196, 40, 3, '#efe4d2') +
			[84, 118].map((x) => rect(x, 198, 2, 8, '#6b4a2e')).join('') +
			[88, 97, 106, 115]
				.map(
					(x, k) =>
						person(x, 196, ['#7a3f55', '#3b3f52', '#6a4a3a', '#8a7a3a'][k], 0.9) +
						rect(x - 2, 194, 4, 2, '#b3702c')
				)
				.join('');
	if (stage == -9 || stage == -3)
		art +=
			rect(238, 214, 22, 9, '#8a5a3a') +
			(stage == -9
				? rect(241, 208, 8, 6, '#d8cbb0') + rect(250, 206, 7, 8, '#d8cbb0')
				: rect(240, 206, 9, 8, '#6b4a2e') +
					rect(250, 208, 7, 6, '#d6c6a4') +
					person(268, 226, '#7a3f55', 1) +
					person(276, 226, '#3b3f52', 0.7) +
					person(283, 226, '#6a4a3a', 0.6)) +
			circle(243, 225, 4.4, '#54402e') +
			circle(255, 225, 4.4, '#54402e') +
			beast(226, 228, '#54402e', 1);
	if (stage == -8)
		art +=
			path('M240 178q3-16 9-20 2 7 5-2 8 10 6 22z', '#f0762b') +
			path('M247 178q1-9 4-11 4 5 4 11z', '#ffd34d') +
			smoke(250, 156, 1.2, 0.5) +
			[0, 1, 2, 3].map((k) => person(228 + k * 4 - (k > 1 ? 0 : 0), 182 + k * 2, '#3b3f52', 0.9)).join('') +
			person(268, 180, '#6a4a3a', 0.9);
	if (stage == -7) for (let k = 0; k < 8; k++) art += rect(214 + k * 4, 157 + (k % 2) * 3, 2, 4, '#efece2');
	if (stage == -5) for (let k = 0; k < 5; k++) art += person(212 + k * 8, 196 + (k % 2) * 6, '#8a8068', 0.95);
	if (stage == -4)
		for (let k = 0; k < 11; k++)
			art += person(16 + k * 6, 126 + (k % 2) * 3, ['#6a4a3a', '#3b3f52', '#5a5133'][k % 3], 0.75);
	if (stage >= -4 && stage < 6) art += cottage(22, 187, 0.6, 0);
	if (stage == -2) art += `<ellipse cx="150" cy="187" rx="15" ry="4" fill="#b79c72"/>`;
	if (stage == -2)
		for (let k = 0; k < 12; k++)
			art +=
				person(174 + (k % 6) * 9, 204 + Math.floor(k / 6) * 10, ['#a8402b', '#8a7a5a'][k % 2], 1) +
				path(
					`M${177 + (k % 6) * 9} ${204 + Math.floor(k / 6) * 10}v-20`,
					'none',
					'stroke="#3a2a20" stroke-width="1"'
				);
	if (stage == -1)
		art +=
			person(156, 206, '#4a4f58', 1.4) +
			[0, 1, 2, 3, 4]
				.map((k) => person(168 + k * 7, 212 + (k % 2) * 4, ['#6a4a3a', '#3b3f52', '#7a3f55'][k % 3], 1))
				.join('') +
			person(224, 182, '#7a3f55', 1) +
			person(231, 182, '#3b3f52', 1);
	if (stage == 2) art += person(182, 176, '#1f1f24', 1.1) + rect(185, 168, 5, 6, '#fff');
	if (stage == 3)
		art +=
			person(166, 214, '#b3202c', 1.5) +
			person(184, 216, '#b3202c', 1.3) +
			rect(187, 205, 8, 7, '#e8dcc0', 'rx="2"');
	if (stage == 5) art += person(166, 214, '#5a5133', 1.4) + rect(168, 200, 8, 9, '#8a5a3a');
	if (stage == 6) {
		art += rect(140, 206, 10, 6, '#8a5a3a') + person(145, 206, '#1f1f24', 1.3);
		for (let k = 0; k < 9; k++)
			art += person(126 + (k % 5) * 9, 224 + (k > 4 ? 8 : 0), ['#6a4a3a', '#3b3f52', '#7a3f55'][k % 3], 0.9);
		for (let k = 0; k < 7; k++)
			art += person(
				[60, 72, 84, 96, 186, 196, 108][k],
				[196, 203, 195, 206, 186, 192, 198][k],
				['#7a3f55', '#3b6a8a', '#c8a63e'][k % 3],
				0.62
			);
	}
	if (stage == 7) {
		art +=
			person(146, 132, '#1f1f24', 1.3) +
			person(178, 136, '#6a4a3a', 1.3) +
			path('M149 124L175 128', 'none', 'stroke="#1b1f24" stroke-width="1"');
	}
	if (stage == 7)
		art +=
			rect(236, 220, 24, 11, '#e8dcc0', 'rx="3"') +
			circle(241, 233, 4, '#54402e') +
			circle(255, 233, 4, '#54402e') +
			beast(226, 234, '#54402e', 0.9);
	if (stage == 9)
		for (let k = 0; k < 7; k++)
			art += person(206 + k * 7, 172 + (k % 2), ['#6a4a3a', '#3b3f52', '#7a3f55'][k % 3], 0.8);
	if (stage == 10)
		for (let k = 0; k < 4; k++)
			art +=
				person(214 + k * 10, 226 + (k % 2) * 5, '#5a5133', 1.1) + circle(219 + k * 10, 229, 2, '#8a8378');
	if (stage == 11 || stage == 12)
		art +=
			'<g transform="translate(-178 14)">' +
			rect(
				300,
				154,
				26,
				12,
				stage == 12 ? '#4a3a30' : '#a8412f',
				stage == 12 ? 'transform="rotate(14 312 160)"' : ''
			) +
			circle(306, 168, 4, '#3a3734') +
			circle(320, 168, 4, '#3a3734') +
			(stage == 11
				? `<ellipse cx="352" cy="168" rx="20" ry="7" fill="none" stroke="#6b5138" stroke-width="1.4"/>` +
					path(
						'M326 160L352 160M352 160L338 164M352 160L366 170',
						'none',
						'stroke="#4a3626" stroke-width="1.8"'
					) +
					rect(351, 158, 2.4, 11, '#4a3626') +
					beast(338, 168, '#54402e', 0.8) +
					beast(368, 174, '#8a4b32', 0.8)
				: '') +
			'</g>';
	if (stage == 12) {
		art +=
			'<g transform="translate(-146 34)">' +
			path('M306 150Q308 134 322 126 336 136 338 150z', '#c28c2f') +
			path('M306 150q4-22 10-26 2 8 6-4 10 12 8 8 8 12 8 22z', '#f0762b') +
			path('M314 150q2-14 7-16 6 6 7 16z', '#ffd34d') +
			smoke(322, 122, 2.6, 0.65) +
			'</g>';
		for (let k = 0; k < 10; k++)
			art += person(
				158 + (k % 5) * 10,
				218 + (k > 4 ? 10 : 0),
				['#6a4a3a', '#3b3f52', '#5a5133'][k % 3],
				1.1
			);
	}
	if (stage == 13)
		art +=
			rect(238, 216, 22, 8, '#8a5a3a') +
			rect(240, 209, 8, 7, '#d6c6a4') +
			rect(250, 211, 7, 5, '#7a3f55') +
			circle(243, 227, 4, '#3a3734') +
			circle(255, 227, 4, '#3a3734') +
			beast(228, 230, '#54402e', 0.9) +
			person(268, 229, '#7a3f55', 1) +
			person(276, 229, '#3b3f52', 0.7) +
			person(283, 229, '#6a4a3a', 0.6);
	if (stage == 10 || stage == 2)
		for (let k = 0; k < 26; k++)
			art += path(
				`M${k * 16} ${(k * 37) % 80}l-4 12`,
				'none',
				'stroke="#e8eef0" stroke-width="1" opacity=".7"'
			);
	return art;
}

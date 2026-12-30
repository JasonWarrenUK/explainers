/**
 * Boston's peninsula from the north bank, at Charlestown.
 *
 * `stage` is the stop's place in the story: 0 is 1485 and 18 is 1830.
 */
import {
	DARK_SKIN,
	INDIGENOUS_SKIN,
	LIGHT_SKIN,
	beast,
	brickHouse,
	canoe,
	circle,
	clouds,
	path,
	person,
	rect,
	ship,
	smoke,
	tree
} from './primitives';

const house = (x: number, y: number, s = 1, f = '#a08b6c', rf = '#5b4a3c'): string =>
	`<g transform="translate(${x} ${y}) scale(${s})">${rect(-9, -13, 18, 13, f)}${path('M-11-13L0-23 11-13z', rf)}${rect(-2, -25, 4, 7, '#7b4a3c')}${rect(-6, -9, 4, 4, '#2f3b43')}${rect(2, -9, 4, 4, '#2f3b43')}${rect(-1.8, -5, 3.6, 5, '#3a2a20')}</g>`;

const steeple = (x: number, y: number, h = 40, f = '#efe9dc'): string =>
	rect(x - 4, y - h * 0.55, 8, h * 0.55, f) +
	path(`M${x - 5} ${y - h * 0.55}L${x} ${y - h}L${x + 5} ${y - h * 0.55}z`, '#6d7a80') +
	rect(x - 1.5, y - h * 0.45, 3, 5, '#4a4650');
const wetu = (x: number, y: number, s = 1, abandoned = false): string =>
	`<g transform="translate(${x} ${y}) scale(${s})">${abandoned ? path('M-12 0Q-12-15 0-15T12 0M-6 0Q-6-15 0-15T6 0M-11-6H11', 'none', 'stroke="#7a6348" stroke-width="1.6"') : path('M-13 0Q-13-16 0-16T13 0z', '#a58a5e') + path('M-12-5H12M-10-10H10', 'none', 'stroke="#7a6348" stroke-width="1.2"') + path('M-3 0v-6q3-4 6 0v6z', '#3a2a20') + smoke(0, -16, 0.6, 0.35)}</g>`;

export function boston(stage: number): string {
	let art = '';
	const besieged = stage == 14;
	art +=
		rect(-500, -600, 1400, 850, besieged ? '#d9b59a' : stage == 2 ? '#c9d2d3' : '#c5deea') +
		(stage == 2 || besieged ? '' : clouds()) +
		path('M0 118Q90 92 190 108T400 98V180H0z', '#a9bfc6');
	// peninsula hills: shape by stage
	const ht =
		stage < 15
			? 'M0 180V150Q16 132 38 134T66 158Q78 128 96 128T124 158Q160 160 176 152Q198 112 222 114 236 116 244 104 256 86 272 86T300 106Q312 112 326 112T372 158L400 164V184H0z'
			: stage == 15
				? 'M0 180V150Q16 132 38 134T66 158Q78 128 96 128T124 158Q160 160 176 154Q204 124 230 122 250 104 272 98T306 116Q340 126 372 160L400 166V184H0z'
				: stage < 18
					? 'M0 180V152Q16 140 38 142T66 160Q78 138 96 138T124 160Q170 160 200 148 250 122 276 118T330 138Q350 148 372 162L400 166V184H0z'
					: 'M0 180V158Q30 152 66 162 80 150 96 150T124 162Q170 162 210 152 250 136 276 134T330 148Q350 156 372 164L400 166V184H0z';
	art += path(ht, stage == 2 ? '#9aa07a' : stage < 4 ? '#86a868' : stage > 15 ? '#a59c8a' : '#a3b07e');
	const T =
		stage < 2
			? [
					[20, 140],
					[34, 137],
					[48, 142],
					[88, 132],
					[104, 134],
					[206, 124],
					[222, 118],
					[240, 112],
					[262, 92],
					[280, 92],
					[298, 108],
					[320, 116],
					[338, 126],
					[356, 146],
					[250, 112],
					[230, 128],
					[284, 112],
					[306, 126]
				]
			: stage == 2
				? [
						[20, 140],
						[34, 137],
						[48, 142],
						[88, 132],
						[104, 134],
						[206, 124],
						[222, 118],
						[240, 112],
						[262, 92],
						[280, 92],
						[298, 108],
						[320, 116],
						[338, 126],
						[356, 146],
						[150, 158],
						[190, 160],
						[164, 166]
					]
				: stage == 3
					? [
							[34, 137],
							[222, 118],
							[298, 108],
							[338, 126],
							[356, 146]
						]
					: stage == 4
						? [
								[222, 118],
								[240, 112],
								[262, 92],
								[284, 92],
								[298, 108],
								[338, 126],
								[250, 106],
								[48, 142],
								[104, 134],
								[88, 132],
								[356, 160]
							]
						: stage < 14
							? [
									[338, 150],
									[356, 160]
								]
							: stage > 14
								? [
										[330, 164],
										[344, 166],
										[358, 168]
									]
								: [];
	T.forEach((a) => (art += tree(a[0], a[1], 0.75)));
	// sea
	art +=
		path('M0 180Q60 174 130 180T270 178 400 182V250H0z', stage > 16 ? '#6f8f98' : '#6f9fb4') +
		[0, 1, 2, 3, 4, 5, 6]
			.map((k) => rect(20 + k * 56, 200 + (k % 3) * 13, 30, 1.5, '#fff', 'opacity=".35"'))
			.join('');
	if (stage < 2) {
		for (let k = 0; k < 7; k++)
			for (let j = 0; j < 3; j++)
				art +=
					circle(152 + k * 7, 160 + j * 6, 3, '#5f8f3c') + rect(151.6 + k * 7, 152 + j * 6, 1, 6, '#c8a63e');
		art +=
			wetu(108, 168, 1) +
			wetu(134, 172, 0.9) +
			wetu(84, 170, 0.85) +
			person(146, 176, '#7a5236', 0.9, INDIGENOUS_SKIN) +
			person(120, 178, '#7a5236', 0.9, INDIGENOUS_SKIN);
		art += canoe(96, 204, 1.1) + canoe(200, 216, 1);
		for (let k = 0; k < 12; k++) art += rect(300 + k * 4, 186 + Math.abs(k - 6) * 1.6, 1.3, 12, '#5b452f');
	}
	if (stage == 1) art += ship(362, 192, 0.7);
	if (stage == 2) {
		art +=
			wetu(108, 168, 1, true) + wetu(134, 172, 0.9, true) + wetu(84, 170, 0.85, true) + canoe(96, 206, 1);
		for (let k = 0; k < 9; k++) art += circle(156 + k * 6, 166 + (k % 3) * 3, 2.4, '#8f8a55');
		art += ship(366, 190, 0.45);
	}
	if (stage >= 3) {
		art +=
			path('M298 177Q300 155 332 155T398 169V180Q340 181 298 177z', '#8fb56a') +
			(stage >= 4 ? path(stage < 8 ? 'M138 177H262V184H138z' : 'M138 177H300V184H138z', '#8b765e') : '');
		const n = [0, 0, 0, 7, 12, 16, 19, 21, 24, 28, 31, 33, 33, 33, 26, 33, 33, 33, 33][stage],
			br = stage < 9 ? 0 : stage < 13 ? 0.3 : stage < 15 ? 0.4 : stage < 16 ? 0.7 : 1;
		const plots: [x: number, y: number][] = [];
		for (let k = 0; k < 33; k++) {
			const row = k % 3,
				c = Math.floor(k / 3);
			plots.push([132 + c * 17 + row * 5, 160 + row * 9]);
		}
		/* The order houses go up in, so the town grows outwards from the meeting house. */
		const buildOrder = [
			4, 7, 10, 13, 16, 1, 19, 5, 8, 11, 14, 17, 2, 20, 22, 23, 25, 26, 28, 29, 0, 3, 6, 9, 12, 15, 18, 21,
			24, 27, 30, 31, 32
		];
		buildOrder
			.slice(0, n)
			.sort((a, b) => plots[a][1] - plots[b][1])
			.forEach((k, j) => {
				const b = ((k * 7) % 10) / 10 < br,
					p = plots[k];
				if (k >= 30 || (stage == 12 && p[0] > 222 && p[0] < 248)) return;
				art += house(
					p[0],
					p[1],
					stage > 14 ? 0.86 : 0.8,
					b ? '#b0533d' : ['#a08b6c', '#8f8069', '#b09a78'][k % 3],
					b ? '#57555d' : '#5b4a3c'
				);
			});
		if (stage >= 6)
			[
				[64, 170],
				[78, 168],
				[94, 166],
				[108, 170],
				[86, 178],
				[102, 180]
			]
				.slice(0, stage < 9 ? 3 : 6)
				.forEach(
					(p, k) => (art += house(p[0], p[1], 0.75, k % 2 && stage > 8 ? '#b0533d' : '#a08b6c', '#57555d'))
				);
		if (stage >= 16)
			[
				[276, 142],
				[288, 142],
				[300, 143],
				[312, 146],
				[324, 150]
			].forEach((p) => (art += brickHouse(p[0], p[1] + 6, 11, 20)));
		// meeting house & steeples
		art +=
			rect(142, 150, 18, 16, '#cfc2a6') +
			path('M140 150L151 138 162 150z', '#5b4a3c') +
			(stage >= 8 ? steeple(151, 150, 30) : rect(149, 134, 4, 5, '#5b4a3c'));
		if (stage >= 7) art += steeple(240, 170, 38);
		if (stage >= 10) art += rect(94, 146, 18, 16, '#b0533d') + steeple(104, 150, 46);
		if (stage >= 11) art += steeple(186, 166, 44) + steeple(212, 168, 36);
		if (stage >= 5)
			art +=
				rect(170, 152, 18, 14, stage >= 9 ? '#b0533d' : '#a08b6c') +
				path('M168 152L179 143 190 152z', '#57555d') +
				rect(177, 136, 4, 9, '#efe9dc');
		if (stage >= 12)
			art +=
				rect(192, 166, 22, 14, '#b0533d') +
				path('M190 166L203 159 216 166z', '#57555d') +
				rect(201, 153, 4, 8, '#efe9dc') +
				[195, 200, 205, 210].map((x) => rect(x, 169, 3, 5, '#efe9dc')).join('');
		if (stage < 14)
			art +=
				rect(271, 66, 2, 22, '#5b452f') +
				[70, 74, 78, 82].map((y) => rect(269, y, 6, 1, '#5b452f')).join('') +
				path('M266.5 58h11l-2 8h-7z', '#2f3438');
		if (stage == 3)
			art +=
				rect(85, 116, 7, 14, '#a08b6c') +
				path('M80 114L97 130M97 114L80 130', 'none', 'stroke="#5b452f" stroke-width="1.8"');
		if (stage >= 3 && stage < 12) art += beast(296, 168, '#8a4b32', 0.7) + beast(316, 172, '#5b4030', 0.7);
		if (stage >= 15) {
			const y = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 100, 118, 118, 134][stage];
			art +=
				rect(256, y - 14, 32, 16, '#b0533d') +
				rect(262, y - 14, 20, 12, '#efe9dc') +
				[264, 268, 272, 276, 280].map((x) => rect(x, y - 14, 1.4, 12, '#c9bfa8')).join('') +
				path(`M262 ${y - 14}Q272 ${y - 32} 282 ${y - 14}z`, '#8f9aa0') +
				rect(271, y - 29, 2, 6, '#efe9dc');
		}
		// wharves
		const w = stage < 4 ? 1 : stage < 8 ? 3 : 5;
		for (let k = 0; k < w; k++)
			art += rect(144 + k * 34, stage < 4 ? 170 : 180, stage < 4 ? 9 : 6, stage < 4 ? 22 : 14, '#7b6650');
		if (stage >= 9)
			art +=
				rect(222, 180, 9, 56, '#7b6650') +
				[0, 1, 2, 3, 4, 5].map((k) => rect(224, 182 + k * 8, 6, 6, '#a9593f')).join('');
		if (stage == 4 || stage == 11 || stage == 8)
			art +=
				path('M52 188Q66 196 82 188L80 182Q66 188 54 182z', 'none', 'stroke="#5b4030" stroke-width="2"') +
				[58, 64, 70, 76].map((x) => rect(x, 176, 1.4, 14, '#5b4030')).join('');
	}
	if (stage == 3) art += ship(330, 206, 0.8) + ship(286, 198, 0.55);
	if (stage == 4) art += ship(262, 212, 0.9) + ship(330, 204, 0.7);
	if (stage == 5) art += canoe(96, 206, 1) + ship(300, 208, 0.8);
	if (stage == 6)
		art +=
			canoe(110, 210, 1.1) +
			canoe(84, 222, 1.1) +
			ship(334, 206, 0.9) +
			[0, 1, 2].map((k) => path(`M${314 + k * 16} 172l7-11 7 11z`, '#d8cbb0')).join('') +
			[0, 1, 2, 3, 4, 5, 6, 7]
				.map((k) => person(312 + k * 7, 176 - (k % 2) * 2, ['#5a5133', '#7a3f55', '#6a4a3a'][k % 3], 0.8))
				.join('');
	if (stage == 7)
		art +=
			[0, 1, 2, 3, 4, 5].map((k) => person(196 + k * 7, 183, '#b3202c', 0.95)).join('') + ship(320, 208, 0.9);
	if (stage >= 7 && stage < 15)
		art +=
			rect(24, 126, 24, 10, '#8f8a80') + rect(35, 112, 1.4, 14, '#2f241c') + rect(36, 112, 9, 5, '#b3202c');
	if (stage == 8 || stage == 9) art += ship(320, 208, 0.95) + ship(276, 214, 0.7);
	if (stage == 8)
		art +=
			rect(202, 164, 12, 14, '#77737a') + [204, 209].map((x) => rect(x, 168, 2.4, 5, '#1b1f24')).join('');
	if (stage == 10) art += ship(322, 210, 1.1) + rect(323, 170, 11, 7, '#d8262f') + ship(276, 220, 0.7);
	if (stage == 11)
		art +=
			ship(350, 206, 0.8) +
			ship(290, 214, 0.9) +
			rect(285, 166, 19, 16, '#a9523d') +
			path('M283 166L294 158 306 166z', '#57555d') +
			rect(299, 154, 4, 12, '#7b4a3c') +
			smoke(301, 154, 0.7, 0.5) +
			[288, 295].map((x) => rect(x, 171, 4, 5, '#efe9dc')).join('');
	if (stage == 12) {
		/* About one Bostonian in ten is Black by now. */
		for (let k = 0; k < 26; k++)
			art += person(
				308 + (k % 9) * 7.4 + (k > 8 ? 3 : 0),
				166 + Math.floor(k / 9) * 5,
				['#3b3f52', '#6a4a3a', '#7a3f55'][k % 3],
				0.72,
				k % 10 == 4 ? DARK_SKIN : LIGHT_SKIN
			);
		art += rect(334, 154, 8, 6, '#8a5a3a') + person(338, 154, '#1f1f24', 0.8);
		art +=
			rect(224, 162, 26, 8, '#4a3f3a') +
			rect(228, 154, 3, 10, '#7b4a3c') +
			rect(242, 155, 3, 10, '#7b4a3c') +
			ship(320, 212, 0.9);
	}
	if (stage == 13 || stage == 14)
		art += ship(336, 212, 1.2, true) + ship(284, 218, 1, true) + ship(378, 200, 0.8, true);
	if (stage >= 9 && stage < 15) art += rect(50, 178, 6, 16, '#7b6650') + rect(60, 178, 6, 16, '#7b6650');
	if (stage == 13)
		for (let k = 0; k < 7; k++)
			art +=
				path(`M${306 + k * 11} ${172 + (k % 2) * 4}l6-11 6 11z`, '#f3eedf') +
				person(311 + k * 11, 179, '#b3202c', 0.55);
	if (stage == 14)
		art +=
			path('M0 250V228Q70 222 130 236L150 250z', '#5d5148') +
			[14, 34, 58, 82, 104]
				.map((x, k) => rect(x, 214 + k * 3, 5, 18, '#4a3a34') + rect(x + 7, 222 + k * 3, 8, 9, '#3a2f2b'))
				.join('') +
			smoke(40, 214, 2, 0.6) +
			smoke(90, 220, 1.6, 0.6) +
			path('M304 170l10-6 10 6 10-6 10 6 10-6 10 6 10-4', 'none', 'stroke="#6b5138" stroke-width="5"') +
			path('M304 173l10-6 10 6 10-6 10 6 10-6 10 6 10-4', 'none', 'stroke="#4a3a2a" stroke-width="1.6"');
	else if (stage >= 3)
		art +=
			path('M0 250V238Q60 230 120 242L140 250z', '#8aa56a') +
			(stage != 14
				? house(20, 242, 0.8, stage > 14 ? '#b0533d' : '#a08b6c') +
					house(48, 243, 0.7, stage > 14 ? '#b0533d' : '#a08b6c')
				: '');
	else art += path('M0 250V238Q60 230 120 242L140 250z', '#7fa05f');
	if (stage >= 15)
		art +=
			[
				[60, 226],
				[65, 212],
				[69, 199],
				[73, 187]
			]
				.map((p) => rect(p[0], p[1], 2, 13, '#5b4a3c') + rect(p[0] + 9, p[1], 2, 13, '#5b4a3c'))
				.join('') +
			path('M50 243L73 179h8L64 243z', '#a08a6c') +
			path('M50 243L73 179M64 243L81 179', 'none', 'stroke="#5b4a3c" stroke-width="1.6"') +
			person(62, 226, '#3b3f52', 0.8) +
			person(70, 206, '#7a3f55', 0.65, DARK_SKIN);
	if (stage == 15)
		art +=
			[0, 1, 2]
				.map(
					(k) =>
						rect(200 + k * 14, 136 - k * 5, 9, 4, '#6b5138') +
						beast(196 + k * 14, 142 - k * 5, '#54402e', 0.45)
				)
				.join('') +
			ship(330, 212, 1) +
			ship(284, 218, 0.8);
	if (stage == 16)
		art += [290, 322, 354]
			.map((x) => ship(x, 206 + (x % 3) * 4, 0.75).replace(/<path d="M-14-25[^>]*>/, ''))
			.join('');
	if (stage >= 17)
		art +=
			rect(196, 170, 44, 12, '#c9c6bd') +
			path('M208 170Q218 160 228 170z', '#8f9aa0') +
			[199, 206, 230, 236].map((x) => rect(x, 173, 2.4, 6, '#4a4650')).join('') +
			rect(344, 179, 56, 5, '#8f8a80');
	if (stage == 17) art += ship(320, 214, 0.9);
	if (stage == 18)
		art +=
			path('M262 181H400V192Q330 200 262 181z', '#a59c8a') +
			path('M120 182H0V190Q60 196 120 182z', '#a59c8a');
	if (stage == 18)
		art +=
			rect(318, 186, 82, 4, '#7b6650') +
			[322, 338, 354, 370, 386].map((x) => rect(x, 190, 2, 9, '#5b4a3c')).join('') +
			rect(334, 177, 12, 8, '#2b5a3b') +
			rect(335, 169, 3, 8, '#1b1f24') +
			smoke(336, 169, 0.8, 0.6) +
			[350, 364, 378].map((x) => rect(x, 178, 12, 7, '#c79a2e')).join('') +
			path('M236 216h32l-4 7h-24z', '#efe9dc') +
			rect(248, 202, 4, 14, '#1b1f24') +
			smoke(250, 202, 0.9, 0.6) +
			rect(150, 132, 5, 26, '#7b3b2e') +
			smoke(152, 132, 0.8, 0.5);
	return art;
}

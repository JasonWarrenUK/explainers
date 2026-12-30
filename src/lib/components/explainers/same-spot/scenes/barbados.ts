/**
 * A west-coast estate on Barbados, looking down to the bay.
 *
 * `stage` is the stop's place in the story: 0 is 1485 and 17 is 1834.
 */
import {
	LIGHT_SKIN,
	DARK_SKIN,
	INDIGENOUS_SKIN,
	beast,
	canoe,
	circle,
	clouds,
	path,
	person,
	rect,
	ship,
	smoke
} from './primitives';

const palm = (x: number, y: number, s = 1, bent = false): string =>
	`<g transform="translate(${x} ${y}) scale(${s}) ${bent ? 'rotate(38)' : ''}">${path('M-1.5 0Q1-12-1-24H2Q4-12 2 0z', '#7b6246')}${
		bent
			? path('M0-24q10 4 12 12', 'none', 'stroke="#6f8a45" stroke-width="2.5"')
			: [
					[-14, -22],
					[-10, -32],
					[0, -35],
					[11, -32],
					[14, -22]
				]
					.map((p) =>
						path(
							`M0-24Q${p[0] * 0.6} ${p[1] - 4} ${p[0]} ${p[1] + 4}Q${p[0] * 0.5} ${p[1] + 3} 0-24z`,
							'#4f8a48'
						)
					)
					.join('')
	}</g>`;
const bush = (x: number, y: number, s = 1): string =>
	circle(x, y, 9 * s, '#3f7a45') +
	circle(x - 6 * s, y + 3 * s, 7 * s, '#356c3c') +
	circle(x + 5 * s, y + 2 * s, 6 * s, '#4b8a4e');
const windmill = (x: number, y: number, s = 1, torn = false): string =>
	`<g transform="translate(${x} ${y}) scale(${s})">${path('M-9 0L-6-30H6L9 0z', '#e2d8c2')}${path('M2-30H6L9 0H3z', '#c2b698')}${torn ? '' : path('M-7-30Q0-39 7-30z', '#6b5a48')}${torn ? path('M0-32L-10-46M0-32L14-26', 'none', 'stroke="#5b452f" stroke-width="2"') : path('M-17-49L17-15M17-49L-17-15', 'none', 'stroke="#5b452f" stroke-width="2"') + path('M-17-49l6-2 10 12-4 4zM17-49l2 6-12 10-4-4zM17-15l-6 2-10-12 4-4zM-17-15l-2-6 12-10 4 4z', '#f3ecda', 'opacity=".9"')}${rect(-2.5, -9, 5, 9, '#4a3a2e')}</g>`;
const hut = (x: number, y: number, s = 1, wood = false, flat = false): string =>
	`<g transform="translate(${x} ${y}) scale(${s})">${flat ? rect(-12, -4, 24, 4, '#8f7650') + path('M-14-3L2-9 13-2z', '#a08a58') : rect(-10, -11, 20, 11, wood ? '#b79a72' : '#a98f66') + path('M-13-10L0-22 13-10z', wood ? '#77685a' : '#b59a5a') + rect(-2.5, -8, 5, 8, '#3f2f24')}</g>`;

export function barbados(stage: number): string {
	let art = '';
	/* Who is being drawn changes through the picture; most people here are African. */
	let skin = DARK_SKIN;
	const figure = (x: number, y: number, clothes?: string, scale?: number): string =>
		person(x, y, clothes, scale, skin);
	const hurricane = stage == 12,
		storm = stage == 12 || stage == 16,
		rebellion = stage == 14;
	art +=
		rect(
			-500,
			-600,
			1400,
			850,
			hurricane ? '#b4bcc2' : rebellion ? '#5a4a5e' : stage == 16 ? '#c4dfe8' : '#a9dbea'
		) +
		(hurricane || rebellion ? '' : clouds()) +
		rect(-500, 72, 1400, 50, hurricane ? '#6d97a0' : rebellion ? '#3f5a72' : '#3fa7b8') +
		rect(-500, 72, 1400, 3, hurricane ? '#5b838c' : '#2f8ea2');
	art += path('M0 116Q80 104 170 108T400 98V128H0z', rebellion ? '#b9a27a' : '#efe0b4');
	const g = stage < 2 ? '#4b8a4e' : stage == 2 ? '#7fa35a' : stage == 9 || stage == 8 ? '#8fae55' : '#8bbb58';
	art += path(
		'M0 122Q80 110 170 114T400 104V250H0z',
		hurricane ? '#a39a6c' : stage == 16 ? '#9db566' : rebellion ? '#6b7a45' : g
	);
	// forest
	const fr = stage < 2 ? 70 : stage == 2 ? 66 : stage == 3 ? 14 : 0;
	for (let k = 0; k < 70; k++) {
		if (k < 70 - fr) continue;
		const x = (k * 61) % 410,
			y = 126 + ((k * 37) % 118);
		if (stage == 2 && ((x > 124 && x < 258 && y > 140) || (x > 118 && x < 176 && y < 142))) continue;
		if (stage == 3 && x < 300) continue;
		if (stage == 0 && x < 150 && y < 140) continue;
		art += bush(x, y, 0.9 + ((k * 7) % 5) / 8);
	}
	if (stage < 2) for (let k = 0; k < 6; k++) art += palm(30 + k * 66, 126 - k * 2.4, 0.8);
	if (stage == 0)
		art +=
			[
				[74, 128],
				[98, 124],
				[122, 126]
			]
				.map(
					(p) =>
						path(`M${p[0] - 13} ${p[1]}L${p[0]} ${p[1] - 17} ${p[0] + 13} ${p[1]}z`, '#b59a5a') +
						rect(p[0] - 3, p[1] - 6, 6, 6, '#5b452f')
				)
				.join('') +
			smoke(98, 106, 0.7, 0.35) +
			person(110, 132, '#7a5236', 0.8, INDIGENOUS_SKIN) +
			person(86, 134, '#7a5236', 0.8, INDIGENOUS_SKIN) +
			canoe(215, 94, 0.95) +
			canoe(268, 88, 0.7);
	if (stage == 1)
		art +=
			`<ellipse cx="184" cy="230" rx="38" ry="10" fill="#7fa35a"/>` +
			[
				[168, 228],
				[184, 232],
				[198, 226]
			]
				.map((p) => beast(p[0], p[1], '#4a3a34', 0.7))
				.join('') +
			ship(262, 92, 0.55);
	if (stage == 2) {
		for (let k = 0; k < 16; k++) {
			const x = 142 + (k % 6) * 17,
				y = 158 + Math.floor(k / 6) * 26;
			art += rect(x, y, 7, 5, '#8a6a48') + circle(x + 3.5, y, 3.5, '#c2a176');
			art += circle(x + 11, y + 8, 4, '#6ea04a');
		}
		art +=
			hut(136, 130, 0.7) +
			hut(158, 128, 0.7) +
			hut(230, 170, 1) +
			hut(206, 146, 0.9) +
			[0, 1, 2, 3]
				.map((k) => {
					skin = k < 3 ? LIGHT_SKIN : DARK_SKIN;
					return figure(160 + k * 18, 212, k < 3 ? '#8c8a76' : '#4a3f4c', 1);
				})
				.join('') +
			ship(256, 92, 0.6) +
			ship(300, 86, 0.45);
	}
	if (stage >= 3) {
		// cane blocks
		const cane = [
			[110, 140, 96, 26],
			[138, 172, 86, 34],
			[250, 178, 60, 40],
			[322, 160, 78, 30],
			[318, 196, 82, 50],
			[20, 140, 74, 20]
		];
		cane.forEach((c, b) => {
			if (stage == 3 && b > 3) return;
			const col = storm
				? '#8f8a4e'
				: stage == 9 || (stage >= 10 && b == 1)
					? '#a98a5c'
					: rebellion && b == 3
						? '#5b3a22'
						: b % 2
							? '#7fbf4c'
							: '#94c955';
			art += `<g transform="skewX(-8) translate(${c[1] * 0.14} 0)">` + rect(c[0], c[1], c[2], c[3], col);
			if (!storm) {
				if ((stage == 9 || stage >= 10) && b == 1) {
					for (let r = 0; r < 3; r++)
						for (let k = 0; k < 8; k++)
							art += rect(c[0] + 3 + k * 10.4, c[1] + 3 + r * 10.6, 7.5, 7, '#7d6040');
				} else
					for (let k = 0; k < c[2] / 5; k++)
						art += rect(
							c[0] + 2 + k * 5,
							c[1] - (b == 1 ? 15 : 8),
							1.7,
							c[3] + (b == 1 ? 14 : 7),
							b % 2 ? '#5f9f3a' : '#75ad42'
						);
			}
			art += '</g>';
		});
		if (stage == 6 || stage == 7)
			art += path('M287 178Q293 196 289 214 296 228 294 250H289Q285 228 284 213 289 196 284 180z', '#b98f62');
		if (stage >= 8 && stage < 12)
			art += path('M286 176Q298 196 290 214 304 226 300 250H288Q290 226 278 212 288 196 280 178z', '#b98f62');
		// road
		art += path('M160 120Q214 150 212 190T196 250H214Q232 214 230 186T172 119z', '#e6d3a6');
		// town and fort
		const tn = stage < 4 ? 2 : stage < 8 ? 4 : stage < 11 ? 6 : 8;
		for (let k = 0; k < tn; k++)
			if (!hurricane || k % 3 == 0)
				art +=
					rect(132 + k * 8, 108 - (k % 2) * 2, 7, 7, stage >= 11 ? '#d9b59a' : '#c9b48c') +
					path(`M${131 + k * 8} ${108 - (k % 2) * 2}l4.5-4 4.5 4z`, '#7b4a3c');
		if (stage >= 6)
			art +=
				rect(354, 98, 28, 9, '#b9ac94') +
				[354, 361, 368, 375].map((x) => rect(x, 95, 4, 3, '#b9ac94')).join('') +
				(hurricane ? '' : rect(367, 82, 1.2, 14, '#2f241c') + rect(368, 82, 8, 5, '#b3202c'));
		if (stage >= 13) art += rect(338, 108, 54, 8, '#c98d72') + path('M336 108H394L388 103H342z', '#7b4a3c');
		if (stage >= 7)
			art +=
				rect(52, 128, 22, 12, '#e2d8c2') +
				(hurricane
					? rect(74, 126, 9, 14, '#e2d8c2')
					: path('M50 128L63 119 76 128z', '#77685a') +
						rect(74, 114, 9, 26, '#e2d8c2') +
						[74, 77.5, 81].map((x) => rect(x, 111, 2, 4, '#e2d8c2')).join(''));
		if (stage >= 4)
			art +=
				windmill(118, 136, 0.42, storm) +
				windmill(310, 128, 0.4, storm) +
				(stage >= 11
					? windmill(384, 140, 0.45, storm) + windmill(178, 128, 0.35, storm) + windmill(30, 136, 0.4, storm)
					: '');
		// works
		art +=
			windmill(232, 164, 1, storm) +
			rect(254, 152, 28, 14, '#d9cba8') +
			(storm ? path('M252 152L262 146 284 152z', '#6b5a48') : path('M251 152L268 141 285 152z', '#6b5a48')) +
			rect(276, 132, 5, 20, '#a9593f') +
			(storm || stage == 17 ? '' : smoke(278, 132, 0.9, 0.45));
		if (stage >= 8)
			art +=
				rect(288, 158, 17, 13, '#c9b48c') +
				(storm ? '' : path('M286 158L296 150 307 158z', '#6b5a48')) +
				rect(291, 162, 4, 9, '#4a3a2e') +
				rect(299, 146, 3.4, 12, '#a9593f') +
				(storm || stage == 17 ? '' : smoke(300, 146, 0.5, 0.4));
		// great house
		const gh = stage < 4 ? 0.8 : stage < 7 ? 1 : 1.18;
		art +=
			`<g transform="translate(332 160) scale(${gh})">` +
			rect(-20, -20, 40, 20, '#efe6d0') +
			(storm
				? path('M-22-20L-8-27 -2-20zM8-20l10-3 4 3z', '#8b5d45')
				: path('M-23-20L-13-32H13L23-20z', '#8b5d45')) +
			[-16, -8, 4, 12].map((x) => rect(x, -15, 4.5, 6, '#4c5a62')).join('') +
			rect(-2.5, -10, 5, 10, '#5b4030') +
			(stage >= 11
				? rect(-25, -9, 50, 1.6, '#fff') +
					[-24, -16, -8, 7, 15, 23].map((x) => rect(x, -9, 1.3, 9, '#fff')).join('')
				: '') +
			'</g>';
		if (stage >= 4)
			art += palm(368, 172, 0.8, storm || stage == 9) + palm(384, 176, 0.9, storm || stage == 9);
		// village
		const hn = [0, 0, 0, 3, 7, 7, 7, 8, 9, 10, 11, 14, 11, 12, 13, 13, 14, 14][stage],
			wd = stage >= 15;
		for (let k = 0; k < hn; k++) {
			const x = 24 + (k % 5) * 25 + Math.floor(k / 5) * 8,
				y = 202 + Math.floor(k / 5) * 18;
			art += hut(x, y, 0.9, wd, hurricane ? k % 3 != 1 : storm && k % 3 == 0);
		}
		if (stage == 13 || stage == 14)
			art +=
				rect(164, 226, 26, 14, '#e2d8c2') +
				path('M161 226L177 216 193 226z', '#77685a') +
				rect(174, 231, 6, 9, '#4a3a2e') +
				rect(176, 211, 1.4, 7, '#4a3a2e') +
				rect(174, 213, 5.4, 1.3, '#4a3a2e');
		if (stage >= 10) for (let k = 0; k < 8; k++) art += circle(20 + k * 12, 244, 3, '#4f8a48');
		if (stage == 15)
			art +=
				'<g transform="translate(42 64)">' +
				rect(118, 168, 28, 4, '#8f7650') +
				rect(120, 162, 6, 6, '#a98f66') +
				rect(136, 164, 7, 4, '#a98f66') +
				path('M116 170l14-7 16 8z', '#8f7650') +
				'</g>' +
				[0, 1, 2, 3, 4]
					.map((k) =>
						figure(
							140 + k * 7,
							126 + (k % 2) * 3,
							['#fff', '#7a3f55', '#e2c04a', '#3b6a8a', '#6b6a72'][k],
							0.8
						)
					)
					.join('');
		if (stage == 16)
			art += [
				[318, 160],
				[346, 160],
				[222, 164],
				[60, 208],
				[112, 212]
			]
				.map(
					(a) =>
						path(
							`M${a[0]} ${a[1]}l5-24M${a[0] + 5} ${a[1]}l5-24M${a[0] + 1.4} ${a[1] - 6}h5M${a[0] + 2.6} ${a[1] - 12}h5M${a[0] + 3.8} ${a[1] - 18}h5`,
							'none',
							'stroke="#5b452f" stroke-width="1.2"'
						) + figure(a[0] - 5, a[1] + 2, '#6b6a72', 0.8)
				)
				.join('');
		// people working
		const cloth = '#3b3340';
		if ([3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15].includes(stage) && stage != 10)
			for (let k = 0; k < (stage == 3 ? 5 : 9); k++) {
				skin = stage == 3 && k % 2 ? LIGHT_SKIN : DARK_SKIN;
				art +=
					figure(142 + k * 8, 188 + (k % 2), ['#6b6a72', cloth, '#75685c'][k % 3], 0.85) +
					path(`M${144 + k * 8} ${181 + (k % 2)}l5 6`, 'none', 'stroke="#3a2a20" stroke-width="1"');
			}
		skin = LIGHT_SKIN;
		if (stage >= 4 && stage < 14 && stage != 10 && stage != 12)
			art += figure(216, 184, '#e8dcc0', 1) + rect(212, 176, 8, 1.4, '#7b5a3a');
		if (stage == 5) for (let k = 0; k < 7; k++) art += figure(196 + k * 4, 164 + k * 11, '#9a947c', 1);
		skin = DARK_SKIN;
		if (stage == 9)
			for (let k = 0; k < 5; k++)
				art +=
					figure(204 + k * 4, 196 + k * 10, '#6b6a72', 1) +
					path(`M${199 + k * 4} ${182 + k * 10}h10l-2 4h-6z`, '#7d6040');
		if (stage == 10 || stage == 17) {
			const q = stage == 17;
			for (let k = 0; k < (q ? 16 : 8); k++) {
				const x = (q ? 200 : 204) + (k % 2) * 11 + Math.sin(k) * 3,
					y = 150 + k * (q ? 6 : 11);
				art +=
					figure(
						x,
						y,
						q
							? ['#fff', '#e9d26a', '#fff', '#d98fa0', '#9fc7dc'][k % 5]
							: ['#7a3f55', '#6b6a72', '#3b6a6a'][k % 3],
						0.8 + k * 0.03
					) + (q ? '' : circle(x, y - 13 - k * 0.4, 3.2, '#c79a4e'));
			}
		}
		if (stage == 13)
			for (let k = 0; k < 7; k++)
				art += figure(40 + k * 13, 226 + (k % 2) * 4, ['#7a3f55', '#6b6a72'][k % 2], 0.55);
		if (stage == 14) {
			for (let k = 0; k < 12; k++)
				art += figure(
					146 + (k % 6) * 9,
					206 + Math.floor(k / 6) * 10,
					['#75685c', '#6b6a72', cloth][k % 3],
					1
				);
			art += rect(170, 172, 1.4, 30, '#3a2a20') + rect(171, 172, 16, 10, '#d8c9ac');
			skin = LIGHT_SKIN;
			for (let k = 0; k < 6; k++) art += figure(206 + k * 4, 158 + k * 9, '#b3202c', 0.9);
			[
				[334, 162],
				[356, 166],
				[380, 160],
				[60, 146],
				[300, 186]
			].forEach(
				(p) =>
					(art +=
						path(`M${p[0] - 9} ${p[1] + 12}q3-18 9-22 2 7 5-3 7 11 6 25z`, '#f0762b') +
						path(`M${p[0] - 3} ${p[1] + 12}q1-10 5-12 4 5 4 12z`, '#ffd34d') +
						smoke(p[0] + 2, p[1] - 8, 1.5, 0.6))
			);
		}
		// ships
		if (!hurricane)
			art +=
				ship(256, 94, 0.6) +
				ship(300, 86, 0.42) +
				(stage == 8 || stage == 13 ? ship(212, 90, 0.55) + ship(338, 90, 0.5, stage == 13) : '') +
				(stage >= 11 && stage != 14 ? ship(96, 90, 0.5) : '');
		else
			art += [
				[150, 112],
				[196, 110],
				[104, 113]
			]
				.map(
					(p) =>
						`<g transform="rotate(28 ${p[0]} ${p[1]})">${path(`M${p[0] - 12} ${p[1]}h24l-4 6h-16z`, '#5b4030')}${rect(p[0], p[1] - 12, 1.4, 12, '#2f241c')}</g>`
				)
				.join('');
	}
	if (hurricane)
		for (let k = 0; k < 24; k++)
			art += path(
				`M${k * 17} ${(k * 41) % 90}l-13 7`,
				'none',
				'stroke="#e8eef0" stroke-width="1.1" opacity=".75"'
			);
	return art;
}

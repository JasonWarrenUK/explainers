/** People, animals and whatever carries them. */
import { at, box, circle, dark, disc, ellipse, line, lit, n, path, range, rect, SHADE } from './primitives';

export const LIGHT_SKIN = '#dcaa87';
export const DARK_SKIN = '#5b3a28';
export const INDIGENOUS_SKIN = '#a8693f';

export interface Look {
	/** Overrides the usual mix of men and women. */
	skirt?: boolean;
	hat?: 'cap' | 'brim' | 'tall' | 'cocked' | 'none';
}

const hats: Record<Exclude<Look['hat'], undefined>, string> = {
	cap: path('M-1.7-10.6Q-1.6-13 .2-13T1.7-10.6z', '#f1e9da'),
	brim: path('M-1.3-11.2Q-1.2-13.4 0-13.4T1.3-11.2zM-2.5-10.8Q0-12 2.5-10.8L2.3-11.4H-2.3z', '#4a3a2c'),
	tall: path(box(-1.1, -13.8, 2.2, 2.8) + box(-1.9, -11.5, 3.8, 0.7), '#23212a'),
	cocked: path('M-2.4-11Q0-14 2.4-11Q0-12.4-2.4-11z', '#23212a'),
	none: ''
};

/** About 12 high at scale 1. Clothes and skin are the caller's; the rest follows from where they stand. */
export function person(
	x: number,
	y: number,
	clothes = '#3b3f52',
	scale = 1,
	skin = LIGHT_SKIN,
	look: Look = {}
): string {
	const odd = Math.round(x * 3 + y) % 2 !== 0;
	const skirt = look.skirt ?? odd;
	const native = skin === INDIGENOUS_SKIN;
	const black = skin === DARK_SKIN;
	const hat = look.hat ?? (native ? 'none' : black ? 'none' : skirt ? 'cap' : 'brim');
	const wrap =
		black && skirt && !look.hat
			? path('M-1.6-10.7Q-1.5-13 .2-12.9T1.6-10.6z', ['#e8dcc0', '#c25b44', '#d9b04c'][Math.round(x) % 3])
			: '';
	return at(
		x,
		y,
		scale * 1.05,
		ellipse(3, 0, 4.6, 0.8, SHADE, 'opacity=".28"') +
			(skirt
				? path('M-1.4-5.6L-2.6 0H2.6L1.5-5.6z', dark(clothes, 0.16)) +
					path('M.5-5.6L1 0H2.6L1.5-5.6z', dark(clothes, 0.42))
				: path('M-1.4-4.8L-1.7 0H-.3L0-3.6L.6 0H1.9L1.4-4.8z', native ? skin : '#3b3430')) +
			path('M-1.7-4.6Q-2-8.6-.9-9.1H.9Q2-8.6 1.7-4.6z', clothes) +
			path('M.5-9.1H.9Q2-8.6 1.7-4.6H.6z', dark(clothes, 0.38)) +
			circle(0, -10.4, 1.45, skin) +
			path('M.3-11.8A1.45 1.45 0 0 1 .3-9z', dark(skin, 0.28)) +
			path(
				native
					? 'M-1.6-10.4Q-1.4-12.4 .2-12.2T1.6-10.2L1.5-8Q.8-10.8-1.6-10.4z'
					: 'M-1.5-10.6Q-1.3-12.3 .2-12.1T1.5-10.4Q0-11.2-1.5-10.6z',
				native || black ? '#1d1715' : '#4a3224'
			) +
			wrap +
			hats[hat]
	);
}

export const soldier = (x: number, y: number, coat: string, scale = 1, musket = false): string =>
	person(x, y, coat, scale, LIGHT_SKIN, { skirt: false, hat: 'cocked' }) +
	at(
		x,
		y,
		scale,
		line('M-1.4-8.6L1.4-5M1.2-8.6L-1.4-5', '#efe9dc', 0.5) +
			(musket ? line('M2.4-3V-15', '#3a2a20', 0.7) : '')
	);

/** A horse or a cow, facing right, about 13 long at scale 1. */
export function beast(x: number, y: number, hide: string, scale = 1): string {
	return at(
		x,
		y,
		scale,
		ellipse(3, 1, 10, 1.3, SHADE, 'opacity=".25"') +
			path('M4.6-5L5.6 1H6.8L6.6-5zM-5.4-5L-5 1H-3.8L-3.6-5z', dark(hide, 0.45)) +
			path('M-7-5L-7.6 1H-6L-5-5zM2.8-5L3 1H4.4L5-5z', dark(hide, 0.2)) +
			path(
				'M-8-7Q-7.6-9.6-4-9.4Q1-9 4-9.8L7.2-13.2 10-12.4 11.6-10 10.8-9 8.6-9.4Q7.4-5 5-4H-6.4Q-8.4-4.4-8-7z',
				hide
			) +
			path('M-7.8-5.8Q-1-4.6 6.6-6.4Q6-4.4 5-4H-6.4Q-7.6-4.4-7.8-5.8z', dark(hide, 0.35)) +
			path('M-6-9.2Q-1-9 3.6-9.7L6.8-12.8 4-9Q-1-8.2-6-8.6z', lit(hide, 0.25)) +
			line('M-7.8-7.6Q-9.4-5-8.8-2.4', dark(hide, 0.5), 0.8)
	);
}
export const rider = (x: number, y: number, coat: string, scale = 1, hide = '#54402e'): string =>
	beast(x, y, hide, scale) +
	at(
		x,
		y,
		scale,
		path('M-1.8-8.6Q-1.6-14.6-.6-15H.8Q2-14.4 1.6-8.6L2.6-5H1L-.4-8z', coat) +
			circle(0.1, -16.4, 1.4, LIGHT_SKIN) +
			path('M-1.8-17Q0-19.6 2-17z', '#23212a')
	);

/** A cart with a horse in front, facing left. */
export const cart = (x: number, y: number, load: string): string =>
	at(
		x,
		y,
		1,
		ellipse(6, 4.4, 20, 1.4, SHADE, 'opacity=".25"') +
			`<g transform="translate(-10 3) scale(-1 1)">${beast(0, 0, '#5b4530', 1)}</g>` +
			line('M-6-5H2', '#5b452f', 1) +
			path(disc(4, -11, 3) + disc(9, -12, 3.4) + disc(14, -11.4, 3), dark(load, 0.25)) +
			path(disc(3.4, -11.6, 2.4) + disc(8.4, -12.8, 2.8) + disc(13.6, -12, 2.3), load) +
			path('M-1-10H20L18-2H1z', '#7d5a38') +
			path('M-1-10H20L19.6-8.6H-.6z', '#b48a5a') +
			line('M3-9V-2M8-9V-2M13-9V-2', '#4a3422', 0.5) +
			wheel(9.5, 0, 4.6)
	);
export const wheel = (x: number, y: number, r: number): string =>
	`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="none" stroke="#33261c" stroke-width="1.2"/>` +
	line(
		range(4)
			.map((k) => {
				const a = (k * Math.PI) / 4;
				return `M${n(x - Math.cos(a) * r)} ${n(y - Math.sin(a) * r)}L${n(x + Math.cos(a) * r)} ${n(y + Math.sin(a) * r)}`;
			})
			.join(''),
		'#5b4530',
		0.5
	);

export const flag = (x: number, y: number, colour: string): string =>
	line(`M${n(x)} ${n(y)}v-26`, '#4a3626', 1) +
	path(`M${n(x)} ${n(y - 26)}q3-1.4 5.6 0t5.6 0v7q-3 1.4-5.6 0t-5.6 0z`, colour) +
	path(`M${n(x + 5.6)} ${n(y - 26)}q3 1.4 5.6 0v7q-3 1.4-5.6 0z`, dark(colour, 0.25));

/** A three-masted ship; its waterline is at y. */
export function ship(x: number, y: number, scale = 1, warship = false, bare = false): string {
	const hull = warship ? '#2b2622' : '#6b4a34';
	const sail = (d: string): string => path(d, '#efe5cd');
	return at(
		x,
		y,
		scale,
		ellipse(2, 4.6, 20, 1.4, SHADE, 'opacity=".25"') +
			line('M-9-4V-31M1-4V-37M10-4V-30M-18-6L-27-12', '#3a2c20', 1) +
			line('M-24-11L-9-29M-9-29L1-35M1-35L18-8M10-29L18-8', '#4a3a2c', 0.3) +
			(bare
				? line('M-14-24h10M-14-16h10M-5-29h12M-5-19h12M6-23h9', '#4a3a2c', 0.8)
				: sail(
						'M-14.6-27Q-9-25-4-27L-3-19Q-9-16.6-15.6-19zM-16-18Q-9-15-3-18L-2.4-9.6Q-9-6.6-17-9.6zM-4-33Q1-31 6-33L7-24Q1-21-5-24zM-5.4-23Q1-20 7.4-23L8-11Q1-8-6.4-11zM6-27Q11-25 15-27L16-19Q11-17 5-19zM5-18Q11-15.6 16-18L17-9.6Q11-7 4-9.6z'
					) +
					path(
						'M-6.6-26.2L-4-27L-3-19-5.6-18zM-6-17L-3-18-2.4-9.6-5.4-8zM3.4-32L6-33 7-24 4-22.8zM4.6-22L7.4-23 8-11 5-9.4zM12.6-26L15-27 16-19 13-18zM13-17L16-18 17-9.6 13.6-8z',
						'#b9a888',
						'opacity=".75"'
					)) +
			path('M-20-7Q-10-4 6-4.6T19-8L15 4.4H-14.6z', hull) +
			path('M-19-3.4Q0 0 17.4-3L15 4.4H-14.6z', dark(hull, 0.35)) +
			(warship
				? path('M-19.2-4.4Q0-1.2 18-4.6L17.4-2.4Q0 1-18.4-2.2z', '#e7d9b4') +
					path(
						range(8)
							.map((k) => box(-15 + k * 4, -3.4 + Math.sin((k / 7) * 3.1) * 1, 1.4, 1.4))
							.join(''),
						'#1b1614'
					)
				: line('M-19.4-5.6Q0-2 18.4-6', '#c79a62', 0.7)) +
			path('M1-37q3-1.6 6 0v3.6q-3 1.6-6 0z', '#b3202c')
	);
}

export const canoe = (x: number, y: number, scale = 1): string =>
	at(
		x,
		y,
		scale,
		ellipse(1, 4.6, 17, 1.2, SHADE, 'opacity=".25"') +
			person(-6, 3, '#8a5a3c', 0.85, INDIGENOUS_SKIN, { skirt: false }) +
			person(6, 3, '#7a4a34', 0.85, INDIGENOUS_SKIN, { skirt: false }) +
			line('M-9-6L-13 5M9-6L14 5', '#8d6a42', 0.7) +
			path('M-18-2Q0 4 18-2Q13 5.6 0 5.6T-18-2z', '#7a5434') +
			path('M-16 1Q0 6 16 1Q11 5.6 0 5.6T-16 1z', '#4a3220') +
			line('M-18-2Q0 4 18-2', '#b98a58', 0.7)
	);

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
	mix,
	n,
	path,
	range,
	rect,
	seeded,
	SHADE
} from './primitives';

const HAZE = '#c3cfc0';

/** A broad-leaved tree about 17 high at scale 1; `far` fades it into the distance. */
export function tree(x: number, y: number, scale = 1, far = 0, hue = '#5f8a3e'): string {
	const random = seeded(`tree ${x} ${y}`);
	const leaf = mix(mix(hue, random() < 0.5 ? '#7b9440' : '#43703d', random() * 0.6), HAZE, far);
	const width = (4.6 + random() * 2) * scale;
	const clumps = range(9).map(() => {
		const angle = random() * 6.28;
		const reach = Math.sqrt(random());
		return [
			x + Math.cos(angle) * reach * width,
			y - 11 * scale + Math.sin(angle) * reach * 4.4 * scale,
			(2.2 + random() * 1.9) * scale
		];
	});
	return (
		ellipse(x + 5 * scale, y + 0.3, 7 * scale, 1.3 * scale, SHADE, 'opacity=".22"') +
		path(
			`M${n(x - scale * 0.9)} ${n(y)}L${n(x - scale * 0.5)} ${n(y - 8 * scale)}H${n(x + scale * 0.5)}L${n(x + scale)} ${n(y)}z`,
			mix('#5b4632', HAZE, far)
		) +
		path(clumps.map(([a, b, r]) => disc(a + 0.5 * scale, b + 0.8 * scale, r)).join(''), dark(leaf, 0.38)) +
		path(clumps.map(([a, b, r]) => disc(a - 0.2 * scale, b - 0.1 * scale, r * 0.86)).join(''), leaf) +
		path(clumps.map(([a, b, r]) => disc(a - r * 0.3, b - r * 0.36, r * 0.45)).join(''), lit(leaf, 0.35))
	);
}

/** The near tree. The same `name` keeps the same branches as `scale` grows. */
export function oak(name: string, x: number, y: number, scale: number, leaf = '#6f8f42'): string {
	const random = seeded(name);
	const p = (dx: number, dy: number): string => `${n(x + dx * scale)} ${n(y + dy * scale)}`;
	const clumps = range(110).map(() => {
		const angle = random() * 6.28;
		const reach = Math.sqrt(random());
		return {
			dx: Math.cos(angle) * reach * 30 - 1,
			dy: Math.sin(angle) * reach * 19,
			r: 2.4 + random() * 2.8,
			tone: random()
		};
	});
	const leaves = (
		keep: (clump: (typeof clumps)[number]) => boolean,
		right: number,
		down: number,
		size: number
	): string =>
		clumps
			.filter(keep)
			.map(({ dx, dy, r }) => disc(x + (dx + right) * scale, y + (dy - 66 + down) * scale, r * size * scale))
			.join('');
	/* Higher towards the upper left of the crown, where the sun is. */
	const sun = (dx: number, dy: number): number => -dx / 60 - dy / 38;
	return (
		ellipse(x + 22 * scale, y + 1, 34 * scale, 4 * scale, SHADE, 'opacity=".28"') +
		path(
			`M${p(-6, 2)}Q${p(-2.6, -10)} ${p(-3, -34)}L${p(-16, -54)}L${p(-12.6, -56)}L${p(-0.5, -42)}L${p(9, -60)}L${p(12, -58)}L${p(3.4, -34)}Q${p(3, -10)} ${p(7.6, 2)}z`,
			'#5d4935'
		) +
		path(
			`M${p(0.6, -40)}L${p(3.4, -34)}Q${p(3, -10)} ${p(7.6, 2)}H${n(x + 1.6 * scale)}Q${p(0, -14)} ${p(0.6, -40)}z`,
			'#33291f'
		) +
		path(
			leaves(() => true, 1.4, 2.4, 1),
			dark(leaf, 0.45)
		) +
		path(
			leaves(({ tone }) => tone < 0.5, 0, 0, 0.88),
			dark(leaf, 0.16)
		) +
		path(
			leaves(({ tone }) => tone >= 0.5, 0, 0, 0.88),
			leaf
		) +
		path(
			leaves(({ dx, dy }) => sun(dx, dy) > -0.2, -0.6, -0.8, 0.6),
			lit(leaf, 0.16)
		) +
		path(
			leaves(({ dx, dy }) => sun(dx, dy) > 0.2, -1, -1.2, 0.5),
			lit(leaf, 0.34)
		)
	);
}

export const stump = (x: number, y: number, scale = 1): string =>
	at(
		x,
		y,
		scale,
		ellipse(12, 0, 17, 2.4, SHADE, 'opacity=".3"') +
			path('M-11 0Q-7-6-7.4-13H8Q8-5 13 0z', '#4a3c30') +
			path('M1-12L8-13Q8-5 13 0H3z', '#2c241e') +
			ellipse(0.3, -13, 7.8, 2.2, '#a88b66') +
			ellipse(0.3, -13, 4.6, 1.2, 'none', 'stroke="#7a6246" stroke-width=".5"')
	);

/** A hedge along x, y, x, y… */
export function hedge(points: number[], size: number, far = 0): string {
	const random = seeded(points.join());
	let shade = '';
	let light = '';
	for (let i = 0; i + 3 < points.length; i += 2) {
		const [x, y, toX, toY] = points.slice(i, i + 4);
		const length = Math.hypot(toX - x, toY - y);
		for (let d = 0; d < length; d += size * 1.5) {
			const px = x + ((toX - x) * d) / length;
			const py = y + ((toY - y) * d) / length;
			const r = size * (0.8 + random() * 0.6);
			shade += disc(px + 0.3 * size, py + 0.3 * size, r);
			light += disc(px - 0.2 * size, py - 0.3 * size, r * 0.7);
		}
	}
	return path(shade, mix('#3d5a34', HAZE, far)) + path(light, mix('#6f9447', HAZE, far));
}

/** Blades of long grass between two points on the near bank. */
export function grass(
	from: number,
	to: number,
	y: number,
	count: number,
	colour = '#7f9a4a',
	depth = 7
): string {
	const random = seeded(`grass ${from} ${y}`);
	const tones = [colour, lit(colour, 0.3), dark(colour, 0.22)];
	const blades = tones.map(() => '');
	for (let k = 0; k < count; k++) {
		const h = 3 + random() * 6;
		blades[k % 3] +=
			`M${n(from + random() * (to - from))} ${n(y + random() * depth)}q${n(random() * 2 - 1)} ${n(-h * 0.6)} ${n(random() * 5 - 2)} ${n(-h)}`;
	}
	return blades.map((d, k) => line(d, tones[k], 0.7)).join('');
}

/** A field with four corners and, if asked for, rows running away from us. */
export function field(corners: number[], colour: string, rows = 0): string {
	const [ax, ay, bx, by, cx, cy, dx, dy] = corners;
	let furrows = '';
	for (let i = 1; i < rows; i++) {
		const t = i / rows;
		furrows += `M${n(ax + (bx - ax) * t)} ${n(ay + (by - ay) * t)}L${n(dx + (cx - dx) * t)} ${n(dy + (cy - dy) * t)}`;
	}
	return (
		path(`M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}L${n(cx)} ${n(cy)}L${n(dx)} ${n(dy)}z`, colour) +
		(rows ? line(furrows, dark(colour, 0.22), 0.5, 'opacity=".55"') : '')
	);
}

export function sheep(x: number, y: number, scale = 1, facing: 1 | -1 = 1): string {
	return at(
		x,
		y,
		scale,
		ellipse(1.6, 0.9, 3, 0.6, SHADE, 'opacity=".25"') +
			line('M-1.3-.4V1M1.2-.4V1', '#4a3b30', 0.5) +
			path(disc(-0.9, -1.4, 1.3) + disc(0.8, -1.5, 1.4) + disc(0, -0.9, 1.3), '#f3ede0') +
			path(disc(0.6, -0.5, 0.9), '#cfc6b4') +
			circle(2.3 * facing, -1.9, 0.75, '#4a3b30')
	);
}

/** Squared stones laid in rows, each its own shade. */
export function stones(
	x: number,
	y: number,
	w: number,
	rows: number,
	height: number,
	colour: string,
	wide = 9
): string {
	const random = seeded(`stones ${x} ${y}`);
	const tones = [colour, lit(colour, 0.22), dark(colour, 0.12), dark(colour, 0.24)];
	const laid = tones.map(() => '');
	for (let row = 0; row < rows; row++) {
		let across = x - random() * wide * 0.6;
		while (across < x + w) {
			const length = wide * (0.7 + random() * 0.6);
			const left = Math.max(across, x);
			const right = Math.min(across + length - 0.4, x + w);
			if (right - left > 0.6)
				laid[Math.floor(random() * 4)] += box(left, y + row * height, right - left, height - 0.4);
			across += length;
		}
	}
	return rect(x, y, w, rows * height, dark(colour, 0.42)) + laid.map((d, k) => path(d, tones[k])).join('');
}
export const dryWall = (x: number, y: number, w: number, colour = '#b5a382'): string =>
	cast({ x, y, w, length: 14 }) +
	stones(x, y - 16, w, 4, 4, colour) +
	stones(x, y - 20.4, w, 1, 4.4, lit(colour, 0.15), 6);

const FROND = [
	[-14, -20],
	[-11, -31],
	[-3, -36],
	[7, -35],
	[13, -29],
	[14, -19]
];
export function palm(x: number, y: number, scale = 1, blownDown = false): string {
	const fronds = FROND.map(
		([dx, dy]) => `M0-24Q${n(dx * 0.6)} ${n(dy - 4)} ${dx} ${dy + 5}Q${n(dx * 0.5)} ${dy + 3} 0-24z`
	);
	return (
		(blownDown ? '' : ellipse(x + 9 * scale, y + 0.4, 9 * scale, 1.3 * scale, SHADE, 'opacity=".22"')) +
		at(
			x,
			y,
			scale,
			path('M-1.6 0Q1-12-1-24H1.6Q4-12 2 0z', '#8a6f50') +
				path('M.6 0Q3-12 .6-24H1.6Q4-12 2 0z', '#55432f') +
				line('M-.8-5h2M0-9h2.4M.4-13h2.4M.2-17h2.2', '#5f4c36', 0.4) +
				path(fronds.slice(3).join(''), '#35693a') +
				path(fronds.slice(0, 3).join(''), '#5c974c') +
				line('M0-24Q-8-30-14-16M0-24Q-6-35-11-27M0-24Q4-38 7-31', '#a3c474', 0.5) +
				circle(-0.6, -23, 1.1, '#6b4a2e') +
				circle(1.6, -22.6, 1.1, '#4e3521'),
			blownDown ? 66 : 0
		)
	);
}

/** The top of a wood: a mass of crowns from above. */
export function canopy(crowns: number[][], hue = '#3f7a45'): string {
	const layer = (dx: number, dy: number, size: number, keep = 1): string =>
		crowns
			.filter((_, k) => k % keep === 0)
			.map(([x, y, r]) => disc(x + dx * r, y + dy * r, r * size))
			.join('');
	return (
		path(layer(0.15, 0.3, 1), dark(hue, 0.5)) +
		path(layer(-0.35, 0.1, 0.72), dark(hue, 0.18)) +
		path(layer(0.25, -0.05, 0.6), hue) +
		path(layer(-0.25, -0.3, 0.45), lit(hue, 0.2)) +
		path(layer(-0.4, -0.42, 0.22), lit(hue, 0.4))
	);
}

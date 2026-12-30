/**
 * The drawing kit the four scenes share. Every scene is a 400 by 250 picture
 * built as a string of SVG, because one view holds several hundred shapes and
 * each date redraws most of them: a component per shape would cost far more
 * than it explains. Everything here is author-written, so {@html} is safe.
 */

export const LIGHT_SKIN = '#e6b893';
export const DARK_SKIN = '#5b3a28';
export const INDIGENOUS_SKIN = '#a8693f';

type Point = [x: number, y: number];

export const rect = (x: number, y: number, w: number, h: number, fill: string, attributes = ''): string =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${attributes}/>`;

export const path = (d: string, fill: string, attributes = ''): string =>
	`<path d="${d}" fill="${fill}" ${attributes}/>`;

export const circle = (x: number, y: number, r: number, fill: string, attributes = ''): string =>
	`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${attributes}/>`;

const at = (x: number, y: number, scale: number, body: string): string =>
	`<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;

export const person = (x: number, y: number, clothes = '#3b3f52', scale = 1, skin = LIGHT_SKIN): string =>
	at(
		x,
		y,
		scale * 1.3,
		`<ellipse rx="3.6" ry=".9" fill="#1b1f24" opacity=".22"/>${path('M-3 0L-2-9H2L3 0z', clothes)}${circle(0, -11, 2.2, skin)}`
	);

export const tree = (x: number, y: number, scale = 1): string =>
	at(
		x,
		y,
		scale,
		rect(-1, -6, 2, 7, '#5b452f') +
			circle(0, -11, 7, '#3f6b35') +
			circle(-4, -8, 5, '#4c7b3e') +
			circle(3, -13, 4, '#5c8c49')
	);

export const beast = (x: number, y: number, hide: string, scale = 1): string =>
	at(
		x,
		y,
		scale,
		rect(-8, -9, 15, 7, hide, 'rx="3"') +
			rect(-7, -4, 2, 5, hide) +
			rect(4, -4, 2, 5, hide) +
			rect(5, -12, 6, 5, hide, 'rx="2"')
	);

export const smoke = (x: number, y: number, s = 1, opacity = 0.5): string =>
	path(
		`M${x} ${y}q${-5 * s} ${-9 * s} ${3 * s} ${-16 * s}t${8 * s} ${-20 * s}q${12 * s} ${2 * s} ${6 * s} ${15 * s}t${-10 * s} ${21 * s}z`,
		'#6b6a6c',
		`opacity="${opacity}"`
	);

export const ship = (x: number, y: number, scale = 1, warship = false): string =>
	at(
		x,
		y,
		scale,
		path('M-18-4H18L13 4H-13z', warship ? '#2b2622' : '#5b4030') +
			(warship ? rect(-16, -3, 32, 2.4, '#e7d9b4') : '') +
			rect(-9, -28, 1.4, 25, '#2f241c') +
			rect(1, -32, 1.4, 29, '#2f241c') +
			rect(10, -26, 1.4, 23, '#2f241c') +
			path(
				'M-14-25h11v8h-11zM-15-15h13v9h-13zM-4-29h12v9h-12zM-5-18h14v11h-14zM6-23h10v7h-10zM5-14h12v8h-12z',
				'#efe7d3'
			) +
			rect(1, -35, 6, 3.4, '#b3202c')
	);

export const canoe = (x: number, y: number, scale = 1): string =>
	at(
		x,
		y,
		scale,
		person(-5, 1, '#7a4a34', 0.8, INDIGENOUS_SKIN) +
			person(6, 1, '#7a4a34', 0.8, INDIGENOUS_SKIN) +
			path('M-17-2Q0 6 17-2Q12 5 0 5T-17-2z', '#6b4a2e')
	);

const brickWindows = (x: number, y: number, w: number, h: number): string => {
	let art = '';
	for (let row = 0; row < Math.floor(h / 10); row++)
		for (let column = 0; column < Math.floor(w / 6); column++)
			art += rect(x + 2 + column * 6, y - h + 3 + row * 9, 3, 5, '#f0e9da');
	return art;
};

export const brickHouse = (x: number, y: number, w = 22, h = 30, wall = '#b4553f'): string =>
	rect(x, y - h, w, h, wall) +
	path(`M${x - 1} ${y - h}L${x + 3} ${y - h - 7}H${x + w - 3}L${x + w + 1} ${y - h}z`, '#57555d') +
	rect(x + w - 6, y - h - 11, 3.5, 7, '#7d3a2c') +
	brickWindows(x, y, w, h);

const CLOUDS: [...Point, scale: number][] = [
	[60, 26, 0.9],
	[250, 10, 1.1],
	[352, 34, 0.7],
	[150, -34, 1.2],
	[330, -62, 1],
	[20, -78, 1.1],
	[210, -104, 1.2],
	[-60, -20, 1],
	[460, -10, 1.1]
];

export const clouds = (): string =>
	CLOUDS.map(
		([x, y, scale]) =>
			`<g transform="translate(${x} ${y}) scale(${scale})" fill="#fff" opacity=".5"><path d="M-24 6q-10-1-8-8 2-6 10-5 3-9 13-8 8 1 10 7 9-3 13 3 9 0 9 6 0 5-7 5z"/></g>`
	).join('');

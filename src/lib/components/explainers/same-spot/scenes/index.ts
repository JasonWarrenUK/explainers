import type { PlaceId } from '../data/types';
import { barbados } from './barbados';
import { boston } from './boston';
import { manchester } from './manchester';
import { LAYERS, type Layer, type Part, type Picture, type Reflection } from './picture';
import { n } from './primitives';
import { village } from './village';

export { SKY } from './picture';
export type { Layer, Part, Reflection } from './picture';

const scenes: Record<PlaceId, (stage: number) => Picture> = { village, manchester, boston, barbados };

/** The two places seen across water that is close enough to mirror them. */
export const reflections: Partial<Record<PlaceId, Reflection>> = {
	manchester: { shore: 196, depth: 0.63, opacity: 0.34 },
	boston: { shore: 183, depth: 0.55, opacity: 0.3 }
};
export const mirrored = ({ shore, depth }: Reflection): string =>
	`translate(0 ${n(shore * (1 + depth))}) scale(1 ${-depth})`;

/** Everything in one place at one stage, furthest away first. */
export function drawParts(place: PlaceId, stage: number): Part[] {
	const { parts } = scenes[place](stage);
	return LAYERS.flatMap((layer) =>
		parts.filter((part) => part.layer === layer).sort((a, b) => a.depth - b.depth)
	);
}

/** The inside of a still 400 by 250 SVG: one place at one stage. */
export function drawScene(place: PlaceId, stage: number, without: Layer[] = []): string {
	return drawParts(place, stage)
		.filter(({ layer }) => !without.includes(layer))
		.map(({ art }) => art)
		.join('');
}

/**
 * The same picture with its sky and smog lifted out, so that five dates can
 * stand side by side under the title page's one sky. Without chimney smoke
 * as well when the title is printed across the same space.
 */
export function drawCutOut(place: PlaceId, stage: number, keepSmoke: boolean): string {
	return drawScene(place, stage, keepSmoke ? ['sky', 'haze'] : ['sky', 'haze', 'smoke']);
}

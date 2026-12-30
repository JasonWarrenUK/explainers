import type { PlaceId } from '../data/types';
import { barbados } from './barbados';
import { boston } from './boston';
import { manchester } from './manchester';
import { village } from './village';

const scenes: Record<PlaceId, (stage: number) => string> = { village, manchester, boston, barbados };

/** The inside of a 400 by 250 SVG: one place at one stage. */
export function drawScene(place: PlaceId, stage: number): string {
	return scenes[place](stage);
}

/**
 * The same picture with its sky, clouds and smog lifted out, so that five
 * dates can stand side by side on the title page's one yellow sky. Without
 * chimney smoke as well when the title is printed across the same space.
 */
export function drawCutOut(place: PlaceId, stage: number, keepSmoke: boolean): string {
	const art = drawScene(place, stage)
		.replace(/^<rect[^>]*>/, '')
		.replace(/<g transform="[^"]*" fill="#fff" opacity="\.5">.*?<\/g>/g, '')
		.replace(/<path d="[^"]*" fill="#5e5c60"[^>]*>/g, '');
	return keepSmoke ? art : art.replace(/<path d="[^"]*" fill="#6b6a6c"[^>]*>/g, '');
}

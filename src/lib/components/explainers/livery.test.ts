import { describe, expect, it } from 'vitest';
import { contrast } from '$lib/theme/tokens';
import { explainers } from '$lib/data/explainers';
import { liveries, liveryStyle } from './livery';
import { explainerComponents } from './registry';

describe('liveries', () => {
	it('gives every listed explainer a livery, so its nav and index card match it', () => {
		const missing = explainers.map((e) => e.id).filter((id) => !(id in liveries));
		expect(missing).toEqual([]);
	});

	it('names no explainer the registry does not know', () => {
		const unknown = Object.keys(liveries).filter((id) => !(id in explainerComponents));
		expect(unknown).toEqual([]);
	});

	it('emits every livery property for an element', () => {
		const style = liveryStyle('colour-is-a-defect');
		expect(style).toContain('--livery-panel: #0b0b0d');
		expect(style).toContain('color-scheme: dark');
	});
});

describe('livery contrast', () => {
	const hex = /^#[0-9a-f]{6}$/i;
	const solid = Object.entries(liveries).filter(([, l]) => hex.test(l.panel) && hex.test(l.ink));

	it('covers the explainers with their own palettes', () => {
		expect(solid.map(([id]) => id)).toContain('what-exists');
	});

	it.each(solid)('%s: title, label and link text pass 4.5:1 on the card', (_id, l) => {
		for (const fg of [l.ink, l.inkSoft, l.accent]) {
			expect(contrast(fg, l.panel)).toBeGreaterThanOrEqual(4.5);
		}
	});
});

import { describe, expect, it } from 'vitest';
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

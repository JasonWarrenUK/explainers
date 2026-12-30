import { glossary } from './data/glossary';
import type { PlaceId } from './data/types';

export type Segment = { kind: 'text'; text: string } | { kind: 'term'; text: string; meaning: string };

/**
 * Splits paragraphs that are read together into plain text and glossary terms.
 * A term is marked the first time it turns up and left alone after that.
 */
export function gloss(paragraphs: string[], place: PlaceId): Segment[][] {
	const explained = new Set<string>();
	return paragraphs.map((paragraph) => {
		let segments: Segment[] = [{ kind: 'text', text: paragraph }];
		for (const entry of glossary) {
			if (explained.has(entry.term) || entry.notIn?.includes(place)) continue;
			const pattern = new RegExp(`(?<!\\w)${entry.term}(?!\\w)`);
			const index = segments.findIndex((s) => s.kind === 'text' && pattern.test(s.text));
			if (index === -1) continue;
			explained.add(entry.term);
			const { text } = segments[index];
			const start = text.search(pattern);
			const end = start + entry.term.length;
			const split: Segment[] = [
				{ kind: 'text', text: text.slice(0, start) },
				{ kind: 'term', text: entry.term, meaning: entry.meaningIn?.[place] ?? entry.meaning },
				{ kind: 'text', text: text.slice(end) }
			];
			segments = segments.toSpliced(index, 1, ...split.filter((s) => s.text !== ''));
		}
		return segments;
	});
}

/**
 * Livery: each explainer's own palette and type, in one place.
 *
 * Anything that links to or sits above an explainer wears that explainer's
 * look rather than the look of the page it is on: the sticky ExplainerNav
 * and the cards on the hub index. Values are copied from each explainer's
 * own tokens (DESIGN_AUDIT.md section 4.2). livery.test.ts fails if an
 * explainer is listed without one.
 */

export interface Livery {
	/** Page ground behind the explainer. */
	ground: string;
	/** Surface a card or nav bar sits on. */
	panel: string;
	ink: string;
	inkSoft: string;
	rule: string;
	accent: string;
	display: string;
	/** Italic for display faces the explainer only ever sets slanted. */
	displayStyle?: 'normal' | 'italic';
	displayWeight: number;
	displayTracking: string;
	label: string;
	body: string;
	scheme: 'light' | 'dark';
	/**
	 * The explainer's signature, so a card reads as that explainer even when
	 * collapsed to a title: graph paper and a highlighter for the assessment
	 * sheet, a highlighter for Norway, an inset manuscript frame for the four
	 * Englishes, a red frieze band for Reach. None for explainers whose
	 * palette alone carries it.
	 */
	motif?: 'graph-paper' | 'frame' | 'frieze';
	/** Highlighter colour behind the card title, where the explainer uses one. */
	highlight?: string;
	/** Grid line colour for the graph-paper motif. */
	gridLine?: string;
}

/** The unhurried layer, which is also the hub's own identity. */
const unhurried: Livery = {
	ground: 'var(--ex-paper)',
	panel: 'var(--ex-paper)',
	ink: 'var(--ex-ink)',
	inkSoft: 'var(--ex-ink-soft)',
	rule: 'var(--ex-rule)',
	accent: 'var(--ex-mark)',
	display: 'var(--ex-font-display)',
	displayWeight: 700,
	displayTracking: '-0.02em',
	label: 'var(--ex-font-mono)',
	body: 'var(--ex-font-body)',
	scheme: 'light'
};

const iowan = "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif";

export const liveries: Record<string, Livery> = {
	'inherited-property': unhurried,
	'the-other-face': unhurried,
	'the-break': unhurried,
	'the-apparatus': unhurried,
	'what-exists': unhurried,
	'the-older-layer': unhurried,
	'the-cost-of-looking-fine': {
		...unhurried,
		ground: '#efeee8',
		panel: '#ffffff',
		ink: '#0b0b0b',
		inkSoft: '#5c5c58',
		rule: '#0b0b0b',
		accent: '#1230c8',
		display: "'Instrument Serif', 'Times New Roman', serif",
		displayWeight: 400,
		displayTracking: '-0.01em',
		body: "'IBM Plex Sans', system-ui, sans-serif",
		motif: 'graph-paper',
		highlight: '#ffe95c',
		gridLine: '#dddcd6'
	},
	'4-englishes': {
		...unhurried,
		ground: '#e7dcc4',
		panel: '#fbf6ea',
		ink: '#2b2016',
		inkSoft: '#5c4d3c',
		rule: '#cbb992',
		accent: '#7a2e1d',
		display: iowan,
		displayWeight: 600,
		displayTracking: '0.01em',
		label: iowan,
		body: iowan,
		motif: 'frame'
	},
	'what-everyone-said': {
		...unhurried,
		ground: '#f7f3ea',
		panel: '#f7f3ea',
		ink: '#1f1b16',
		inkSoft: '#4a423a',
		rule: '#dcd3c4',
		accent: '#3b3a8c',
		displayWeight: 600,
		displayTracking: '-0.01em'
	},
	'norway-is-not-a-boolean': {
		...unhurried,
		ground: '#faf8fd',
		panel: '#faf8fd',
		ink: '#1a1226',
		inkSoft: '#544869',
		rule: '#d5cae8',
		accent: '#5734a0',
		highlight: '#ffe783'
	},
	'last-verified': {
		...unhurried,
		ground: '#f6f2e9',
		panel: '#f6f2e9',
		ink: '#1c1e24',
		inkSoft: '#43474f',
		rule: '#dcd4c4',
		accent: '#2a3f6b'
	},
	'colour-is-a-defect': {
		ground: '#0b0b0d',
		panel: '#0b0b0d',
		ink: '#ececec',
		inkSoft: '#9a9aa3',
		rule: '#2a2a2f',
		accent: '#ececec',
		display: "'Bodoni Moda', Didot, 'Times New Roman', serif",
		displayWeight: 400,
		displayTracking: '-0.01em',
		label: "'Barlow Condensed', 'Arial Narrow', sans-serif",
		body: "'Barlow', system-ui, sans-serif",
		scheme: 'dark'
	},
	/*
	 * Reach's tuff theme (.claude/themes/reach-tuff-html.json), light variant
	 * by default. On Reach's own page, reach.css defines the
	 * --reach-livery-* bridge from its live tokens, so the nav and ground
	 * follow its light/dark switch; anywhere else (the index card) they are
	 * unset and the light hexes apply. The red is the frieze its controls sit
	 * on, which is what a reader remembers of the page.
	 */
	reach: {
		ground: 'var(--reach-livery-ground, #efeae2)',
		panel: 'var(--reach-livery-panel, #efeae2)',
		ink: 'var(--reach-livery-ink, #272219)',
		inkSoft: 'var(--reach-livery-ink-soft, #5d5649)',
		rule: 'var(--reach-livery-rule, #c6bcac)',
		accent: 'var(--reach-livery-accent, #9f2f24)',
		display: "'Instrument Serif', 'Iowan Old Style', Palatino, Georgia, serif",
		displayStyle: 'italic',
		displayWeight: 400,
		displayTracking: '-0.02em',
		label: "'Barlow Condensed', 'Arial Narrow', sans-serif",
		body: "'Newsreader', 'Iowan Old Style', Palatino, Georgia, serif",
		scheme: 'light',
		motif: 'frieze'
	}
};

/**
 * Faces only the liveried cards need, beyond the shared three the layout
 * loads: the display and label faces of the explainers that do not wear
 * them. Every page that lists ExplainerCards puts this in its head.
 */
export const cardFontsHref =
	'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Sans:wght@400&family=Bodoni+Moda:opsz,wght@6..96,400&family=Barlow+Condensed:wght@500&family=Barlow:wght@400&display=swap';

/** The livery for an explainer, or the house look if it has none. */
export function getLivery(id: string): Livery {
	return liveries[id] ?? unhurried;
}

/** Inline `--livery-*` custom properties for an element dressed as `id`. */
export function liveryStyle(id: string): string {
	const l = getLivery(id);
	return [
		`--livery-ground: ${l.ground}`,
		`--livery-panel: ${l.panel}`,
		`--livery-ink: ${l.ink}`,
		`--livery-ink-soft: ${l.inkSoft}`,
		`--livery-rule: ${l.rule}`,
		`--livery-accent: ${l.accent}`,
		`--livery-display: ${l.display}`,
		`--livery-display-style: ${l.displayStyle ?? 'normal'}`,
		`--livery-display-weight: ${l.displayWeight}`,
		`--livery-display-tracking: ${l.displayTracking}`,
		`--livery-label: ${l.label}`,
		`--livery-body: ${l.body}`,
		`--livery-highlight: ${l.highlight ?? 'transparent'}`,
		`--livery-grid-line: ${l.gridLine ?? 'transparent'}`,
		`color-scheme: ${l.scheme}`
	].join('; ');
}

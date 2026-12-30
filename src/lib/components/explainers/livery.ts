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
	 * Englishes. The rest match the explainer's own masthead: the asterisk of
	 * a reconstructed form, the stone's dark second face, the break in the
	 * clay, the template braces, the form's boxes, the scraped under-text,
	 * the punched card's clipped corner and the verification stamp, a red
	 * frieze band for Reach and the four place colours for Same Spot.
	 */
	motif?:
		| 'graph-paper'
		| 'frame'
		| 'asterisk'
		| 'diptych'
		| 'crack'
		| 'template'
		| 'comb'
		| 'ghost'
		| 'clipped'
		| 'stamp'
		| 'frieze'
		| 'four-places';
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
	/* Values copied from unhurried/looks.css: change both together. */
	'inherited-property': {
		ground: '#edf0f2',
		panel: '#fbfcfd',
		ink: '#16202a',
		inkSoft: '#3a4754',
		rule: '#c5cdd5',
		accent: '#a3245e',
		display: "'Gentium Book Plus', 'Charis SIL', Georgia, serif",
		displayWeight: 700,
		displayTracking: '-0.005em',
		label: "'Gentium Book Plus', 'Charis SIL', Georgia, serif",
		body: "'Gentium Book Plus', 'Charis SIL', Georgia, serif",
		scheme: 'light',
		motif: 'asterisk'
	},
	'the-other-face': {
		ground: '#f3efe6',
		panel: '#f3efe6',
		ink: '#1f1e1c',
		inkSoft: '#45423d',
		rule: '#d3cbbc',
		accent: '#a8321f',
		display: "'Marcellus', 'Trajan Pro', Georgia, serif",
		displayWeight: 400,
		displayTracking: '0.02em',
		label: "'Marcellus', Georgia, serif",
		body: "'Crimson Pro', Georgia, serif",
		scheme: 'light',
		motif: 'diptych'
	},
	'the-break': {
		ground: '#dfcdaf',
		panel: '#dfcdaf',
		ink: '#2a1c12',
		inkSoft: '#45321f',
		rule: '#b89d76',
		accent: '#1a5053',
		display: "'Zilla Slab', Rockwell, Georgia, serif",
		displayWeight: 700,
		displayTracking: '-0.01em',
		label: "'Zilla Slab', Rockwell, Georgia, serif",
		body: "'Source Serif 4', Georgia, serif",
		scheme: 'light',
		motif: 'crack'
	},
	'the-apparatus': {
		ground: '#efe4c4',
		panel: '#efe4c4',
		ink: '#24211b',
		inkSoft: '#474134',
		rule: '#cdbd92',
		accent: '#a3360a',
		display: "'Courier Prime', 'Courier New', monospace",
		displayWeight: 700,
		displayTracking: '-0.01em',
		label: "'Courier Prime', 'Courier New', monospace",
		body: "'Literata', Georgia, serif",
		scheme: 'light',
		motif: 'template',
		gridLine: '#ddd0a9'
	},
	'what-exists': {
		ground: '#f1f6f1',
		panel: '#f1f6f1',
		ink: '#0f1f17',
		inkSoft: '#30463a',
		rule: '#9fcab1',
		accent: '#17683b',
		display: "'Public Sans', system-ui, sans-serif",
		displayWeight: 800,
		displayTracking: '-0.01em',
		label: "'Space Mono', ui-monospace, monospace",
		body: "'Public Sans', system-ui, sans-serif",
		scheme: 'light',
		motif: 'comb'
	},
	'the-older-layer': {
		ground: '#ebe5e1',
		panel: '#ebe5e1',
		ink: '#1d1a1c',
		inkSoft: '#433c40',
		rule: '#cfc2ba',
		accent: '#8e3f26',
		display: "'Spectral', Georgia, serif",
		displayWeight: 600,
		displayTracking: '-0.01em',
		label: "'Spectral', Georgia, serif",
		body: "'Spectral', Georgia, serif",
		scheme: 'light',
		motif: 'ghost'
	},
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
		ground: '#f8ece2',
		panel: '#f8ece2',
		ink: '#1e1a17',
		inkSoft: '#463d37',
		rule: '#e0c6b4',
		accent: '#3b3a8c',
		display: "'IBM Plex Sans Condensed', 'Arial Narrow', sans-serif",
		displayWeight: 600,
		displayTracking: '-0.01em',
		body: "'IBM Plex Serif', Georgia, serif",
		motif: 'clipped'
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
		ground: '#f4f5f2',
		panel: '#ffffff',
		ink: '#1c1e24',
		inkSoft: '#41454d',
		rule: '#d1d4cd',
		accent: '#2a3f6b',
		display: "'Libre Franklin', 'Franklin Gothic Medium', Arial, sans-serif",
		displayWeight: 800,
		displayTracking: '-0.02em',
		body: "'PT Serif', Georgia, serif",
		motif: 'stamp'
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
	},
	/*
	 * The yellow of the title page. same-spot/styles/tokens.css defines the
	 * --same-spot-livery-* bridge on the explainer's own page, as Reach does,
	 * so its nav goes white or dark with the page; the card stays yellow.
	 */
	'same-spot-different-world': {
		ground: 'var(--same-spot-livery-ground, #f4c62e)',
		panel: 'var(--same-spot-livery-panel, #f4c62e)',
		ink: 'var(--same-spot-livery-ink, #1b1f24)',
		inkSoft: 'var(--same-spot-livery-ink-soft, #3d3410)',
		rule: 'var(--same-spot-livery-rule, #1b1f24)',
		accent: 'var(--same-spot-livery-accent, #1f5135)',
		display: "'Libre Caslon Text', Georgia, serif",
		displayWeight: 700,
		displayTracking: '-0.015em',
		label: "'Source Sans 3', system-ui, sans-serif",
		body: "'Source Sans 3', system-ui, sans-serif",
		scheme: 'light',
		motif: 'four-places'
	}
};

/**
 * Faces the liveried cards need on a hub page: the display and label faces
 * of every explainer that does not wear the hub's own three. Each explainer
 * page loads its own full set; this is only what a card shows.
 */
export const cardFontsHref =
	'https://fonts.googleapis.com/css2?' +
	[
		'family=Instrument+Serif:ital@0;1',
		'family=IBM+Plex+Sans:wght@400',
		'family=Bodoni+Moda:opsz,wght@6..96,400',
		'family=Barlow+Condensed:wght@500',
		'family=Barlow:wght@400',
		'family=Gentium+Book+Plus:wght@400;700',
		'family=Marcellus',
		'family=Crimson+Pro:wght@400',
		'family=Zilla+Slab:wght@700',
		'family=Source+Serif+4:wght@400',
		'family=Courier+Prime:wght@400;700',
		'family=Literata:wght@400',
		'family=Public+Sans:wght@400;800',
		'family=Space+Mono',
		'family=Spectral:wght@400;600',
		'family=IBM+Plex+Sans+Condensed:wght@600',
		'family=IBM+Plex+Serif:wght@400',
		'family=Libre+Franklin:wght@800',
		'family=PT+Serif:wght@400',
		'family=Libre+Caslon+Text:wght@700',
		'family=Source+Sans+3:wght@400',
		'display=swap'
	].join('&');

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

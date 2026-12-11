import theme from '../../../.claude/themes/explainers-html.json';

/**
 * Hub tokens, read from the theme file that owns them. Nothing else in the
 * repo restates these values; the Gallery card on jason-warren reads the same
 * file from main.
 */

export const lightTokens: Record<string, string> = theme.html.tokens.light;
export const darkTokens: Record<string, string> = theme.html.tokens.dark;
export const typeTokens: Record<string, string> = theme.html.type;
export const shapeTokens: Record<string, string> = theme.html.shape;
export const googleFonts: string[] = theme.html.google_fonts;

/**
 * A page that keeps its own fixed look (every individual explainer) says so
 * with <meta name="corridor-theme" content="off">; see
 * routes/explainer/[id]/+layout.svelte. Dark tokens never reach it.
 */
const HUB_PAGE = ':root:not(:has(meta[name="corridor-theme"][content="off"]))';

function declare(tokens: Record<string, string>): string {
	return Object.entries(tokens)
		.map(([name, value]) => `${name}: ${value};`)
		.join(' ');
}

/**
 * The rules +layout.svelte puts in the document head: every token in light,
 * then the hub pages' dark scheme, chosen by data-theme on <html> (the
 * shared control on Jason's site) or, with no choice made, by the system.
 */
export function rootCss(): string {
	const dark = `${declare(darkTokens)} color-scheme: dark;`;
	return [
		`:root { ${declare({ ...lightTokens, ...typeTokens, ...shapeTokens })} color-scheme: light; }`,
		`${HUB_PAGE}[data-theme="dark"] { ${dark} }`,
		`@media (prefers-color-scheme: dark) { ${HUB_PAGE}:not([data-theme="light"]) { ${dark} } }`
	].join('\n');
}

/** WCAG relative luminance of a 6-digit hex colour. */
function luminance(hex: string): number {
	const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
	const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two 6-digit hex colours. */
export function contrast(a: string, b: string): number {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
}

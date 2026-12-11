import theme from '../../../.claude/themes/explainers-html.json';

/**
 * Hub tokens, read from the theme file that owns them. Nothing else in the
 * repo restates these values; the Gallery card on jason-warren reads the same
 * file from main.
 */

export const lightTokens: Record<string, string> = theme.html.tokens.light;
export const typeTokens: Record<string, string> = theme.html.type;
export const shapeTokens: Record<string, string> = theme.html.shape;
export const googleFonts: string[] = theme.html.google_fonts;

/** The `:root` rule +layout.svelte puts in the document head. */
export function rootCss(): string {
	const declarations = Object.entries({ ...lightTokens, ...typeTokens, ...shapeTokens })
		.map(([name, value]) => `${name}: ${value};`)
		.join(' ');
	return `:root { ${declarations} color-scheme: light; }`;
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

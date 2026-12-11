/**
 * Google Fonts requests for the six looks in looks.css, one per explainer.
 * Each explainer adds its own to <svelte:head>, so a reader fetches only
 * the faces of the page they are on.
 */
const css2 = 'https://fonts.googleapis.com/css2?';

export const lookFonts = {
	cognate: `${css2}family=Gentium+Book+Plus:ital,wght@0,400;0,700;1,400;1,700&display=swap`,
	rubbing: `${css2}family=Marcellus&family=Crimson+Pro:ital,wght@0,400;0,500;0,600;1,400&display=swap`,
	clay: `${css2}family=Zilla+Slab:wght@500;700&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;1,8..60,400&display=swap`,
	register: `${css2}family=Courier+Prime:wght@400;700&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;1,7..72,400&display=swap`,
	form: `${css2}family=Public+Sans:ital,wght@0,400;0,500;0,700;0,800;1,400&family=Space+Mono&display=swap`,
	palimpsest: `${css2}family=Spectral:ital,wght@0,400;0,500;0,600;1,400&family=IM+Fell+English:ital@0;1&display=swap`
} as const;

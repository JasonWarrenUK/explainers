/**
 * Links out of the explainers to the core site (jason-warren).
 *
 * In production these pages are served through the core site's proxy at
 * /gallery/explainers, so a root-relative "/gallery" is the right link: it
 * stays on whichever core-site deployment (live or preview) the reader is on.
 * On the explainers deployment's own hosts there is no /gallery to find, so
 * the link has to name the live core site in full.
 *
 * The server cannot tell the two apart (the proxy fetches from this
 * deployment's own address either way), so the absolute URL is rendered first,
 * which is correct everywhere, and the browser swaps in the root-relative
 * form once it can see it is on the core site.
 */

export const CORE_SITE_ORIGIN = 'https://jason-warren.vercel.app';

/** Path of the core-site page the explainers are reached from. */
export const CORE_SITE_GALLERY_PATH = '/gallery';

/**
 * The explainers deployment's own hosts: local dev and preview, the production
 * alias, and Vercel's per-deployment and per-branch preview hosts for this
 * project (all of which start with the project name).
 */
export function isExplainersOwnHost(hostname: string): boolean {
	if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]') return true;
	return /^explainers(-[a-z0-9-]+)?\.vercel\.app$/.test(hostname);
}

/** Href for a core-site path, given the host the page is on (null on the server). */
export function coreSiteHref(path: string, hostname: string | null): string {
	if (hostname === null || isExplainersOwnHost(hostname)) return `${CORE_SITE_ORIGIN}${path}`;
	return path;
}

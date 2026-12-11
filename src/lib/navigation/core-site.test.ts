import { describe, expect, it } from 'vitest';
import { CORE_SITE_ORIGIN, coreSiteHref, isExplainersOwnHost } from './core-site';

describe('coreSiteHref', () => {
	it('is absolute on the server, where the host is unknown', () => {
		expect(coreSiteHref('/gallery', null)).toBe(`${CORE_SITE_ORIGIN}/gallery`);
	});

	it("is absolute on the explainers deployment's own hosts", () => {
		for (const host of [
			'localhost',
			'127.0.0.1',
			'explainers-eta.vercel.app',
			'explainers-git-claude-nav-jasonwarrenuks-projects.vercel.app',
			'explainers-abc123def-jasonwarrenuks-projects.vercel.app'
		]) {
			expect(isExplainersOwnHost(host), host).toBe(true);
			expect(coreSiteHref('/gallery', host)).toBe(`${CORE_SITE_ORIGIN}/gallery`);
		}
	});

	it('is root-relative on the core site, live or preview, so a preview stays a preview', () => {
		for (const host of [
			'jason-warren.vercel.app',
			'jason-warren-git-some-branch-jasonwarrenuks-projects.vercel.app'
		]) {
			expect(isExplainersOwnHost(host), host).toBe(false);
			expect(coreSiteHref('/gallery', host)).toBe('/gallery');
		}
	});
});

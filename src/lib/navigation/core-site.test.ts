import { describe, expect, it } from 'vitest';
import { CORE_SITE_ORIGIN, coreSiteHref, isCoreSiteHost } from './core-site';

describe('coreSiteHref', () => {
	it('is absolute on the server, where the host is unknown', () => {
		expect(coreSiteHref('/gallery', null)).toBe(`${CORE_SITE_ORIGIN}/gallery`);
	});

	it('is absolute on any host that is not the core site', () => {
		for (const host of [
			'localhost',
			'127.0.0.1',
			'192.168.1.20',
			'jason-warren.vercel.app.example.com',
			'explainers-eta.vercel.app',
			'explainers-git-claude-nav-jasonwarrenuks-projects.vercel.app',
			'explainers-abc123def-jasonwarrenuks-projects.vercel.app'
		]) {
			expect(isCoreSiteHost(host), host).toBe(false);
			expect(coreSiteHref('/gallery', host)).toBe(`${CORE_SITE_ORIGIN}/gallery`);
		}
	});

	it('is root-relative on the core site, live or preview, so a preview stays a preview', () => {
		for (const host of [
			'jason-warren.vercel.app',
			'jason-warren-git-some-branch-jasonwarrenuks-projects.vercel.app'
		]) {
			expect(isCoreSiteHost(host), host).toBe(true);
			expect(coreSiteHref('/gallery', host)).toBe('/gallery');
		}
	});
});

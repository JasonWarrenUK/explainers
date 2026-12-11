<script lang="ts">
	/**
	 * The way back out: the core site's Gallery, then the explainers index,
	 * then (on an explainer reached through one) the tag or collection the
	 * reader came by. Ancestors only; the page's own heading says where you are.
	 *
	 * Styled through --trail-* so the sticky ExplainerNav can dress it in an
	 * explainer's livery; on the hubs it falls back to the hub tokens.
	 */
	import { base } from '$app/paths';
	import { onMount } from 'svelte';
	import {
		CORE_SITE_GALLERY_PATH,
		coreSiteHref
	} from '$lib/navigation/core-site';
	import type { ContextLink } from '$lib/navigation/entry-route';

	let {
		showIndex = true,
		context = null
	}: {
		/** False on the index itself, which should not link to itself. */
		showIndex?: boolean;
		/** Base-relative tag or collection link, when the route is known. */
		context?: ContextLink | null;
	} = $props();

	/* Absolute until the browser can confirm it is on the core site (core-site.ts). */
	let galleryHref = $state(coreSiteHref(CORE_SITE_GALLERY_PATH, null));
	onMount(() => {
		galleryHref = coreSiteHref(CORE_SITE_GALLERY_PATH, window.location.hostname);
	});
</script>

<nav class="trail" aria-label="Back to">
	<ol>
		<li><a href={galleryHref}><span class="arrow" aria-hidden="true">←</span>Gallery</a></li>
		{#if showIndex}
			<li><a href="{base}/">Explainers</a></li>
		{/if}
		{#if context}
			<li><a href="{base}{context.href}">{context.label}</a></li>
		{/if}
	</ol>
</nav>

<style>
	.trail ol {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		row-gap: 0.2rem;
	}
	.trail li {
		display: flex;
		align-items: baseline;
		min-width: 0;
	}
	/*
	 * The separator trails its crumb rather than leading the next, so when a
	 * long collection title wraps on a phone the first line ends on "/" (more
	 * to come) instead of the second line opening on one.
	 */
	.trail li:not(:last-child)::after {
		content: '/';
		margin: 0 0.7em;
		color: var(--trail-rule, var(--ex-rule));
	}
	.trail a {
		font-family: var(--trail-font, var(--ex-font-mono));
		font-size: 0.74rem;
		letter-spacing: var(--trail-tracking, 0.18em);
		text-transform: uppercase;
		color: var(--trail-ink, var(--ex-ink-soft));
		text-decoration: none;
		padding: 0.35rem 0;
		transition: color 120ms ease;
	}
	.trail a:hover {
		color: var(--trail-accent, var(--ex-mark));
	}
	.trail a:focus-visible {
		outline: 2px solid var(--trail-accent, var(--ex-mark));
		outline-offset: 3px;
	}
	.arrow {
		margin-right: 0.6em;
	}
</style>

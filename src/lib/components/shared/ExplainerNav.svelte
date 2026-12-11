<script lang="ts">
	import { base } from '$app/paths';

	/** Hrefs are base-relative ('/collection/x'); the deployment base is added here. */
	interface NextLink {
		href: string;
		label: string;
	}

	let {
		backHref,
		backLabel,
		next
	}: { backHref: string; backLabel: string; next?: NextLink } = $props();
</script>

<div class="explainer-nav">
	<div class="explainer-nav-inner">
		<a class="explainer-nav-btn" href="{base}{backHref}">← {backLabel}</a>
		{#if next}
			<a class="explainer-nav-btn" href="{base}{next.href}">{next.label} →</a>
		{/if}
	</div>
</div>

<style>
	/*
	 * Themeable via CSS custom properties, so a per-explainer wrapper can
	 * override --explainer-nav-* to stay coherent with that explainer's own
	 * palette. Falls back to the hub tokens from +layout.svelte.
	 */
	.explainer-nav {
		position: sticky;
		top: 0;
		z-index: 20;
		background: var(--explainer-nav-bg, var(--ex-paper));
		border-bottom: 1px solid var(--explainer-nav-rule, var(--ex-rule));
	}
	.explainer-nav-inner {
		max-width: var(--explainer-nav-width, var(--ex-hub-width));
		margin: 0 auto;
		padding: 0.85rem 1.6rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}
	.explainer-nav-btn {
		font-family: var(--explainer-nav-font, var(--ex-font-mono));
		font-size: 0.74rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--explainer-nav-ink, var(--ex-ink-soft));
		text-decoration: none;
		padding: 0.35rem 0;
		white-space: nowrap;
		transition: color 120ms ease;
	}
	.explainer-nav-btn:hover {
		color: var(--explainer-nav-accent, var(--ex-mark));
	}
	.explainer-nav-btn:focus-visible {
		outline: 2px solid var(--explainer-nav-accent, var(--ex-mark));
		outline-offset: 3px;
	}
</style>

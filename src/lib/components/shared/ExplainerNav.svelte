<script lang="ts">
	import Trail from './Trail.svelte';
	import type { ContextLink } from '$lib/navigation/entry-route';

	/** The tag or collection the reader came by; null when they came from the index or no route is known. */
	let { context }: { context: ContextLink | null } = $props();
</script>

<div class="explainer-nav">
	<div class="explainer-nav-inner">
		<Trail {context} />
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
		padding: 0.6rem 1.6rem;
		--trail-font: var(--explainer-nav-font, var(--ex-font-mono));
		--trail-tracking: 0.14em;
		--trail-ink: var(--explainer-nav-ink, var(--ex-ink-soft));
		--trail-accent: var(--explainer-nav-accent, var(--ex-mark));
		--trail-rule: var(--explainer-nav-rule, var(--ex-rule));
	}
</style>

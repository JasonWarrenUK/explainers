<script lang="ts">
	import ExplainerNav from '$lib/components/shared/ExplainerNav.svelte';
	import { liveryStyle } from '$lib/components/explainers/livery';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const Explainer = $derived(data.component);
</script>

<svelte:head>
	<title>{data.meta.title}</title>
</svelte:head>

<div class="explainer-page" style={liveryStyle(data.meta.id)}>
	<ExplainerNav backHref={data.parent.href} backLabel={data.parent.label} />
	<Explainer />
</div>

<style>
	/*
	 * The nav reads its --explainer-nav-* contract from the livery. The
	 * wrapper is painted with the explainer's ground and made a flow-root so
	 * a first child's top margin cannot collapse out and show hub paper.
	 */
	.explainer-page {
		display: flow-root;
		background: var(--livery-ground);
		--explainer-nav-bg: var(--livery-panel);
		--explainer-nav-rule: var(--livery-rule);
		--explainer-nav-ink: var(--livery-ink-soft);
		--explainer-nav-accent: var(--livery-accent);
		--explainer-nav-font: var(--livery-label);
	}
</style>

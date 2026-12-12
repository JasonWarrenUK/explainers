<script lang="ts">
	import ExplainerNav from '$lib/components/shared/ExplainerNav.svelte';
	import ReadOn from '$lib/components/shared/ReadOn.svelte';
	import PageMeta from '$lib/components/shared/PageMeta.svelte';
	import { liveryStyle } from '$lib/components/explainers/livery';
	import { forwardPlan } from '$lib/navigation/forward';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const Explainer = $derived(data.component);
	const plan = $derived(forwardPlan(data.meta, data.route));
</script>

<PageMeta title="{data.meta.title} | Jason Warren" description={data.meta.blurb} />

<div class="explainer-page" style={liveryStyle(data.meta.id)}>
	<ExplainerNav context={data.context} />
	<main id="main-content" tabindex="-1">
		<Explainer />
	</main>
	<ReadOn {plan} />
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
	main {
		display: flow-root;
	}
</style>

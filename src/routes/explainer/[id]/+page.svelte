<script lang="ts">
	import ExplainerNav from '$lib/components/shared/ExplainerNav.svelte';
	import '$lib/components/explainers/nav-livery.css';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const Explainer = $derived(data.component);
</script>

<svelte:head>
	<title>{data.meta.title}</title>
</svelte:head>

<div class="explainer-page" data-explainer={data.meta.id}>
	<ExplainerNav backHref={data.parent.href} backLabel={data.parent.label} />
	<Explainer />
</div>

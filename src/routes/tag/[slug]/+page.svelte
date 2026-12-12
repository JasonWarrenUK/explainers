<script lang="ts">
	import ExplainerCard from '$lib/components/shared/ExplainerCard.svelte';
	import { cardFontsHref } from '$lib/components/explainers/livery';
	import Trail from '$lib/components/shared/Trail.svelte';
	import PageMeta from '$lib/components/shared/PageMeta.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageMeta
	title="Tagged {data.tag.replace(/-/g, ' ')} | Jason Warren"
	description="Interactive explainers tagged {data.tag.replace(/-/g, ' ')}."
/>

<svelte:head>
	<link rel="stylesheet" href={cardFontsHref} />
</svelte:head>

<main class="hub" id="main-content" tabindex="-1">
	<div class="hub-trail"><Trail /></div>
	<header class="hub-mast">
		<p class="hub-eyebrow">
			Tag · {data.items.length}
			{data.items.length === 1 ? 'explainer' : 'explainers'}
		</p>
		<h1 class="hub-title">{data.tag.replace(/-/g, ' ')}</h1>
	</header>
	<ul class="entry-grid">
		{#each data.items as e (e.id)}
			<li>
				<ExplainerCard explainer={e} from={{ kind: 'tag', slug: data.tag }} currentTag={data.tag} />
			</li>
		{/each}
	</ul>
</main>

<style>
	.hub-title::first-letter {
		text-transform: uppercase;
	}
</style>

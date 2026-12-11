<script lang="ts">
	import ExplainerCard from '$lib/components/shared/ExplainerCard.svelte';
	import { cardFontsHref } from '$lib/components/explainers/livery';
	import Trail from '$lib/components/shared/Trail.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Tagged {data.tag.replace(/-/g, ' ')} | Jason Warren</title>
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
	.entry-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
		align-items: start;
		gap: 1rem;
	}
</style>

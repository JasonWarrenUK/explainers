<script lang="ts">
	import { base } from '$app/paths';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>{data.tag}: Explainers</title>
</svelte:head>

<main class="hub">
	<a class="hub-back" href="{base}/">← All explainers</a>
	<header class="hub-mast">
		<p class="hub-eyebrow">
			Tag · {data.items.length}
			{data.items.length === 1 ? 'explainer' : 'explainers'}
		</p>
		<h1 class="hub-title">{data.tag.replace(/-/g, ' ')}</h1>
	</header>
	<ul class="list">
		{#each data.items as e (e.id)}
			<li>
				<a href="{base}/explainer/{e.id}">
					<h2 class="hub-entry-title">{e.title}</h2>
					<p class="hub-entry-blurb">{e.blurb}</p>
				</a>
			</li>
		{/each}
	</ul>
</main>

<style>
	.hub-title::first-letter {
		text-transform: uppercase;
	}
	.list {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--ex-rule);
	}
	.list li {
		border-bottom: 1px solid var(--ex-rule-soft);
	}
	.list a {
		display: block;
		text-decoration: none;
		color: inherit;
		padding: 1.5rem 0;
	}
</style>

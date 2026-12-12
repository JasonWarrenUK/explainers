<script lang="ts">
	import { base } from '$app/paths';
	import Trail from '$lib/components/shared/Trail.svelte';
	import PageMeta from '$lib/components/shared/PageMeta.svelte';
	import { explainerHref } from '$lib/navigation/entry-route';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<PageMeta
	title="{data.collection.title} | Jason Warren"
	description="{data.collection.description} A collection of {data.collection.explainerIds
		.length} interactive explainers."
/>

<main class="hub" id="main-content" tabindex="-1">
	<div class="hub-trail"><Trail /></div>
	<header class="hub-mast">
		<p class="hub-eyebrow">Collection · {data.items.length} explainers</p>
		<h1 class="hub-title">{data.collection.title}</h1>
		<p class="hub-standfirst">{data.collection.description}</p>
	</header>
	<ol class="list">
		{#each data.items as e, i (e.id)}
			<li>
				<a href="{base}{explainerHref(e.id, { kind: 'collection', id: data.collection.id })}">
					<span class="n" aria-hidden="true">{i + 1}</span>
					<span class="body">
						<h2 class="hub-entry-title">{e.title}</h2>
						<p class="hub-entry-blurb">{e.blurb}</p>
					</span>
				</a>
			</li>
		{/each}
	</ol>
</main>

<style>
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
		display: grid;
		grid-template-columns: 3.5rem 1fr;
		align-items: baseline;
		text-decoration: none;
		color: inherit;
		padding: 1.6rem 0;
	}
	.n {
		font-family: var(--ex-font-display);
		font-variation-settings: 'opsz' 144;
		font-weight: 400;
		font-style: italic;
		font-size: 2.2rem;
		line-height: 1;
		color: var(--ex-mark);
		transition: color 120ms ease;
	}
	.list a:hover .n {
		color: var(--ex-ink);
	}
</style>

<script lang="ts">
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import ExplainerCard from '$lib/components/shared/ExplainerCard.svelte';
	import { cardFontsHref } from '$lib/components/explainers/livery';
	import ExplainerFilter from '$lib/components/shared/ExplainerFilter.svelte';
	import Trail from '$lib/components/shared/Trail.svelte';
	import { collections } from '$lib/data/collections';
	import { explainers, getAllTags } from '$lib/data/explainers';
	import {
		cleanFilterSearch,
		decodeTags,
		encodeTags,
		facetCounts,
		matchesFilter,
		toggleTag
	} from '$lib/data/tag-filter';

	const tags = getAllTags();
	const inNoCollection = (id: string): boolean =>
		!collections.some((c) => c.explainerIds.includes(id));
	const filterable = explainers.map((e) => ({
		explainer: e,
		tags: e.tags,
		standalone: inNoCollection(e.id)
	}));

	/*
	 * The selection lives in the URL (?tags=a,b&standalone=1) so a filtered
	 * view can be linked. Tags match any; standalone narrows on top.
	 */
	const active = $derived(decodeTags(page.url.searchParams.get('tags'), tags));
	const standalone = $derived(page.url.searchParams.get('standalone') === '1');
	const state = $derived({ tags: active, standalone });
	const counts = $derived(facetCounts(filterable, tags, state));
	const shown = $derived(filterable.filter((f) => matchesFilter(f, state)).map((f) => f.explainer));

	function setFilters(nextTags: Set<string>, nextStandalone: boolean): void {
		const url = new URL(page.url);
		if (nextTags.size === 0) url.searchParams.delete('tags');
		else url.searchParams.set('tags', encodeTags(nextTags));
		if (nextStandalone) url.searchParams.set('standalone', '1');
		else url.searchParams.delete('standalone');
		goto(url, { replaceState: true, keepFocus: true, noScroll: true });
	}

	/* A stale or mistyped value in a shared link is dropped, not counted. */
	onMount(() => {
		const clean = cleanFilterSearch(page.url.search, tags);
		if (clean === null) return;
		const url = new URL(page.url);
		url.search = clean;
		goto(url, { replaceState: true, keepFocus: true, noScroll: true });
	});
</script>

<svelte:head>
	<title>Explainers | Jason Warren</title>
	<link rel="stylesheet" href={cardFontsHref} />
</svelte:head>

<main class="hub" id="main" tabindex="-1">
	<div class="hub-trail"><Trail showIndex={false} /></div>
	<header class="hub-mast">
		<p class="hub-eyebrow">Gallery</p>
		<h1 class="hub-title">Explainers</h1>
	</header>

	<section class="hub-section" aria-labelledby="collections-heading">
		<div class="hub-section-head">
			<h2 id="collections-heading" class="hub-eyebrow">Collections</h2>
			<p class="hub-section-note">Curated sets, put together on purpose.</p>
		</div>
		<div class="collection-list">
			{#each collections as collection (collection.id)}
				<a class="collection-card" href="{base}/collection/{collection.id}">
					<p class="hub-eyebrow count">{collection.explainerIds.length} explainers</p>
					<h3 class="hub-entry-title">{collection.title}</h3>
					<p class="hub-entry-blurb">{collection.description}</p>
				</a>
			{/each}
		</div>
	</section>

	<section class="hub-section" aria-labelledby="all-heading">
		<div class="hub-section-head">
			<h2 id="all-heading" class="hub-eyebrow">All explainers</h2>
		</div>
		<ExplainerFilter
			tags={counts.tags}
			{active}
			ontoggle={(tag) => setFilters(toggleTag(active, tag), standalone)}
			{standalone}
			standaloneCount={counts.standalone}
			onstandalone={() => setFilters(active, !standalone)}
			onclear={() => setFilters(new Set(), false)}
			shown={shown.length}
			total={explainers.length}
		/>
		{#if shown.length > 0}
			<ul class="entry-grid">
				{#each shown as e (e.id)}
					<li><ExplainerCard explainer={e} /></li>
				{/each}
			</ul>
		{:else}
			<div class="empty">
				<p>Nothing matches all of those.</p>
				<button type="button" class="empty-clear" onclick={() => setFilters(new Set(), false)}>
					Clear filters
				</button>
			</div>
		{/if}
	</section>
</main>

<style>
	.collection-list {
		display: grid;
		gap: 1rem;
	}
	.collection-card {
		display: block;
		background: var(--ex-card);
		border: 1px solid var(--ex-rule);
		border-left: 3px solid var(--ex-mark);
		border-radius: 2px;
		padding: 1.5rem 1.75rem 1.6rem;
		text-decoration: none;
		color: inherit;
		transition: border-color 120ms ease;
	}
	.collection-card:hover {
		border-color: var(--ex-mark-soft);
		border-left-color: var(--ex-mark);
	}
	.collection-card .count {
		margin-bottom: 0.6rem;
		color: var(--ex-mark);
	}
	.collection-card .hub-entry-title {
		font-size: 1.9rem;
	}

	/* Each card dresses as the explainer it opens (ExplainerCard, livery.ts). */
	.entry-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
		align-items: start;
		gap: 1rem;
	}

	.empty {
		padding: 2.5rem 0;
		border-top: 1px solid var(--ex-rule-soft);
	}
	.empty p {
		margin: 0 0 1rem;
		font-style: italic;
		color: var(--ex-ink-mid);
	}
	.empty-clear {
		font-family: var(--ex-font-mono);
		font-size: 0.74rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--ex-paper);
		background: var(--ex-ink);
		border: 0;
		border-radius: 2px;
		padding: 0.55rem 0.9rem;
		cursor: pointer;
	}
	.empty-clear:hover {
		background: var(--ex-mark);
	}
	.empty-clear:focus-visible {
		outline: 2px solid var(--ex-mark);
		outline-offset: 3px;
	}
</style>

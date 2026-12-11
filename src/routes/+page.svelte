<script lang="ts">
	import { base } from '$app/paths';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import ExplainerCard from '$lib/components/shared/ExplainerCard.svelte';
	import ExplainerFilter from '$lib/components/shared/ExplainerFilter.svelte';
	import Trail from '$lib/components/shared/Trail.svelte';
	import { collections, getCollectionForExplainer } from '$lib/data/collections';
	import {
		explainers,
		getAllTags,
		getExplainer,
		getExplainersByTag
	} from '$lib/data/explainers';
	import { decodeTags, encodeTags, matchesAny, toggleTag } from '$lib/data/tag-filter';

	const tags = getAllTags();
	const tagCounts = tags.map((tag) => ({ tag, count: getExplainersByTag(tag).length }));
	const titlesOf = (ids: string[]): string[] =>
		ids.map((id) => getExplainer(id)?.title).filter((t): t is string => Boolean(t));

	const inNoCollection = (id: string): boolean => !getCollectionForExplainer(id);
	const standaloneCount = explainers.filter((e) => inNoCollection(e.id)).length;

	/*
	 * The selection lives in the URL (?tags=a,b&standalone=1) so a filtered
	 * view can be linked. Tags match any; standalone narrows on top.
	 */
	const active = $derived(decodeTags(page.url.searchParams.get('tags'), tags));
	const standalone = $derived(page.url.searchParams.get('standalone') === '1');
	const shown = $derived(
		explainers.filter((e) => matchesAny(e.tags, active) && (!standalone || inNoCollection(e.id)))
	);

	function setFilters(nextTags: Set<string>, nextStandalone: boolean): void {
		const url = new URL(page.url);
		if (nextTags.size === 0) url.searchParams.delete('tags');
		else url.searchParams.set('tags', encodeTags(nextTags));
		if (nextStandalone) url.searchParams.set('standalone', '1');
		else url.searchParams.delete('standalone');
		goto(url, { replaceState: true, keepFocus: true, noScroll: true });
	}
</script>

<svelte:head>
	<title>Explainers</title>
	<!--
		Faces only the liveried index cards need on this page: the display and
		label faces of the explainers that do not wear the shared three.
	-->
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=IBM+Plex+Sans:wght@400&family=Bodoni+Moda:opsz,wght@6..96,400&family=Barlow+Condensed:wght@500&family=Barlow:wght@400&display=swap"
	/>
</svelte:head>

<main class="hub">
	<div class="hub-trail"><Trail showIndex={false} /></div>
	<header class="hub-mast">
		<p class="hub-eyebrow">Everything I've made</p>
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
					<ol class="collection-contents">
						{#each titlesOf(collection.explainerIds) as title (title)}
							<li>{title}</li>
						{/each}
					</ol>
				</a>
			{/each}
		</div>
	</section>

	<section class="hub-section" aria-labelledby="all-heading">
		<div class="hub-section-head">
			<h2 id="all-heading" class="hub-eyebrow">All explainers</h2>
		</div>
		<ExplainerFilter
			tags={tagCounts}
			{active}
			ontoggle={(tag) => setFilters(toggleTag(active, tag), standalone)}
			{standalone}
			{standaloneCount}
			onstandalone={() => setFilters(active, !standalone)}
			onclear={() => setFilters(new Set(), false)}
			shown={shown.length}
			total={explainers.length}
		/>
		<ul class="entry-grid">
			{#each shown as e (e.id)}
				<li><ExplainerCard explainer={e} /></li>
			{/each}
		</ul>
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

	.collection-contents {
		margin: 1.1rem 0 0;
		padding: 1rem 0 0;
		border-top: 1px solid var(--ex-rule-soft);
		list-style: none;
		counter-reset: entry;
		columns: 2;
		column-gap: 2rem;
		font-size: 0.98rem;
		color: var(--ex-ink-mid);
	}
	.collection-contents li {
		counter-increment: entry;
		padding: 0.1rem 0;
		break-inside: avoid;
	}
	.collection-contents li::before {
		content: counter(entry);
		display: inline-block;
		width: 1.4rem;
		font-family: var(--ex-font-display);
		font-style: italic;
		color: var(--ex-mark);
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
	@media (max-width: 40rem) {
		.collection-contents {
			columns: 1;
		}
	}
</style>

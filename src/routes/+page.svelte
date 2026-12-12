<script lang="ts">
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import ExplainerCard from '$lib/components/shared/ExplainerCard.svelte';
	import { cardFontsHref, getLivery } from '$lib/components/explainers/livery';
	import ExplainerFilter from '$lib/components/shared/ExplainerFilter.svelte';
	import Trail from '$lib/components/shared/Trail.svelte';
	import PageMeta from '$lib/components/shared/PageMeta.svelte';
	import { collections } from '$lib/data/collections';
	import { explainers, getAllTags, getExplainer } from '$lib/data/explainers';
	import {
		cleanFilterSearch,
		decodeTags,
		encodeTags,
		facetCounts,
		matchesFilter,
		toggleTag
	} from '$lib/data/tag-filter';

	const tags = getAllTags();

	/*
	 * A collection's members, in its own order, each with the one colour that
	 * best stands for its card: the accent on a light card, the panel itself on
	 * a dark one (Colour Is a Defect's accent is near-white).
	 */
	const collectionMembers = (ids: string[]): { id: string; title: string; colour: string }[] =>
		ids.map((id) => {
			const livery = getLivery(id);
			return {
				id,
				title: getExplainer(id)?.title ?? id,
				colour: livery.scheme === 'dark' ? livery.panel : livery.accent
			};
		});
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

<PageMeta
	title="Explainers | Jason Warren"
	description="Interactive essays on language, history, data and how people think: poke the ideas and watch them push back."
/>

<svelte:head>
	<link rel="stylesheet" href={cardFontsHref} />
</svelte:head>

<main class="hub" id="main-content" tabindex="-1">
	<div class="hub-trail"><Trail showIndex={false} /></div>
	<header class="hub-mast">
		<h1 class="hub-title">Explainers</h1>
		<p class="hub-standfirst">
			Long pages about things I find very hard to shut up about: dead languages, copied-out
			manuscripts, a Bronze Age collapse and why a file format reads Norway as no.
		</p>
		<p class="hub-standfirst hub-standfirst--aside">Read them in any order.</p>
	</header>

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

	<section class="hub-section" aria-labelledby="collections-heading">
		<div class="hub-section-head">
			<h2 id="collections-heading" class="hub-eyebrow">Collections</h2>
			<p class="hub-section-note">Routes through the same pages.</p>
		</div>
		<ul class="collection-list">
			{#each collections as collection (collection.id)}
				{@const members = collectionMembers(collection.explainerIds)}
				<li>
					<a class="collection-card" href="{base}/collection/{collection.id}">
						<span class="swatches" aria-hidden="true">
							{#each members as member (member.id)}
								<span class="swatch" style="--swatch: {member.colour}"></span>
							{/each}
						</span>
						<h3 class="hub-entry-title">{collection.title}</h3>
						<p class="collection-blurb">{collection.description}</p>
						<p class="hub-eyebrow members">
							<span class="visually-hidden">{members.length} explainers: </span>
							{members.map((member) => member.title).join(' · ')}
						</p>
					</a>
				</li>
			{/each}
		</ul>
	</section>
</main>

<style>
	/* The aside under the standfirst: how to read the page, a size down. */
	.hub-standfirst--aside {
		margin-top: 0.9rem;
		font-size: 1.05rem;
	}

	.collection-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
		gap: 1rem;
	}
	.collection-list > li {
		display: grid;
	}
	.collection-card {
		display: block;
		background: var(--ex-card);
		border: 1px solid var(--ex-rule);
		border-radius: 2px;
		padding: 1.2rem 1.3rem 1.25rem;
		text-decoration: none;
		color: inherit;
		transition: border-color 120ms ease;
	}
	.collection-card:hover {
		border-color: var(--ex-mark-soft);
	}
	/* One chip per member, in that member's card colour. */
	.swatches {
		display: flex;
		gap: 3px;
		margin-bottom: 0.8rem;
	}
	.swatch {
		width: 1.4rem;
		height: 0.55rem;
		background: var(--swatch);
		border: 1px solid var(--ex-rule);
		border-radius: 1px;
	}
	.collection-blurb {
		font-size: 0.98rem;
		line-height: 1.5;
		color: var(--ex-ink-mid);
		margin: 0 0 0.8rem;
	}
	.members {
		margin: 0;
		font-size: 0.66rem;
		letter-spacing: 0.1em;
		line-height: 1.7;
	}
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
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

<script lang="ts">
	import { base } from '$app/paths';
	import { collections } from '$lib/data/collections';
	import {
		explainers,
		getAllTags,
		getExplainer,
		getExplainersByTag
	} from '$lib/data/explainers';
	import { liveryStyle } from '$lib/components/explainers/livery';

	const tags = getAllTags();
	const byTag = tags.map((tag) => ({ tag, items: getExplainersByTag(tag) }));
	const titlesOf = (ids: string[]): string[] =>
		ids.map((id) => getExplainer(id)?.title).filter((t): t is string => Boolean(t));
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

	<section class="hub-section" aria-labelledby="tags-heading">
		<div class="hub-section-head">
			<h2 id="tags-heading" class="hub-eyebrow">Browse by tag</h2>
			<p class="hub-section-note">Computed groupings. Grows automatically as explainers are added.</p>
		</div>
		<ul class="tag-list">
			{#each byTag as { tag, items } (tag)}
				<li>
					<a class="tag-chip" href="{base}/tag/{tag}">
						<span class="tag-name">{tag}</span>
						<span class="tag-count">{items.length}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<section class="hub-section" aria-labelledby="all-heading">
		<div class="hub-section-head">
			<h2 id="all-heading" class="hub-eyebrow">All explainers</h2>
			<p class="hub-section-note">{explainers.length} so far</p>
		</div>
		<ul class="entry-grid">
			{#each explainers as e (e.id)}
				<li>
					<a class="entry-card" style={liveryStyle(e.id)} href="{base}/explainer/{e.id}">
						<span class="entry-tags">{e.tags.join(' · ')}</span>
						<span class="entry-title">{e.title}</span>
						<span class="entry-blurb">{e.blurb}</span>
					</a>
				</li>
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

	.tag-list {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}
	.tag-chip {
		display: inline-flex;
		align-items: baseline;
		gap: 0.6rem;
		font-family: var(--ex-font-mono);
		font-size: 0.82rem;
		color: var(--ex-ink-mid);
		background: var(--ex-paper-deep);
		border: 1px solid transparent;
		border-radius: 2px;
		padding: 0.4rem 0.75rem;
		text-decoration: none;
		transition:
			border-color 120ms ease,
			color 120ms ease;
	}
	.tag-chip:hover {
		border-color: var(--ex-mark-soft);
		color: var(--ex-ink);
	}
	.tag-count {
		font-size: 0.72rem;
		color: var(--ex-mark);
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

	/*
	 * Each card dresses as the explainer it opens, from livery.ts, so the
	 * index previews six different rooms rather than one corridor.
	 */
	.entry-grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr));
		gap: 1rem;
	}
	.entry-grid li {
		display: flex;
	}
	.entry-card {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		background: var(--livery-panel);
		color: var(--livery-ink);
		border: 1px solid var(--livery-rule);
		border-top: 3px solid var(--livery-accent);
		border-radius: 2px;
		padding: 1.25rem 1.4rem 1.4rem;
		text-decoration: none;
		transition:
			transform 160ms ease,
			box-shadow 160ms ease;
	}
	.entry-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 18px -10px rgb(0 0 0 / 0.35);
	}
	.entry-card:focus-visible {
		outline: 2px solid var(--ex-mark);
		outline-offset: 3px;
	}
	.entry-tags {
		font-family: var(--livery-label);
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--livery-ink-soft);
	}
	.entry-title {
		font-family: var(--livery-display);
		font-weight: var(--livery-display-weight);
		letter-spacing: var(--livery-display-tracking);
		font-size: 1.7rem;
		line-height: 1.1;
	}
	.entry-blurb {
		font-family: var(--livery-body);
		font-size: 0.98rem;
		line-height: 1.55;
		color: var(--livery-ink-soft);
	}

	@media (max-width: 40rem) {
		.collection-contents {
			columns: 1;
		}
	}
</style>
